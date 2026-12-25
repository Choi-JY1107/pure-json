/**
 * A minimal view of an XML element.
 *
 * Parsing and mapping are kept apart on purpose. Parsing uses the browser's
 * `DOMParser`, which already handles CDATA, entities and namespaces correctly and
 * costs nothing to ship. Mapping is the part where this tool has to invent
 * conventions, so it works on this structure instead of on a `Document` and can
 * be exercised without a DOM.
 */
export interface XmlNode {
	name: string;
	attributes: Array<[string, string]>;
	children: XmlNode[];
	/** Direct text content only, with the text of child elements excluded. */
	text: string;
}

const ATTRIBUTE_PREFIX = '@';
const TEXT_KEY = '#text';

export function xmlToJson(input: string): string {
	if (input.trim() === '') throw new Error('No XML document found.');
	return JSON.stringify(mapDocument(parseXml(input)), null, 2);
}

/** The root element name is kept, because for arbitrary XML it carries meaning. */
export function mapDocument(root: XmlNode): unknown {
	return { [root.name]: mapNode(root) };
}

/**
 * Turn an element into a JSON value.
 *
 * Every value stays a string. XML has no type information, so deciding that
 * `<zip>07030</zip>` is the number 7030 would corrupt it, and the same reasoning
 * already governs the CSV to JSON tool.
 */
function mapNode(node: XmlNode): unknown {
	const result: Record<string, unknown> = {};
	for (const [name, value] of node.attributes) {
		result[ATTRIBUTE_PREFIX + name] = value;
	}

	// Siblings that share a name become an array. A name that appears once stays
	// a single value, which is the long standing ambiguity of XML to JSON: the
	// document does not say whether a one item list is a list.
	const groups = new Map<string, unknown[]>();
	for (const child of node.children) {
		const mapped = mapNode(child);
		const group = groups.get(child.name);
		if (group) group.push(mapped);
		else groups.set(child.name, [mapped]);
	}

	const text = node.text.trim();

	if (groups.size === 0) {
		// A leaf with nothing on it at all is null, which is what the JSON to XML
		// tool emits `<tag />` for.
		if (Object.keys(result).length === 0) return text === '' ? null : text;
		if (text !== '') result[TEXT_KEY] = text;
		return result;
	}

	for (const [name, group] of groups) {
		result[name] = group.length === 1 ? group[0] : group;
	}
	// Text that sits alongside child elements loses its position in the process.
	if (text !== '') result[TEXT_KEY] = text;
	return result;
}

function parseXml(input: string): XmlNode {
	if (typeof DOMParser === 'undefined') {
		throw new Error('XML parsing is only available in the browser.');
	}

	const doc = new DOMParser().parseFromString(input, 'application/xml');

	// A failed parse yields a document containing a `parsererror` element rather
	// than throwing. Chrome and Safari wrap the useful line in a `div` between two
	// `h3` headings; Firefox puts it directly in the element. Reading the `div`
	// first and falling back to the whole element covers both without shipping the
	// surrounding "This page contains the following errors" boilerplate.
	const failure = doc.querySelector('parsererror');
	if (failure) {
		const detail = (failure.querySelector('div') ?? failure).textContent ?? '';
		const line = detail.trim().split('\n')[0];
		throw new Error(line === '' ? 'The XML could not be parsed.' : line);
	}

	const root = doc.documentElement;
	if (!root) throw new Error('The XML has no root element.');

	return toNode(root);
}

function toNode(element: Element): XmlNode {
	const children: XmlNode[] = [];
	let text = '';

	for (const child of Array.from(element.childNodes)) {
		if (child.nodeType === Node.ELEMENT_NODE) {
			children.push(toNode(child as Element));
		} else if (child.nodeType === Node.TEXT_NODE || child.nodeType === Node.CDATA_SECTION_NODE) {
			// CDATA is folded into plain text. Its only purpose is to avoid escaping,
			// and that distinction has no JSON equivalent.
			text += child.nodeValue ?? '';
		}
		// Comments and processing instructions are dropped.
	}

	return {
		// `nodeName` keeps any namespace prefix. Dropping it would silently merge
		// two distinct elements that differ only by namespace.
		name: element.nodeName,
		attributes: Array.from(element.attributes).map((attr) => [attr.name, attr.value]),
		children,
		text
	};
}
