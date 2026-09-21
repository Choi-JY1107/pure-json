/**
 * The draft this generator targets. 2020-12 is the current one and the dialect
 * every maintained validator understands, so it is declared rather than left for
 * the reader to guess.
 */
const DIALECT = 'https://json-schema.org/draft/2020-12/schema';

/** The types that can be folded into a type list without losing structure. */
type Primitive = 'string' | 'number' | 'integer' | 'boolean' | 'null';

type SchemaType = Primitive | 'object' | 'array';

interface Schema {
	type?: SchemaType | SchemaType[];
	properties?: Record<string, Schema>;
	required?: string[];
	items?: Schema;
	anyOf?: Schema[];
}

/**
 * Infer a JSON Schema from a sample document.
 *
 * The result describes the sample, not the intent behind it. A single document
 * cannot say which fields are optional, which numbers are meant to be whole or
 * which string is really an enum, so the output is a starting point to edit
 * rather than a finished contract.
 */
export function jsonToSchema(input: string): string {
	if (input.trim() === '') throw new Error('No JSON document found.');

	const value: unknown = JSON.parse(input);
	const schema = infer(value);

	// $schema belongs at the root only, and first, so a reader sees the dialect
	// before the keywords that depend on it.
	return JSON.stringify({ $schema: DIALECT, ...schema }, null, 2);
}

function infer(value: unknown): Schema {
	if (value === null) return { type: 'null' };

	if (Array.isArray(value)) {
		// An empty array says nothing about its elements. Emitting no `items` is
		// honest but permissive: the schema then accepts an array of anything.
		if (value.length === 0) return { type: 'array' };
		return { type: 'array', items: value.map(infer).reduce(merge) };
	}

	if (typeof value === 'object') {
		const entries = Object.entries(value as Record<string, unknown>);
		if (entries.length === 0) return { type: 'object' };

		const properties: Record<string, Schema> = {};
		for (const [key, val] of entries) properties[key] = infer(val);
		// Every key present in the sample is marked required, because a sample
		// cannot distinguish an optional field from one that simply has a value.
		return { type: 'object', properties, required: entries.map(([key]) => key) };
	}

	if (typeof value === 'number') {
		// JSON has a single number type, so 10.0 has already become 10 by the time
		// it arrives here and is indistinguishable from an integer.
		return { type: Number.isInteger(value) ? 'integer' : 'number' };
	}

	if (typeof value === 'string') return { type: 'string' };
	if (typeof value === 'boolean') return { type: 'boolean' };

	// Reached only for undefined, which JSON.parse cannot produce.
	throw new Error('Unsupported value in the document.');
}

/** Combine the schemas of two array elements into one that accepts both. */
function merge(a: Schema, b: Schema): Schema {
	if (same(a, b)) return a;

	if (a.type === 'object' && b.type === 'object') return mergeObjects(a, b);
	if (a.type === 'array' && b.type === 'array') return mergeArrays(a, b);

	// Both sides have to be primitive to combine their types. Mixing a type list
	// with an object schema would drop the object.
	const left = asPrimitives(a);
	const right = asPrimitives(b);
	if (left.length > 0 && right.length > 0) {
		return combinePrimitives(narrow(unique([...left, ...right])));
	}

	return { anyOf: unique([...flatten(a), ...flatten(b)], same) };
}

/**
 * Express a set of primitive types as one schema.
 *
 * A type list is the compact form, but ajv's strict mode, which is its default,
 * rejects every union except a single type paired with null. Both forms are
 * valid under the 2020-12 spec, so the choice is made on which one compiles
 * without the reader having to set allowUnionTypes.
 */
function combinePrimitives(types: Primitive[]): Schema {
	if (types.length === 1) return { type: types[0] };

	const named = types.filter((type) => type !== 'null');
	if (named.length === 1 && types.length === 2) return { type: [named[0], 'null'] };

	return { anyOf: types.map((type) => ({ type })) };
}

/**
 * Drop types that another type in the list already covers.
 *
 * Every integer is a number, so a field seen holding 1 and 2.5 is just a number.
 * Leaving both in would be valid but would read as though the two were
 * alternatives.
 */
function narrow(types: Primitive[]): Primitive[] {
	if (types.includes('number') && types.includes('integer')) {
		return types.filter((type) => type !== 'integer');
	}
	return types;
}

function mergeObjects(a: Schema, b: Schema): Schema {
	const properties: Record<string, Schema> = { ...a.properties };
	for (const [key, schema] of Object.entries(b.properties ?? {})) {
		properties[key] = key in properties ? merge(properties[key], schema) : schema;
	}

	// Required is the intersection. A key missing from any one element proves the
	// field is optional, which is the only thing a sample can prove about it.
	const inB = new Set(b.required ?? []);
	const required = (a.required ?? []).filter((key) => inB.has(key));

	return { type: 'object', properties, required };
}

function mergeArrays(a: Schema, b: Schema): Schema {
	if (!a.items) return b.items ? { type: 'array', items: b.items } : { type: 'array' };
	if (!b.items) return { type: 'array', items: a.items };
	return { type: 'array', items: merge(a.items, b.items) };
}

function isPrimitive(type: SchemaType): type is Primitive {
	return type !== 'object' && type !== 'array';
}

/**
 * The primitive types a schema stands for, or nothing if it is not purely a type
 * declaration. Objects and arrays carry structure that a type list would lose.
 */
function asPrimitives(schema: Schema): Primitive[] {
	if (schema.type === undefined) return [];
	const types = Array.isArray(schema.type) ? schema.type : [schema.type];
	const primitives = types.filter(isPrimitive);
	return primitives.length === types.length ? primitives : [];
}

/** anyOf members are spliced in rather than nested, so branches stay flat. */
function flatten(schema: Schema): Schema[] {
	return schema.anyOf ?? [schema];
}

function same(a: Schema, b: Schema): boolean {
	return JSON.stringify(a) === JSON.stringify(b);
}

function unique<T>(items: T[], eq: (a: T, b: T) => boolean = (a, b) => a === b): T[] {
	const result: T[] = [];
	for (const item of items) {
		if (!result.some((kept) => eq(kept, item))) result.push(item);
	}
	return result;
}
