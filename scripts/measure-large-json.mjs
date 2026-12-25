/**
 * Reproduces the Node figures in the large files guide.
 *
 *   node --expose-gc scripts/measure-large-json.mjs [records]
 *
 * Data goes to a temporary directory that is removed at the end. Peak memory is
 * measured in child processes, because one process can only report one peak.
 */
import { execFileSync } from 'node:child_process';
import { createReadStream, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const MB = 1024 * 1024;
const mb = (bytes) => `${(bytes / MB).toFixed(1)} MB`;
const hex = (n) => (n >>> 0).toString(16).padStart(8, '0');

const record = (i) => ({
	id: i,
	uuid: `${hex(i * 2654435761)}-${hex(i * 40503)}`,
	email: `user${i}@example.com`,
	active: i % 3 === 0,
	score: Math.round((((i * 7919) % 10007) / 10007) * 1e4) / 100,
	created: new Date(1.7e12 + i * 61000).toISOString(),
	address: { city: ['Seoul', 'Busan', 'Tokyo', 'Berlin'][i % 4], zip: String(10000 + (i % 90000)) },
	tags: ['alpha', 'beta', 'gamma'].slice(0, 1 + (i % 3))
});

const [mode, path] = process.argv.slice(2);

if (mode === '--whole' || mode === '--lines') {
	const start = performance.now();
	let total = 0;
	if (mode === '--whole') {
		for (const r of JSON.parse(readFileSync(path, 'utf8'))) if (r.active) total += r.score;
	} else {
		for await (const line of createInterface({ input: createReadStream(path) })) {
			if (!line) continue;
			const r = JSON.parse(line);
			if (r.active) total += r.score;
		}
	}
	const ms = (performance.now() - start).toFixed(0);
	const peak = (process.resourceUsage().maxRSS / 1024).toFixed(0);
	console.log(`${mode.slice(2)}: ${ms} ms, peak ${peak} MB, sum ${total.toFixed(2)}`);
} else {
	const count = Number(mode ?? 250000);
	const records = Array.from({ length: count }, (_, i) => record(i));
	const minified = JSON.stringify(records);
	const forms = {
		'4 spaces': JSON.stringify(records, null, 4),
		'2 spaces': JSON.stringify(records, null, 2),
		minified,
		ndjson: records.map((r) => JSON.stringify(r)).join('\n')
	};
	console.log(`${count} records`);
	for (const [name, text] of Object.entries(forms)) {
		console.log(`${name}: ${mb(Buffer.byteLength(text))}, gzip ${mb(gzipSync(text).length)}`);
	}

	const times = [];
	for (let run = 0; run < 5; run++) {
		globalThis.gc?.();
		const start = performance.now();
		JSON.parse(minified);
		times.push(performance.now() - start);
	}
	console.log(`parse: ${times.sort((a, b) => a - b)[2].toFixed(0)} ms (median of 5)`);

	const dir = mkdtempSync(join(tmpdir(), 'pure-json-'));
	try {
		writeFileSync(join(dir, 'd.json'), minified);
		writeFileSync(join(dir, 'd.ndjson'), forms.ndjson);
		const self = fileURLToPath(import.meta.url);
		for (const [flag, file] of [['--whole', 'd.json'], ['--lines', 'd.ndjson']]) {
			process.stdout.write(execFileSync(process.execPath, [self, flag, join(dir, file)]));
		}
	} finally {
		rmSync(dir, { recursive: true });
	}
}
