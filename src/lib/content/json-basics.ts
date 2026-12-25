/**
 * Examples behind the "What is JSON" guide.
 *
 * Tests cover the JavaScript results. The other languages were run by hand in December 2026:
 * Python 3.11, jq 1.7.1, Ruby 2.6.
 */

export const SAMPLE_DOCUMENT = `{
  "name": "Ada",
  "age": 36,
  "active": true,
  "email": null,
  "tags": ["math", "code"],
  "address": { "city": "Seoul", "zip": "07030" }
}`;

/** type, accepted by JSON.parse, rejected by JSON.parse */
export const TYPE_ROWS = [
	['string', '"Seoul"', "'Seoul'"],
	['number', '-1.5e3', '07'],
	['boolean', 'true', 'True'],
	['null', 'null', 'undefined'],
	['array', '[1, "a", null]', '[1, 2,]'],
	['object', '{"id": 7}', '{id: 7}']
];

/** JavaScript expression, JSON.stringify result (an error name when it throws) */
export const STRINGIFY_ROWS = [
	['{ a: undefined }', '{}'],
	['[undefined]', '[null]'],
	['{ a: NaN }', '{"a":null}'],
	['{ a: -0 }', '{"a":0}'],
	['{ a: new Date(0) }', '{"a":"1970-01-01T00:00:00.000Z"}'],
	['{ a: new Map([["k", 1]]) }', '{"a":{}}'],
	['{ a: new Error("boom") }', '{"a":{}}'],
	['{ a: 10n }', 'TypeError']
];

/** JSON text, then the text after one parse and serialize in JavaScript, Python, jq, Ruby */
export const ROUND_TRIP_ROWS = [
	['1.0', '1', '1.0', '1.0', '1.0'],
	['1e2', '100', '100.0', '1E+2', '100.0'],
	[
		'12345678901234567890',
		'12345678901234567000',
		'12345678901234567890',
		'12345678901234567890',
		'12345678901234567890'
	],
	['1E400', 'null', 'Infinity', '1E+400', 'ParserError'],
	['{"2":"x","1":"y"}', '{"1":"y","2":"x"}', '{"2": "x", "1": "y"}', '{"2":"x","1":"y"}', '{"2":"x","1":"y"}']
];
