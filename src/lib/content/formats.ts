/**
 * Examples and measurements behind the JSON, YAML and XML guide.
 *
 * Tests cover js-yaml, the converters and the raw sizes. PyYAML 6.0.2 and Ruby 2.6 were run by
 * hand in December 2026. Reproduce sizes and times with `node scripts/compare-formats.mjs`.
 */

export const CONFIG_JSON = `{
  "service": "api",
  "port": 8080,
  "debug": false,
  "hosts": ["a.example.com", "b.example.com"]
}`;

export const CONFIG_YAML = `service: api
port: 8080
debug: false
hosts:
  - a.example.com
  - b.example.com`;

export const CONFIG_XML = `<?xml version="1.0" encoding="UTF-8"?>
<root>
  <service>api</service>
  <port>8080</port>
  <debug>false</debug>
  <hosts>a.example.com</hosts>
  <hosts>b.example.com</hosts>
</root>`;

/** 10,000 records: raw size, gzip size. Labels are translated on the page. */
export const FORMAT_SIZE_ROWS = [
	['1.92 MB', '306 KB'],
	['2.81 MB', '318 KB'],
	['2.01 MB', '310 KB'],
	['2.52 MB', '312 KB'],
	['3.18 MB', '304 KB']
];

/** Value after `v: `, then what js-yaml 4, PyYAML 6 and Ruby 2.6 return */
export const YAML_VALUE_ROWS = [
	['NO', '"NO"', 'False', 'false'],
	['on', '"on"', 'True', 'true'],
	['012', '12', '10', '10'],
	['22:22', '"22:22"', '1342', '80520'],
	['1e3', '1000', "'1e3'", '"1e3"'],
	['3.10', '3.1', '3.1', '3.1'],
	['"NO"', '"NO"', "'NO'", '"NO"']
];

/** Valid JSON read by YAML parsers. `ok` means the value matched JSON.parse. */
export const JSON_AS_YAML_ROWS = [
	{ shown: '{"a": 1, "b": [true, null]}', raw: '{"a": 1, "b": [true, null]}', jsYaml: 'ok', python: 'ok', ruby: 'ok' },
	{ shown: '{<newline><tab>"a": 1}', raw: '{\n\t"a": 1}', jsYaml: 'ok', python: 'ScannerError', ruby: 'ok' },
	{ shown: '{"a": 1e3}', raw: '{"a": 1e3}', jsYaml: 'ok', python: "'1e3'", ruby: '"1e3"' },
	{ shown: '{"a": 1, "a": 2}', raw: '{"a": 1, "a": 2}', jsYaml: 'duplicated mapping key', python: 'ok', ruby: 'ok' }
];

export const XML_ROUND_TRIP = {
	before: '{"id":7,"active":true,"tags":["a"],"note":null}',
	xml: '<root>\n  <id>7</id>\n  <active>true</active>\n  <tags>a</tags>\n  <note />\n</root>',
	after: '{"root":{"id":"7","active":"true","tags":"a","note":null}}'
};

/** Median parse time for the 10,000 records. Parser, format, time */
export const PARSE_TIME_ROWS = [
	['Node JSON.parse', 'JSON', '0.005 s'],
	['Node js-yaml', 'YAML', '0.04 s'],
	['Python json', 'JSON', '0.01 s'],
	['Python ElementTree', 'XML', '0.03 s'],
	['Python PyYAML, C loader', 'YAML', '0.6 s'],
	['Python PyYAML, safe_load', 'YAML', '3.0 s']
];
