/**
 * Requests and responses behind the REST API guide.
 *
 * Captured in December 2026 from a local server with Node 22.13 fetch, curl 8.7.1 and
 * requests 2.32. Tests cover the fetch rows through Request and Response.
 */

/** Call, Content-Type the server received, body the server received */
export const REQUEST_ROWS = [
	["fetch(url, { method: 'POST', body: { a: 1 } })", 'text/plain;charset=UTF-8', '[object Object]'],
	["fetch(url, { method: 'POST', body: JSON.stringify({ a: 1 }) })", 'text/plain;charset=UTF-8', '{"a":1}'],
	[`curl -d '{"a":1}' url`, 'application/x-www-form-urlencoded', '{"a":1}'],
	[`curl --json '{"a":1}' url`, 'application/json', '{"a":1}'],
	[`requests.post(url, data='{"a":1}')`, '(none)', '{"a":1}'],
	["requests.post(url, json={'a': 1})", 'application/json', '{"a": 1}']
];

export const CORRECT_REQUEST = `await fetch('/api/users/7', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ bio: null })
});`;

/** What the server sent, res.ok, and what res.json() did. Labels are translated on the page. */
export const RESPONSE_CASES: Array<{
	id: 'notFound' | 'noContent' | 'gateway' | 'cut' | 'plain';
	status: number;
	type: string | null;
	body: string | null;
	ok: boolean;
	result: string;
}> = [
	{
		id: 'notFound',
		status: 404,
		type: 'application/json',
		body: '{"code":"user_not_found"}',
		ok: false,
		result: '{"code":"user_not_found"}'
	},
	{ id: 'noContent', status: 204, type: null, body: null, ok: true, result: 'Unexpected end of JSON input' },
	{
		id: 'gateway',
		status: 502,
		type: 'text/html',
		body: '<!DOCTYPE html><title>Bad Gateway</title>',
		ok: false,
		result: 'Unexpected token \'<\', "<!DOCTYPE "... is not valid JSON'
	},
	{
		id: 'cut',
		status: 200,
		type: 'application/json',
		body: '{"items":[{"id":1},{"id"',
		ok: true,
		result: "Expected ':' after property name in JSON at position 24 (line 1 column 25)"
	},
	{ id: 'plain', status: 200, type: 'text/plain', body: '{"a":1}', ok: true, result: '{"a":1}' }
];

export const READ_JSON = `async function readJson(res) {
  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(\`HTTP \${res.status}, not JSON: \${text.slice(0, 40)}\`);
    }
  }
  if (!res.ok) throw Object.assign(new Error(\`HTTP \${res.status}\`), { data });
  return data;
}`;

/** Expression, text that is sent */
export const PATCH_ROWS = [
	['{ nickname: undefined, bio: "hi" }', '{"bio":"hi"}'],
	['{ nickname: null, bio: "hi" }', '{"nickname":null,"bio":"hi"}'],
	['{ nickname: "", bio: "hi" }', '{"nickname":"","bio":"hi"}']
];

export const BIG_ID = {
	sent: '{"id":9007199254740993,"id_str":"9007199254740993"}',
	received: '{"id":9007199254740992,"id_str":"9007199254740993"}'
};

export const PROBLEM_JSON = `HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.example.com/problems/invalid-email",
  "title": "The email address is not valid.",
  "status": 422,
  "detail": "'not-an-email' has no @ sign.",
  "instance": "/users/7"
}`;
