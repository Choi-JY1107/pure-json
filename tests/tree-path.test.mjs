import { test } from 'node:test';
import assert from 'node:assert/strict';
import { VIEWER_EXAMPLE_INPUT, VIEWER_EXAMPLE_OUTPUT } from '../src/lib/content/viewer.ts';
import { parseJsonToTree } from '../src/lib/utils/tree-parser.ts';

const all = (node) => [node, ...(node.children ?? []).flatMap(all)];
const paths = (value) => all(parseJsonToTree(value)).map((node) => node.path);

test('paths start at root and use dots for keys, brackets for indices', () => {
	assert.deepEqual(paths({ user: { address: { city: 'Seoul' } } }).at(-1), 'root.user.address.city');
	assert.deepEqual(paths({ items: [0, 1, { id: 7 }] }).at(-1), 'root.items[2].id');
	assert.deepEqual(paths([5]), ['root', 'root[0]']);
	assert.deepEqual(paths(42), ['root']);
});

test('keys that are not plain identifiers are quoted', () => {
	assert.deepEqual(paths({ 'content-type': 1, 'a.b': 2, '': 3, 0: 4, $ref: 5, 이름: 6, 'q"': 7 }), [
		'root',
		'root["0"]',
		'root["content-type"]',
		'root["a.b"]',
		'root[""]',
		'root["$ref"]',
		'root["이름"]',
		'root["q\\""]'
	]);
});

test('every path is a JavaScript accessor for its own value', () => {
	const value = {
		'a.b': 1,
		a: { b: 2, 'x y': [null, { 'back\\slash': true, 'line\nbreak': [] }] },
		class: 'reserved word',
		'\u2028': 3
	};
	for (const node of all(parseJsonToTree(value))) {
		const read = new Function('root', `return ${node.path}`);
		assert.equal(read(value), node.value, node.path);
	}
});

test('viewer page example lists what the tree reports for each leaf', () => {
	const lines = all(parseJsonToTree(JSON.parse(VIEWER_EXAMPLE_INPUT)))
		.filter((node) => !node.children)
		.map((node) => `${node.path.padEnd(20)}${node.type.padEnd(9)}${JSON.stringify(node.value)}`);
	assert.equal(lines.join('\n'), VIEWER_EXAMPLE_OUTPUT);
});
