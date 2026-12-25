import yaml from 'js-yaml';

const TIMESTAMP_TAG = 'tag:yaml.org,2002:timestamp';
const BINARY_TAG = 'tag:yaml.org,2002:binary';

/** A type that never resolves, used to switch an inherited tag back off. */
function disable(tag: string): yaml.Type {
	return new yaml.Type(tag, { kind: 'scalar', resolve: () => false });
}

/**
 * js-yaml's default schema with the two tags JSON cannot carry switched off.
 *
 * `timestamp` resolves `2026-01-01` to a JS `Date`, which serialises as
 * `"2026-01-01T00:00:00.000Z"` and so invents a time and a timezone the source
 * never gave. `binary` resolves to a byte array, which serialises as an object
 * keyed by index (`{"0":104,"1":105}`) rather than anything a reader can use.
 *
 * Everything else the default schema adds on top of YAML 1.2 does map onto JSON,
 * so merge keys, sets, ordered maps and pairs all stay enabled.
 */
const SCHEMA = yaml.DEFAULT_SCHEMA.extend({
	implicit: [disable(TIMESTAMP_TAG)],
	explicit: [disable(TIMESTAMP_TAG), disable(BINARY_TAG)]
});

/**
 * Convert a YAML document to JSON.
 *
 * Multiple documents in one stream become a JSON array, so a Kubernetes style
 * manifest separated by `---` converts instead of failing.
 */
export function yamlToJson(input: string): string {
	const docs = loadDocuments(input);
	if (docs.length === 0) throw new Error('No YAML document found.');

	// An empty document (`---` with nothing after it) parses as undefined, which
	// JSON.stringify drops entirely. Null is the JSON equivalent.
	const normalized = docs.map((doc) => (doc === undefined ? null : doc));
	const value = normalized.length === 1 ? normalized[0] : normalized;

	assertRepresentable(value, '$');
	return JSON.stringify(value, null, 2);
}

function loadDocuments(input: string): unknown[] {
	try {
		return yaml.loadAll(input, null, { schema: SCHEMA });
	} catch (e) {
		const message = (e as Error).message;
		// Reached for the two tags SCHEMA switches off. js-yaml's own message
		// quotes the full tag URI, which tells the reader nothing about what to do.
		const tag = /cannot resolve a node with !<tag:yaml\.org,2002:([^>]+)> explicit tag/.exec(
			message
		);
		if (tag) {
			throw new Error(
				`The !!${tag[1]} tag has no JSON equivalent. Remove the tag and write the value as plain YAML.`,
				{ cause: e }
			);
		}
		throw e;
	}
}

/**
 * Reject values JSON cannot represent.
 *
 * `.inf` and `.nan` are valid YAML floats but JSON has no literal for either, so
 * JSON.stringify writes `null` and the reader never learns the value was lost.
 * Failing with the path is more useful than quietly corrupting the document.
 */
function assertRepresentable(value: unknown, path: string): void {
	if (typeof value === 'number' && !Number.isFinite(value)) {
		throw new Error(`JSON cannot represent ${describeNumber(value)} at ${path}.`);
	}

	if (Array.isArray(value)) {
		value.forEach((item, i) => assertRepresentable(item, `${path}[${i}]`));
		return;
	}

	if (value !== null && typeof value === 'object') {
		for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
			assertRepresentable(val, `${path}.${key}`);
		}
	}
}

function describeNumber(value: number): string {
	if (Number.isNaN(value)) return '.nan';
	return value > 0 ? '.inf' : '-.inf';
}
