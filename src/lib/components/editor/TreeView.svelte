<script lang="ts">
	import type { TreeNode } from '$lib/types/tree';
	import { flattenTree, isExpanded, rowWindow } from '$lib/utils/tree-rows';

	/** Must match the height of `.tree-view__row`. */
	const ROW_HEIGHT = 28;
	const OVERSCAN = 10;
	const MAX_HEIGHT = 15_000_000;
	/** One very long string would otherwise be laid out as a single endless line. */
	const MAX_VALUE_LENGTH = 2000;

	let { node }: { node: TreeNode } = $props();

	let scrollTop = $state(0);
	let viewport = $state(0);

	// Reset whenever a new document replaces the tree.
	let toggled = $derived.by<ReadonlySet<TreeNode>>(() => {
		void node;
		return new Set();
	});
	const rows = $derived(flattenTree(node, toggled));
	const view = $derived(
		rowWindow({
			scrollTop,
			viewport,
			rowCount: rows.length,
			rowHeight: ROW_HEIGHT,
			overscan: OVERSCAN,
			maxHeight: MAX_HEIGHT
		})
	);

	function toggle(target: TreeNode) {
		toggled = new Set(
			toggled.has(target) ? [...toggled].filter((n) => n !== target) : [...toggled, target]
		);
	}

	function getValueDisplay(n: TreeNode): string {
		switch (n.type) {
			case 'string': {
				const text = n.value as string;
				return text.length > MAX_VALUE_LENGTH
					? `"${text.slice(0, MAX_VALUE_LENGTH)}…`
					: `"${text}"`;
			}
			case 'null':
				return 'null';
			case 'object':
				return `{${n.children?.length ?? 0}}`;
			case 'array':
				return `[${n.children?.length ?? 0}]`;
			default:
				return String(n.value);
		}
	}
</script>

<div
	class="tree-view"
	bind:clientHeight={viewport}
	onscroll={(event) => (scrollTop = event.currentTarget.scrollTop)}
>
	<div class="tree-view__content" style:height="{view.height}px">
		<div class="tree-view__window" style:transform="translateY({view.offset}px)">
			{#each rows.slice(view.start, view.end) as row (row)}
				{@const expanded = isExpanded(row, toggled)}
				<div class="tree-view__row" style:padding-left="{row.depth * 20 + 4}px">
					{#if row.children?.length}
						<button
							class="tree-view__toggle"
							onclick={() => toggle(row)}
							aria-label={expanded ? 'Collapse' : 'Expand'}
							aria-expanded={expanded}
						>
							<svg
								class="tree-view__toggle-icon"
								class:tree-view__toggle-icon--expanded={expanded}
								fill="currentColor"
								viewBox="0 0 20 20"
							>
								<path
									fill-rule="evenodd"
									d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
									clip-rule="evenodd"
								/>
							</svg>
						</button>
					{:else}
						<span class="tree-view__spacer"></span>
					{/if}

					<span class="tree-view__key">{row.key}</span>
					<span class="tree-view__separator">:</span>
					<span class="tree-view__value tree-view__value--{row.type}">{getValueDisplay(row)}</span>
				</div>
			{/each}
		</div>
	</div>
</div>

<style>
	@reference "../../../app.css";

	.tree-view {
		@apply h-full overflow-auto p-5 font-mono text-sm;
	}
	.tree-view__content {
		@apply w-max min-w-full;
	}
	.tree-view__row {
		@apply flex items-center gap-1 pr-1 rounded whitespace-nowrap
		       hover:bg-surface-container-low;
		/* Fixed, because the visible window is computed from it (ROW_HEIGHT). */
		height: 28px;
	}
	.tree-view__toggle {
		@apply inline-flex items-center justify-center shrink-0 w-6 h-6 rounded-full
		       bg-transparent hover:bg-surface-container transition-colors;
	}
	.tree-view__toggle-icon {
		@apply w-3 h-3 transition-transform;
	}
	.tree-view__toggle-icon--expanded {
		@apply rotate-90;
	}
	.tree-view__spacer {
		@apply shrink-0 w-6;
	}
	.tree-view__key {
		@apply text-primary font-semibold;
	}
	.tree-view__separator {
		@apply text-on-surface/40;
	}
	.tree-view__value--string {
		@apply text-tertiary;
	}
	.tree-view__value--number {
		@apply text-primary-dim;
	}
	.tree-view__value--boolean {
		@apply text-tertiary-dim;
	}
	.tree-view__value--null {
		@apply text-error;
	}
</style>
