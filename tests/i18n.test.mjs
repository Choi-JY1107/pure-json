import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const messages = Object.fromEntries(
	['en', 'ko', 'ja'].map((locale) => [locale, JSON.parse(read(`i18n/messages/${locale}.json`))])
);

const MEASURED_GUIDES = [
	'what-is-json',
	'json-syntax-errors',
	'json-vs-yaml-xml',
	'json-rest-api',
	'json-schema',
	'large-json-files'
];

test('every locale holds the same message keys', () => {
	const expected = Object.keys(messages.en).sort();
	assert.deepEqual(Object.keys(messages.ko).sort(), expected);
	assert.deepEqual(Object.keys(messages.ja).sort(), expected);
});

for (const slug of MEASURED_GUIDES) {
	const prefix = `guide_${slug.replaceAll('-', '_')}_`;
	const keys = Object.keys(messages.en).filter((key) => key.startsWith(prefix));
	const sources = read(`src/routes/guides/${slug}/+page.svelte`) + read('src/routes/guides/+page.svelte');

	test(`${slug}: page and messages reference each other completely`, () => {
		const used = [...new Set(sources.match(new RegExp(`\\b${prefix}\\w+`, 'g')))];
		assert.deepEqual(used.sort(), keys.sort());
	});

	test(`${slug}: copy follows the site rules in every locale`, () => {
		for (const [locale, all] of Object.entries(messages)) {
			for (const key of keys) {
				// Braces are placeholders to Paraglide, so a literal one breaks the message.
				assert.doesNotMatch(all[key], /[·—{}]/, `${locale} ${key}`);
			}
		}
	});
}

test('home: tool counts match the tools grid', () => {
	const grid = read('src/lib/components/home/ToolsGrid.svelte');
	const count = String([...grid.matchAll(/href: '\//g)].length);
	assert.equal(read('src/lib/components/home/Hero.svelte').match(/k: 'tools', v: '(\d+)'/)[1], count);
	for (const [locale, all] of Object.entries(messages)) {
		assert.equal(all.home_tools_title.match(/\d+/)?.[0], count, locale);
	}
});
