import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseJsonToTree } from '../src/lib/utils/tree-parser.ts';
import { flattenTree, rowWindow } from '../src/lib/utils/tree-rows.ts';

const tree = parseJsonToTree({ a: { b: { c: 1 } }, d: [], e: 'x' });
const keys = (rows) => rows.map((row) => row.key);

test('rows follow document order and stop at collapsed nodes', () => {
	assert.deepEqual(keys(flattenTree(tree, new Set())), ['root', 'a', 'b', 'd', 'e']);
});

test('a toggled node flips its default state', () => {
	const [root, a, b] = flattenTree(tree, new Set());
	assert.deepEqual(keys(flattenTree(tree, new Set([b]))), ['root', 'a', 'b', 'c', 'd', 'e']);
	assert.deepEqual(keys(flattenTree(tree, new Set([a]))), ['root', 'a', 'd', 'e']);
	assert.deepEqual(keys(flattenTree(tree, new Set([root]))), ['root']);
});

test('a scalar document is a single row', () => {
	assert.equal(flattenTree(parseJsonToTree(42), new Set()).length, 1);
});

const base = { viewport: 600, rowHeight: 28, overscan: 10, maxHeight: 15_000_000 };

test('only the rows near the viewport are in the window', () => {
	const top = rowWindow({ ...base, scrollTop: 0, rowCount: 225_001 });
	assert.equal(top.start, 0);
	assert.ok(top.end <= 33, `drew ${top.end} rows`);
	assert.equal(top.height, 225_001 * 28);

	const middle = rowWindow({ ...base, scrollTop: 28_000, rowCount: 225_001 });
	assert.equal(middle.start, 990);
	assert.equal(middle.offset, 990 * 28);
	assert.ok(middle.end >= 1000 + Math.ceil(600 / 28));
});

test('short documents are drawn whole', () => {
	const { start, end, height } = rowWindow({ ...base, scrollTop: 0, rowCount: 5 });
	assert.deepEqual([start, end, height], [0, 5, 140]);
});

test('a stale scroll position past the end still shows the last rows', () => {
	const { start, end } = rowWindow({ ...base, scrollTop: 1_000_000, rowCount: 50 });
	assert.equal(end, 50);
	assert.ok(start < 50 - Math.floor(600 / 28));
});

test('beyond the browser height limit the first and last rows stay reachable', () => {
	const rowCount = 4_500_001;
	const first = rowWindow({ ...base, scrollTop: 0, rowCount });
	assert.equal(first.height, base.maxHeight);
	assert.equal(first.start, 0);

	const scrollTop = base.maxHeight - base.viewport;
	const last = rowWindow({ ...base, scrollTop, rowCount });
	assert.equal(last.end, rowCount);
	// The bottom edge of the last row lines up with the bottom of the content.
	assert.ok(Math.abs(last.offset + (last.end - last.start) * 28 - base.maxHeight) < 1);
});
