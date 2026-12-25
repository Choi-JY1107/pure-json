import type { TreeNode } from '$lib/types/tree';

/**
 * Lists the nodes that are currently visible, in document order.
 * `toggled` holds the nodes whose state differs from their default `expanded`.
 */
export function flattenTree(root: TreeNode, toggled: ReadonlySet<TreeNode>): TreeNode[] {
	const rows: TreeNode[] = [];
	const visit = (node: TreeNode) => {
		rows.push(node);
		if (node.children && isExpanded(node, toggled)) {
			for (const child of node.children) visit(child);
		}
	};
	visit(root);
	return rows;
}

export function isExpanded(node: TreeNode, toggled: ReadonlySet<TreeNode>): boolean {
	return (node.expanded ?? false) !== toggled.has(node);
}

export interface RowWindow {
	/** First row to draw. */
	start: number;
	/** One past the last row to draw. */
	end: number;
	/** Distance from the top of the content to the first drawn row, in px. */
	offset: number;
	/** Height of the scrollable content, in px. */
	height: number;
}

/**
 * Picks the slice of fixed-height rows to draw for a scroll position.
 *
 * Browsers clamp very tall elements (Firefox near 17.9 million px), so the content
 * height is capped at `maxHeight`. Past the cap, scrolling is scaled so the last row
 * can still be reached.
 */
export function rowWindow(options: {
	scrollTop: number;
	viewport: number;
	rowCount: number;
	rowHeight: number;
	overscan: number;
	maxHeight: number;
}): RowWindow {
	const { viewport, rowCount, rowHeight, overscan, maxHeight } = options;
	const fullHeight = rowCount * rowHeight;
	const height = Math.min(fullHeight, maxHeight);
	const maxScroll = Math.max(0, height - viewport);
	const scrollTop = Math.min(Math.max(0, options.scrollTop), maxScroll);
	const position =
		height < fullHeight ? (scrollTop / maxScroll) * (fullHeight - viewport) : scrollTop;

	const start = Math.max(0, Math.floor(position / rowHeight) - overscan);
	const end = Math.min(rowCount, Math.ceil((position + viewport) / rowHeight) + overscan);
	return { start, end, offset: start * rowHeight - position + scrollTop, height };
}
