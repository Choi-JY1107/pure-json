/**
 * The guides print parser messages and validator results as facts. These tests run
 * the same inputs through the real code, so an example that stops being true fails
 * here instead of staying on the page.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	CHROME_MESSAGES,
	PARSER_COMPARISON,
	LENIENT_INPUTS,
	SILENT_CORRUPTION
} from '../src/lib/content/syntax-errors.ts';
import {
	GENERATOR_SAMPLE,
	GENERATOR_ROWS,
	REGISTRATION_SCHEMA,
	REGISTRATION_DATA,
	REGISTRATION_RESULT,
	EMAIL_PATTERN,
	TOO_PERMISSIVE,
	TOO_STRICT,
	DIALECT_CASES
} from '../src/lib/content/json-schema.ts';
import { TREE_ROWS, SAMPLE_RECORD } from '../src/lib/content/large-files.ts';
import { validateAgainstSchema } from '../src/lib/utils/schema-validate.ts';
import { jsonToSchema } from '../src/lib/utils/json-to-schema.ts';
import { parseJsonToTree } from '../src/lib/utils/tree-parser.ts';

/** What V8 says about the input, or the re-serialized value when it parses. */
function v8(input) {
	try {
		return JSON.stringify(JSON.parse(input));
	} catch (e) {
		return e.message;
	}
}

const isValid = (schema, data) => JSON.parse(validateAgainstSchema(schema, data)).valid;

for (const { raw, message } of CHROME_MESSAGES) {
	test(`syntax guide: Chrome message for ${JSON.stringify(raw)}`, () => {
		assert.equal(v8(raw), message);
	});
}

for (const { input, chrome } of PARSER_COMPARISON) {
	test(`syntax guide: parser comparison for ${input}`, () => {
		assert.equal(v8(input), chrome);
	});
}

test('syntax guide: inputs other parsers accept are all rejected by V8', () => {
	for (const { raw } of LENIENT_INPUTS) assert.throws(() => JSON.parse(raw), SyntaxError);
});

test('syntax guide: silently corrupted inputs parse to the value shown', () => {
	for (const { input, value } of SILENT_CORRUPTION) assert.equal(v8(input), value);
});

test('schema guide: generator infers the types listed in the table', () => {
	const schema = JSON.parse(jsonToSchema(GENERATOR_SAMPLE));
	for (const { field, inferred } of GENERATOR_ROWS) {
		assert.deepEqual(schema.properties[field], JSON.parse(inferred), field);
	}
	assert.deepEqual(schema.required, Object.keys(JSON.parse(GENERATOR_SAMPLE)));
});

test('schema guide: registration result is what the validator returns', () => {
	assert.deepEqual(
		JSON.parse(validateAgainstSchema(REGISTRATION_SCHEMA, REGISTRATION_DATA)),
		JSON.parse(REGISTRATION_RESULT)
	);
});

test('schema guide: format email is not enforced, the pattern is', () => {
	assert.equal(isValid('{"type":"string","format":"email"}', '"not-an-email"'), true);
	assert.equal(isValid(EMAIL_PATTERN, '"not-an-email"'), false);
	assert.equal(isValid(EMAIL_PATTERN, '"kim@example.com"'), true);
});

test('schema guide: permissive schemas accept and strict ones reject', () => {
	for (const { schema, data } of TOO_PERMISSIVE) assert.equal(isValid(schema, data), true, schema);
	for (const { schema, data } of TOO_STRICT) assert.equal(isValid(schema, data), false, schema);
});

test('schema guide: the same tuple flips result with the dialect', () => {
	for (const { schema, data, valid } of DIALECT_CASES) {
		assert.equal(isValid(schema, data), valid, schema);
	}
});

test('large files guide: visible tree rows match what the viewer opens', () => {
	const visible = (node) =>
		1 + (node.expanded ? (node.children ?? []).reduce((sum, child) => sum + visible(child), 0) : 0);
	const record = JSON.parse(SAMPLE_RECORD);
	for (const { records, rows } of TREE_ROWS) {
		assert.equal(visible(parseJsonToTree(Array(records).fill(record))), rows);
	}
});
