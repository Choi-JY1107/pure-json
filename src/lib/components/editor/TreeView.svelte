<script lang="ts">
	import type { TreeNode } from '$lib/types/tree';
	import { flattenTree, isExpanded, rowWindow } from '$lib/utils/tree-rows';
	import CopyButton from '$lib/components/ui/CopyButton.svelte';
	import * as m from '$lib/paraglide/messages.js';

	/** Must match the height of `.tree-view__row`. */
	const ROW_HEIGHT = 28;
	const OVERSCAN = 10;
	const MAX_HEIGHT = 15_000_000;
	/** One very long string would otherwise be laid out as a single endless line. */
	const MAX_VALUE_LENGTH = 2000;

	let { node }: { node: TreeNode } = $props();

	let scrollTop = $state(0);
	let viewport = $state(0);

	// Both reset whenever a new document replaces the tree.
	let selected = $derived.by<TreeNode | null>(() => {
		void node;
		return null;
	});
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

<div class="tree-view">
	<div
		class="tree-view__scroller"
		bind:clientHeight={viewport}
		onscroll={(event) => (scrollTop = event.currentTarget.scrollTop)}
	>
		<div class="tree-view__content" style:height="{view.height}px">
			<div class="tree-view__window" style:transform="translateY({view.offset}px)">
				{#each rows.slice(view.start, view.end) as row (row)}
					{@const expanded = isExpanded(row, toggled)}
					<div
						class="tree-view__row"
						class:tree-view__row--selected={row === selected}
						style:padding-left="{row.depth * 20 + 4}px"
					>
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

						<button
							class="tree-view__key"
							title={row.path}
							aria-pressed={row === selected}
							onclick={() => (selected = row)}>{row.key === '' ? '""' : row.key}</button
						>
						<span class="tree-view__separator">:</span>
						<span class="tree-view__type">{row.type}</span>
						<span class="tree-view__value tree-view__value--{row.type}">{getValueDisplay(row)}</span>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<div class="tree-view__path-bar">
		{#if selected}
			<code class="tree-view__path">{selected.path}</code>
			{#key selected}
				<CopyButton text={selected.path} />
			{/key}
		{:else}
			<span class="tree-view__hint">{m.tree_path_hint()}</span>
		{/if}
	</div>
</div>

<style>
	@reference "../../../app.css";

	.tree-view {
		@apply h-full flex flex-col font-mono text-sm;
	}
	.tree-view__scroller {
		@apply flex-1 min-h-0 overflow-auto p-5;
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
	.tree-view__row--selected {
		background: color-mix(in srgb, var(--md-primary) 12%, transparent);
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
		@apply text-primary font-semibold cursor-pointer hover:underline;
	}
	.tree-view__type {
		@apply px-1.5 rounded text-[0.625rem] leading-4;
		color: var(--md-on-surface-variant);
		background: var(--md-surface-container);
	}
	.tree-view__path-bar {
		@apply shrink-0 h-12 px-4 flex items-center gap-2;
		border-top: 1px solid color-mix(in srgb, var(--md-outline-variant) 40%, transparent);
	}
	.tree-view__path {
		@apply flex-1 min-w-0 overflow-x-auto whitespace-pre text-xs;
	}
	.tree-view__hint {
		@apply font-sans text-xs;
		color: var(--md-on-surface-variant);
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
