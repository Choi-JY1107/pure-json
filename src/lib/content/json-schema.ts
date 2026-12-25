/**
 * Schemas, inputs and results printed in the JSON Schema guide. Each one is run
 * through this site's own generator and validator by tests/guide-data.test.mjs.
 */

export const GENERATOR_SAMPLE = `{
  "id": 7,
  "price": 10.0,
  "nickname": null,
  "tags": []
}`;

/** field, value in the sample, inferred schema, what the author probably meant */
export const GENERATOR_ROWS = [
	{ field: 'price', value: '10.0', inferred: '{"type":"integer"}', wanted: '{"type":"number"}' },
	{
		field: 'nickname',
		value: 'null',
		inferred: '{"type":"null"}',
		wanted: '{"type":["string","null"]}'
	},
	{
		field: 'tags',
		value: '[]',
		inferred: '{"type":"array"}',
		wanted: '{"type":"array","items":{"type":"string"}}'
	}
];

export const REGISTRATION_SCHEMA = `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "username": { "type": "string", "minLength": 3, "pattern": "^[a-zA-Z0-9_]+$" },
    "email": { "type": "string", "format": "email" },
    "age": { "type": "integer", "minimum": 13 }
  },
  "required": ["username", "email"]
}`;

export const REGISTRATION_DATA = `{
  "username": "a!",
  "email": "not-an-email",
  "age": "29"
}`;

export const REGISTRATION_RESULT = `{
  "dialect": "https://json-schema.org/draft/2020-12/schema",
  "valid": false,
  "errors": [
    {
      "path": "/username",
      "keyword": "minLength",
      "message": "must NOT have fewer than 3 characters"
    },
    {
      "path": "/username",
      "keyword": "pattern",
      "message": "must match pattern \\"^[a-zA-Z0-9_]+$\\""
    },
    {
      "path": "/age",
      "keyword": "type",
      "message": "must be integer"
    }
  ]
}`;

export const EMAIL_PATTERN = String.raw`{ "type": "string", "pattern": "^[^@\\s]+@[^@\\s]+$" }`;

export const TOO_PERMISSIVE = [
	{ schema: '{"required":["id"]}', data: '"hello"' },
	{ schema: '{"type":"string","minLenght":8}', data: '"abc"' },
	{ schema: '{"type":"object","properties":{"age":{"type":"integer"}}}', data: '{"agee":"x"}' },
	{ schema: '{"type":"string","pattern":"[0-9]{5}"}', data: '"abc1234567"' },
	{ schema: '{"type":"object","required":["email"]}', data: '{"email":""}' },
	{ schema: '{"type":"integer"}', data: '10.0' }
];

export const TOO_STRICT = [
	{ schema: '{"type":"number","multipleOf":0.01}', data: '19.99' },
	{
		schema: '{"properties":{"role":{"default":"user"}},"required":["role"]}',
		data: '{}'
	},
	{
		schema:
			'{"allOf":[{"properties":{"a":{}},"additionalProperties":false},{"properties":{"b":{}}}]}',
		data: '{"a":1,"b":2}'
	}
];

export const DIALECT_CASES = [
	{
		schema:
			'{"$schema":"https://json-schema.org/draft/2020-12/schema","prefixItems":[{"type":"integer"}]}',
		data: '["x"]',
		valid: false
	},
	{
		schema:
			'{"$schema":"http://json-schema.org/draft-07/schema#","prefixItems":[{"type":"integer"}]}',
		data: '["x"]',
		valid: true
	}
];
