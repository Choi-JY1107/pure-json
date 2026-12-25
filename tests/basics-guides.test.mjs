import { test } from 'node:test';
import assert from 'node:assert/strict';
import yaml from 'js-yaml';
import { SAMPLE_DOCUMENT, TYPE_ROWS, STRINGIFY_ROWS, ROUND_TRIP_ROWS } from '../src/lib/content/json-basics.ts';
import {
	CONFIG_JSON, CONFIG_XML, CONFIG_YAML, FORMAT_SIZE_ROWS, JSON_AS_YAML_ROWS, XML_ROUND_TRIP, YAML_VALUE_ROWS
} from '../src/lib/content/formats.ts';
import {
	BIG_ID, CORRECT_REQUEST, PATCH_ROWS, PROBLEM_JSON, READ_JSON, REQUEST_ROWS, RESPONSE_CASES
} from '../src/lib/content/rest-api.ts';
import { jsonToYaml } from '../src/lib/utils/json-to-yaml.ts';
import { jsonToXml } from '../src/lib/utils/json-to-xml.ts';
import { yamlToJson } from '../src/lib/utils/yaml-to-json.ts';
import { mapDocument } from '../src/lib/utils/xml-to-json.ts';
import { makeRecords, rawForms } from '../scripts/compare-formats.mjs';

const evaluate = (code) => new Function(`return (${code})`)();
const typeOf = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v);
const outcome = (fn) => {
	try {
		return fn();
	} catch (e) {
		return e.name;
	}
};

test('basics guide: each type row holds one accepted and one rejected text', () => {
	for (const [type, valid, invalid] of TYPE_ROWS) {
		assert.equal(typeOf(JSON.parse(valid)), type);
		assert.throws(() => JSON.parse(invalid), SyntaxError, invalid);
	}
});

test('basics guide: the sample document uses all six types', () => {
	const values = Object.values(JSON.parse(SAMPLE_DOCUMENT)).map(typeOf);
	assert.equal(new Set(values).size, 6);
});

test('basics guide: JSON.stringify gives the listed results', () => {
	for (const [code, expected] of STRINGIFY_ROWS) {
		assert.equal(outcome(() => JSON.stringify(evaluate(code))), expected, code);
	}
});

test('basics guide: JavaScript column of the round trip table', () => {
	for (const [text, js] of ROUND_TRIP_ROWS) assert.equal(JSON.stringify(JSON.parse(text)), js);
});

test('formats guide: the three config files are what the converters produce', () => {
	assert.equal(jsonToYaml(CONFIG_JSON).trim(), CONFIG_YAML);
	assert.equal(jsonToXml(CONFIG_JSON), CONFIG_XML);
	assert.deepEqual(JSON.parse(yamlToJson(CONFIG_YAML)), JSON.parse(CONFIG_JSON));
});

test('formats guide: js-yaml column of the value table', () => {
	for (const [text, expected] of YAML_VALUE_ROWS) {
		assert.equal(JSON.stringify(yaml.load(`v: ${text}`).v), expected, text);
	}
});

test('formats guide: js-yaml column of the JSON as YAML table', () => {
	for (const { raw, jsYaml } of JSON_AS_YAML_ROWS) {
		if (jsYaml === 'ok') assert.deepEqual(yaml.load(raw), JSON.parse(raw));
		else assert.throws(() => yaml.load(raw), new RegExp(jsYaml));
	}
});

test('formats guide: raw sizes', () => {
	const sizes = rawForms(makeRecords(10000)).map(({ text }) => `${(Buffer.byteLength(text) / 1048576).toFixed(2)} MB`);
	assert.deepEqual(sizes, FORMAT_SIZE_ROWS.map(([raw]) => raw));
});

/** Enough of a parser for the flat markup in the example. DOMParser does not exist in Node. */
function parseFlat(xml) {
	const children = [...xml.matchAll(/<(\w+)(?: \/>|>([^<]*)<\/\1>)/g)]
		.map(([, name, text = '']) => ({ name, attributes: [], children: [], text }));
	return { name: 'root', attributes: [], children, text: '' };
}

test('formats guide: types are gone after JSON to XML and back', () => {
	assert.ok(jsonToXml(XML_ROUND_TRIP.before).endsWith(XML_ROUND_TRIP.xml));
	assert.equal(JSON.stringify(mapDocument(parseFlat(XML_ROUND_TRIP.xml))), XML_ROUND_TRIP.after);
});

test('api guide: fetch rows match what Request sends', async () => {
	const fetchRows = REQUEST_ROWS.filter(([call]) => call.startsWith('fetch('));
	assert.equal(fetchRows.length, 2);
	for (const [call, type, body] of fetchRows) {
		const init = evaluate(call.slice('fetch(url, '.length, -1));
		const request = new Request('http://localhost/', init);
		assert.equal(request.headers.get('content-type'), type);
		assert.equal(await request.text(), body);
	}
});

const respond = ({ status, type, body }) =>
	new Response(body, { status, headers: type ? { 'content-type': type } : {} });

test('api guide: res.json() does what the table says', async () => {
	for (const item of RESPONSE_CASES) {
		const res = respond(item);
		assert.equal(res.ok, item.ok, item.id);
		const result = await res.json().then(JSON.stringify, (e) => e.message);
		assert.equal(result, item.result, item.id);
	}
});

test('api guide: readJson separates the failures', async () => {
	const readJson = evaluate(READ_JSON);
	const by = Object.fromEntries(RESPONSE_CASES.map((item) => [item.id, item]));
	assert.equal(await readJson(respond(by.noContent)), null);
	assert.deepEqual(await readJson(respond(by.plain)), { a: 1 });
	await assert.rejects(readJson(respond(by.gateway)), /^Error: HTTP 502, not JSON: <!DOCTYPE html>/);
	await assert.rejects(readJson(respond(by.cut)), /HTTP 200, not JSON/);
	await assert.rejects(readJson(respond(by.notFound)), (e) => e.data.code === 'user_not_found');
});

test('api guide: patch bodies, big ids and the problem document', async () => {
	for (const [code, sent] of PATCH_ROWS) assert.equal(JSON.stringify(evaluate(code)), sent);
	assert.equal(JSON.stringify(await new Response(BIG_ID.sent).json()), BIG_ID.received);
	assert.equal(JSON.parse(PROBLEM_JSON.split('\n\n')[1]).status, 422);
	assert.match(CORRECT_REQUEST, /'Content-Type': 'application\/json'/);
});
