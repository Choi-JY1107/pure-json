/**
 * Inputs and messages printed in the syntax errors guide.
 *
 * Chrome messages are V8 12.4 (Node 22) and are checked by tests/guide-data.test.mjs.
 * The others were recorded from JavaScriptCore on macOS 26.6, Python 3.11 and jq 1.7.1.
 */

/** `shown` stands in for inputs that would be invisible or misleading in a table. */
export const CHROME_MESSAGES: Array<{ raw: string; shown?: string; message: string }> = [
	{
		raw: '{"id": 7, "tags": ["a", "b"],}',
		message: 'Expected double-quoted property name in JSON at position 29 (line 1 column 30)'
	},
	{ raw: '["a", "b",]', message: 'Unexpected token \']\', "["a", "b",]" is not valid JSON' },
	{
		raw: "{'id': 7}",
		message: "Expected property name or '}' in JSON at position 1 (line 1 column 2)"
	},
	{
		raw: '{"a": 1 "b": 2}',
		message: "Expected ',' or '}' after property value in JSON at position 8 (line 1 column 9)"
	},
	{
		raw: '{"id": 7} // note',
		message: 'Unexpected non-whitespace character after JSON at position 10 (line 1 column 11)'
	},
	{
		raw: '{"note": "line one\nline two"}',
		shown: '{"note": "line one⏎line two"}',
		message: 'Bad control character in string literal in JSON at position 18 (line 1 column 19)'
	},
	{
		raw: '{"path": "C:\\Users\\kim"}',
		message: 'Bad escaped character in JSON at position 13 (line 1 column 14)'
	},
	{ raw: '{"ok": True}', message: 'Unexpected token \'T\', "{"ok": True}" is not valid JSON' },
	{ raw: '{"zip": 07030}', message: 'Unexpected number in JSON at position 9 (line 1 column 10)' },
	{
		raw: '{"id": 7, "tags": ["a"',
		message: "Expected ',' or ']' after array element in JSON at position 22 (line 1 column 23)"
	},
	{ raw: '', shown: '(empty)', message: 'Unexpected end of JSON input' }
];

export const PARSER_COMPARISON = [
	{
		input: '["a", "b",]',
		chrome: 'Unexpected token \']\', "["a", "b",]" is not valid JSON',
		safari: 'Unexpected comma at the end of array expression',
		python: 'Expecting value: line 1 column 11 (char 10)',
		jq: 'Expected another array element at line 1, column 11'
	},
	{
		input: "{'id': 7}",
		chrome: "Expected property name or '}' in JSON at position 1 (line 1 column 2)",
		safari: "Single quotes (') are not allowed in JSON",
		python: 'Expecting property name enclosed in double quotes: line 1 column 2 (char 1)',
		jq: 'Invalid numeric literal at line 1, column 6'
	},
	{
		input: '{"id": undefined}',
		chrome: 'Unexpected token \'u\', "{"id": undefined}" is not valid JSON',
		safari: 'Unexpected identifier "undefined"',
		python: 'Expecting value: line 1 column 8 (char 7)',
		jq: 'Invalid numeric literal at line 1, column 17'
	}
];

/** Rejected by Chrome and Safari. `null` means that parser rejects it too. */
export const LENIENT_INPUTS: Array<{
	raw: string;
	shown?: string;
	python: string | null;
	jq: string | null;
}> = [
	{ raw: '{"n": NaN}', python: '{"n": NaN}', jq: '{"n":null}' },
	{ raw: '{"n": Infinity}', python: '{"n": Infinity}', jq: '{"n":1.7976931348623157e+308}' },
	{ raw: '{"zip": 07030}', python: null, jq: '{"zip":7030}' },
	{ raw: '{"n": +1}', python: null, jq: '{"n":1}' },
	{ raw: '{"n": .5}', python: null, jq: '{"n":0.5}' },
	{ raw: '\uFEFF{"id": 7}', shown: 'U+FEFF {"id": 7}', python: null, jq: '{"id":7}' }
];

export const SILENT_CORRUPTION = [
	{ input: '{"path": "C:\\new\\table"}', value: '{"path":"C:\\new\\table"}' },
	{ input: '{"id": 1, "id": 2}', value: '{"id":2}' }
];

export const PATH_EXAMPLE = String.raw`file contains   {"path": "C:\new\table"}
parsed value    C:<line break>ew<tab>able

file should be  {"path": "C:\\new\\table"}
parsed value    C:\new\table`;

export const LOCATE_COMMAND = `python3 -m json.tool broken.json
# Expecting value: line 1 column 11 (char 10)`;
