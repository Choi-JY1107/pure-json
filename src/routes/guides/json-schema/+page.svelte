<script lang="ts">
	import GuidePage from '$lib/components/guide/GuidePage.svelte';
	import {
		DIALECT_CASES,
		EMAIL_PATTERN,
		GENERATOR_ROWS,
		GENERATOR_SAMPLE,
		REGISTRATION_DATA,
		REGISTRATION_RESULT,
		REGISTRATION_SCHEMA,
		TOO_PERMISSIVE,
		TOO_STRICT
	} from '$lib/content/json-schema';
	import * as m from '$lib/paraglide/messages.js';

	const looseReasons = $derived([
		m.guide_json_schema_loose1(),
		m.guide_json_schema_loose2(),
		m.guide_json_schema_loose3(),
		m.guide_json_schema_loose4(),
		m.guide_json_schema_loose5(),
		m.guide_json_schema_loose6()
	]);
	const strictReasons = $derived([
		m.guide_json_schema_strict1(),
		m.guide_json_schema_strict2(),
		m.guide_json_schema_strict3()
	]);
</script>

<GuidePage
	metaTitle={m.guide_json_schema_title()}
	metaDescription={m.guide_json_schema_description()}
	title={m.guide_json_schema_h1()}
	intro={m.guide_json_schema_intro()}
	modified="2026-12-26"
	sections={[
		{
			title: m.guide_json_schema_s1_title(),
			paragraphs: [m.guide_json_schema_s1_p1()],
			codeExample: GENERATOR_SAMPLE,
			after: [m.guide_json_schema_s1_p2()]
		},
		{
			paragraphs: [],
			table: {
				headers: [m.guide_json_schema_th_field(), m.guide_json_schema_th_value(), m.guide_json_schema_th_inferred(), m.guide_json_schema_th_wanted()],
				rows: GENERATOR_ROWS.map((r) => [r.field, r.value, r.inferred, r.wanted]),
				code: [0, 1, 2, 3]
			}
		},
		{
			title: m.guide_json_schema_s2_title(),
			paragraphs: [m.guide_json_schema_s2_p1()],
			codeExample: REGISTRATION_SCHEMA,
			after: [m.guide_json_schema_s2_p2()]
		},
		{ paragraphs: [], codeExample: REGISTRATION_DATA, after: [m.guide_json_schema_s2_p3()] },
		{ paragraphs: [], codeExample: REGISTRATION_RESULT },
		{
			title: m.guide_json_schema_s3_title(),
			paragraphs: [m.guide_json_schema_s3_p1(), m.guide_json_schema_s3_p2()],
			codeExample: EMAIL_PATTERN
		},
		{
			title: m.guide_json_schema_s4_title(),
			paragraphs: [m.guide_json_schema_s4_p1()],
			table: {
				headers: [m.guide_json_schema_th_schema(), m.guide_json_schema_th_data(), m.guide_json_schema_th_why()],
				rows: TOO_PERMISSIVE.map((r, i) => [r.schema, r.data, looseReasons[i]]),
				code: [0, 1]
			}
		},
		{
			title: m.guide_json_schema_s5_title(),
			paragraphs: [m.guide_json_schema_s5_p1()],
			table: {
				headers: [m.guide_json_schema_th_schema(), m.guide_json_schema_th_data(), m.guide_json_schema_th_why()],
				rows: TOO_STRICT.map((r, i) => [r.schema, r.data, strictReasons[i]]),
				code: [0, 1]
			}
		},
		{
			title: m.guide_json_schema_s6_title(),
			paragraphs: [m.guide_json_schema_s6_p1()],
			table: {
				headers: [m.guide_json_schema_th_draft(), m.guide_json_schema_th_rule(), m.guide_json_schema_th_data(), m.guide_json_schema_th_result()],
				rows: DIALECT_CASES.map((r, i) => [
					i === 0 ? '2020-12' : 'draft-07',
					'"prefixItems":[{"type":"integer"}]',
					r.data,
					r.valid ? m.guide_json_schema_valid() : m.guide_json_schema_invalid()
				]),
				code: [1, 2]
			},
			after: [m.guide_json_schema_s6_p2()]
		},
		{
			title: m.guide_json_schema_s7_title(),
			paragraphs: [m.guide_json_schema_s7_p1()]
		}
	]}
	relatedTools={[
		{ href: '/json-to-schema', label: 'JSON → JSON Schema' },
		{ href: '/json-schema-validator', label: 'JSON Schema Validator' },
		{ href: '/json-to-typescript', label: 'JSON → TypeScript' }
	]}
	faqs={[
		{ question: m.guide_json_schema_faq_q1(), answer: m.guide_json_schema_faq_a1() },
		{ question: m.guide_json_schema_faq_q2(), answer: m.guide_json_schema_faq_a2() }
	]}
/>
