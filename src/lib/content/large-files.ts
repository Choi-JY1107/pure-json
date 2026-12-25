/**
 * Measurements behind the large files guide.
 *
 * Reproduce the Node figures with `node scripts/measure-large-json.mjs`. Sizes use
 * 1 MB = 1,048,576 bytes.
 */

export const SAMPLE_RECORD = `{
  "id": 0,
  "uuid": "00000000-00000000",
  "email": "user0@example.com",
  "active": true,
  "score": 0,
  "created": "2023-11-14T22:13:20.000Z",
  "address": { "city": "Seoul", "zip": "10000" },
  "tags": ["alpha"]
}`;

/** records, minified size, JSON.parse, JSON.stringify with indent, heap held by the result */
export const PARSE_ROWS = [
	['5,000', '1.0 MB', '4 ms', '2 ms', '2 MB'],
	['25,000', '4.8 MB', '16 ms', '13 ms', '9 MB'],
	['250,000', '48.7 MB', '154 ms', '131 ms', '82 MB'],
	['500,000', '97.6 MB', '313 ms', '269 ms', '162 MB']
];

/**
 * Time from opening the file to the tree being laid out, in Chrome 156. `allRows` is the
 * viewer before ADR-012, measured on the deployed site. `visibleRows` is the current
 * viewer, the median of five loads on the development server.
 */
export const TREE_ROWS = [
	{ records: 500, size: '97 KB', rows: 4501, allRows: '0.13 s', visibleRows: '16 ms' },
	{ records: 2500, size: '489 KB', rows: 22501, allRows: '0.7 s', visibleRows: '23 ms' },
	{ records: 5000, size: '979 KB', rows: 45001, allRows: '1.8 s', visibleRows: '30 ms' },
	{ records: 12500, size: '2.4 MB', rows: 112501, allRows: '6.7 s', visibleRows: '47 ms' },
	{ records: 25000, size: '4.8 MB', rows: 225001, allRows: '11.6 s', visibleRows: '80 ms' }
];

/** 250,000 records: raw size, gzip size. Labels are translated on the page. */
export const SIZE_ROWS = [
	['87.3 MB', '7.5 MB'],
	['71.1 MB', '7.8 MB'],
	['48.7 MB', '7.5 MB'],
	['48.7 MB', '7.5 MB'],
	['35.3 MB', '6.8 MB']
];

/** size, whole-file time and peak memory, line-by-line time and peak memory */
export const STREAM_ROWS = [
	['48.7 MB', '192 ms', '329 MB', '228 ms', '71 MB'],
	['97.6 MB', '366 ms', '575 MB', '415 ms', '71 MB']
];

export const JQ_SLICE = `# keep the first 50 records of a top-level array
jq '.[0:50]' big.json > sample.json`;

export const READ_LINES = `import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

let total = 0;
const lines = createInterface({ input: createReadStream('big.ndjson') });
for await (const line of lines) {
  if (!line) continue;
  const record = JSON.parse(line);
  if (record.active) total += record.score;
}`;

export const TO_NDJSON = `# one record per line, from a top-level array
jq -c '.[]' big.json > big.ndjson`;
