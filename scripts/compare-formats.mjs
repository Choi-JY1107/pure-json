/**
 * Reproduces the sizes and parse times in the JSON, YAML and XML guide.
 *
 *   node --experimental-strip-types scripts/compare-formats.mjs
 *
 * The Python rows need python3 with PyYAML and are skipped when it is missing.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import yaml from 'js-yaml';
import { jsonToXml } from '../src/lib/utils/json-to-xml.ts';
import { jsonToYaml } from '../src/lib/utils/json-to-yaml.ts';

const hex = (n) => (n >>> 0).toString(16).padStart(8, '0');

/** The same records as measure-large-json.mjs. */
export const makeRecords = (count) =>
	Array.from({ length: count }, (_, i) => ({
		id: i,
		uuid: `${hex(i * 2654435761)}-${hex(i * 40503)}`,
		email: `user${i}@example.com`,
		active: i % 3 === 0,
		score: Math.round((((i * 7919) % 10007) / 10007) * 1e4) / 100,
		created: new Date(1.7e12 + i * 61000).toISOString(),
		address: { city: ['Seoul', 'Busan', 'Tokyo', 'Berlin'][i % 4], zip: String(10000 + (i % 90000)) },
		tags: ['alpha', 'beta', 'gamma'].slice(0, 1 + (i % 3))
	}));

export function rawForms(records) {
	const json = JSON.stringify(records);
	const xml = jsonToXml(json);
	return [
		{ name: 'JSON, minified', text: json },
		{ name: 'JSON, 2 spaces', text: JSON.stringify(records, null, 2) },
		{ name: 'YAML', text: jsonToYaml(json) },
		{ name: 'XML, no whitespace', text: xml.replace(/>\n\s*</g, '><') },
		{ name: 'XML, 2 spaces', text: xml }
	];
}

const PYTHON = `
import json, statistics, sys, time, yaml
import xml.etree.ElementTree as ET
read = lambda name: open(sys.argv[1] + '/' + name, encoding='utf8').read()
j, y, x = read('d.json'), read('d.yaml'), read('d.xml')
def median(fn, runs):
    times = []
    for _ in range(runs):
        start = time.perf_counter(); fn(); times.append((time.perf_counter() - start) * 1000)
    return statistics.median(times)
print('Python json                %.0f ms' % median(lambda: json.loads(j), 5))
print('Python ElementTree         %.0f ms' % median(lambda: ET.fromstring(x), 5))
if yaml.__with_libyaml__:
    print('Python PyYAML, C loader    %.0f ms' % median(lambda: yaml.load(y, Loader=yaml.CSafeLoader), 3))
print('Python PyYAML, safe_load   %.0f ms' % median(lambda: yaml.safe_load(y), 1))
`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const forms = rawForms(makeRecords(10000));
	for (const { name, text } of forms) {
		const raw = (Buffer.byteLength(text) / 1048576).toFixed(2);
		console.log(`${name.padEnd(20)} ${raw} MB, gzip ${(gzipSync(text).length / 1024).toFixed(0)} KB`);
	}

	const median = (fn, runs = 5) => {
		const times = Array.from({ length: runs }, () => {
			const start = performance.now();
			fn();
			return performance.now() - start;
		});
		return times.sort((a, b) => a - b)[runs >> 1].toFixed(0);
	};
	const [json, , yml, xml] = forms.map((form) => form.text);
	console.log(`Node JSON.parse            ${median(() => JSON.parse(json))} ms`);
	console.log(`Node js-yaml               ${median(() => yaml.load(yml))} ms`);

	const dir = mkdtempSync(join(tmpdir(), 'formats-'));
	try {
		writeFileSync(join(dir, 'd.json'), json);
		writeFileSync(join(dir, 'd.yaml'), yml);
		writeFileSync(join(dir, 'd.xml'), xml);
		const { status, stdout } = spawnSync('python3', ['-c', PYTHON, dir], { encoding: 'utf8' });
		console.log(status === 0 ? stdout.trim() : 'Python rows skipped (python3 with PyYAML not found)');
	} finally {
		rmSync(dir, { recursive: true });
	}
}
