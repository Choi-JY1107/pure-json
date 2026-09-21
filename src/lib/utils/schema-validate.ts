import Ajv from 'ajv';
// The extension is explicit because Node's ESM resolver requires it for this
// subpath, and the prerender step runs this module under Node.
import Ajv2020 from 'ajv/dist/2020.js';

const DRAFT_07 = 'https://json-schema.org/draft-07/schema';
const DRAFT_2020_12 = 'https://json-schema.org/draft/2020-12/schema';

/**
 * A schema that does not declare $schema is validated as 2020-12.
 *
 * Guessing an older draft from the absence of a declaration would be a guess
 * either way, so the assumption is reported in the output instead of hidden.
 */
const DEFAULT_DIALECT = DRAFT_2020_12;

interface Failure {
	/** JSON Pointer into the data. Empty for the document root. */
	path: string;
	keyword: string;
	message: string;
}

/**
 * Validate a JSON document against a JSON Schema.
 *
 * Both inputs are text so the two parse failures can be told apart, which
 * matters because "the schema is broken" and "the data is wrong" call for
 * completely different fixes.
 */
export function validateAgainstSchema(schemaText: string, dataText: string): string {
	if (schemaText.trim() === '') throw new Error('No schema found.');
	if (dataText.trim() === '') throw new Error('No data found.');

	const schema = parse(schemaText, 'schema');
	const data: unknown = parse(dataText, 'data');

	if (schema === null || typeof schema !== 'object' || Array.isArray(schema)) {
		// A boolean is a legal schema in its own right, but only as JSON true or
		// false, which JSON.parse gives us as a primitive rather than an object.
		throw new Error('The schema must be a JSON object.');
	}

	const dialect = selectDialect(schema as Record<string, unknown>);
	const validate = compile(schema, dialect);
	const valid = validate(data);

	return JSON.stringify(
		{
			dialect,
			valid,
			errors: (validate.errors ?? []).map(toFailure)
		},
		null,
		2
	);
}

function parse(text: string, label: string): unknown {
	try {
		return JSON.parse(text);
	} catch (e) {
		throw new Error(`The ${label} is not valid JSON: ${(e as Error).message}`, { cause: e });
	}
}

/**
 * Pick the dialect from the schema's own $schema keyword.
 *
 * This has to be right, and getting it wrong is not always loud. A draft-07
 * tuple, where `items` holds an array, fails to compile as 2020-12 and so
 * announces itself. The other direction is silent: `prefixItems` is a 2020-12
 * keyword, draft-07 has never heard of it, and an unknown keyword is ignored
 * rather than rejected. The same schema over the same data then reports valid
 * under draft-07 and invalid under 2020-12, with nothing to say why, which is
 * why the dialect actually used is reported in the output.
 */
function selectDialect(schema: Record<string, unknown>): string {
	const declared = schema.$schema;
	if (declared === undefined) return DEFAULT_DIALECT;

	if (typeof declared !== 'string') throw new Error('$schema must be a string.');

	// The canonical draft-07 id ends in a fragment and is written over http,
	// while 2020-12 is https without one. Both spellings turn up in the wild.
	const id = declared.replace(/#$/, '').replace(/^http:/, 'https:');
	if (id === DRAFT_2020_12) return DRAFT_2020_12;
	if (id === DRAFT_07) return DRAFT_07;

	throw new Error(
		`Unsupported dialect: ${declared}. This tool validates draft-07 and draft 2020-12.`
	);
}

function compile(schema: object, dialect: string) {
	// A fresh instance per call. Ajv caches by $id, so reusing one would reject a
	// second run of the same schema as a duplicate.
	//
	// strict is off on purpose. The generator on this site emits schemas that
	// pass ajv's strict checks, but a validator receives schemas it did not
	// write, and strict mode rejects constructs the specification allows, such as
	// a type list holding two named types. Refusing to validate a legal schema
	// would be the wrong failure.
	const ajv =
		dialect === DRAFT_2020_12
			? new Ajv2020({ strict: false, allErrors: true })
			: new Ajv({ strict: false, allErrors: true });

	try {
		return ajv.compile(schema);
	} catch (e) {
		// Reached when the schema itself is malformed, and also when it points at a
		// $ref this tool cannot resolve.
		throw new Error(`The schema itself is invalid: ${tidy((e as Error).message)}`, { cause: e });
	}
}

/**
 * Collapse the repeats out of a schema compilation message.
 *
 * Checking a schema against its meta-schema with allErrors on reports the same
 * complaint once per branch it was reached through, so a single misplaced
 * keyword can arrive as the identical sentence eight times over.
 */
function tidy(message: string): string {
	// Ajv puts a summary in front of the list, and leaving it attached would make
	// the first complaint look different from its own repeats.
	const prefix = 'schema is invalid: ';
	const headed = message.startsWith(prefix);
	const body = headed ? message.slice(prefix.length) : message;

	const parts = [...new Set(body.split(', '))];
	return (headed ? prefix : '') + parts.join(', ');
}

/**
 * Keep the three fields that locate a problem.
 *
 * Ajv errors also carry schemaPath and params, but the message already spells
 * out the specifics those hold, and a long error list stays readable without
 * them.
 */
function toFailure(error: { instancePath: string; keyword: string; message?: string }): Failure {
	return {
		path: error.instancePath,
		keyword: error.keyword,
		message: error.message ?? 'is invalid'
	};
}
