/**
 * Claims that RFC 7519 defines as NumericDate, a count of seconds since the
 * epoch. They are the only claims whose meaning is fixed enough to translate.
 */
const DATE_CLAIMS = ['iat', 'nbf', 'exp'] as const;

/** Beyond this the seconds value overflows the range of a JS Date. */
const MAX_NUMERIC_DATE = 8.64e12;

/**
 * Decode a JWT into JSON.
 *
 * This decodes, it does not verify. The signature is copied through as the
 * base64url text it arrived as, because checking it needs the issuer's key and
 * nothing in the token itself can supply that. A token that fails verification
 * decodes exactly as cleanly as one that passes.
 */
export function jwtDecode(input: string): string {
	const parts = normalize(input).split('.');

	if (parts.length === 5) {
		throw new Error(
			'This is a JWE, which carries an encrypted payload. Reading it requires the decryption key.'
		);
	}
	if (parts.length !== 3) {
		throw new Error(`A JWT has three parts separated by dots. This has ${parts.length}.`);
	}

	const [header, payload, signature] = parts;
	const result: Record<string, unknown> = {
		header: decodeSegment(header, 'header'),
		payload: decodeSegment(payload, 'payload'),
		// An empty signature is legal and means `alg` is `none`, an unsecured JWT.
		signature
	};

	const timestamps = readTimestamps(result.payload as Record<string, unknown>);
	if (timestamps) result.timestamps = timestamps;

	return JSON.stringify(result, null, 2);
}

/**
 * All whitespace is stripped, not just the ends. A JWT contains none, so a token
 * that picked up line breaks from a wrapped terminal or a copied HTTP header is
 * unambiguously recoverable. The `Bearer` prefix goes too, since that is where
 * most tokens are copied from.
 */
function normalize(input: string): string {
	const token = input.replace(/\s+/g, '').replace(/^Bearer/i, '');
	if (token === '') throw new Error('No token found.');
	return token;
}

function decodeSegment(segment: string, label: string): Record<string, unknown> {
	if (segment === '') throw new Error(`The ${label} is empty.`);

	const json = decodeBase64Url(segment, label);

	let value: unknown;
	try {
		value = JSON.parse(json);
	} catch (e) {
		throw new Error(`The ${label} decoded, but it is not valid JSON: ${(e as Error).message}`, {
			cause: e
		});
	}

	// RFC 7519 requires both to be JSON objects. A bare string or array decodes
	// fine and would then silently break every consumer of the token.
	if (value === null || typeof value !== 'object' || Array.isArray(value)) {
		throw new Error(`The ${label} must be a JSON object.`);
	}
	return value as Record<string, unknown>;
}

function decodeBase64Url(segment: string, label: string): string {
	// Standard base64 is accepted even though RFC 7515 mandates base64url,
	// because a token from an encoder that got this wrong is still a token the
	// reader needs to look inside.
	const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(normalized)) {
		throw new Error(`The ${label} is not valid base64url.`);
	}

	// base64url drops the padding that atob requires.
	const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');

	let binary: string;
	try {
		binary = atob(padded);
	} catch (e) {
		throw new Error(`The ${label} is not valid base64url.`, { cause: e });
	}

	// atob yields one char per byte, so the bytes have to be re-read as UTF-8.
	// Skipping this turns any non-ASCII claim into mojibake.
	const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
	try {
		return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
	} catch (e) {
		throw new Error(`The ${label} is not valid UTF-8.`, { cause: e });
	}
}

/**
 * Restate the date claims as ISO 8601, in a block of their own so the payload
 * stays byte for byte what the token said.
 *
 * Whether the token is expired is deliberately not reported. That answer depends
 * on when you ask, and an output that changes on its own cannot be diffed,
 * cached or quoted in a bug report.
 */
function readTimestamps(payload: Record<string, unknown>): Record<string, string> | null {
	const result: Record<string, string> = {};

	for (const claim of DATE_CLAIMS) {
		const value = payload[claim];
		// A claim held as a string is non-conformant and is left untranslated
		// rather than guessed at.
		if (typeof value !== 'number' || !Number.isFinite(value)) continue;
		if (Math.abs(value) > MAX_NUMERIC_DATE) continue;
		result[claim] = new Date(value * 1000).toISOString();
	}

	return Object.keys(result).length === 0 ? null : result;
}
