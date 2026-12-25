<script lang="ts">
	import GuidePage from '$lib/components/guide/GuidePage.svelte';
	import {
		ROUND_TRIP_ROWS,
		SAMPLE_DOCUMENT,
		STRINGIFY_ROWS,
		TYPE_ROWS
	} from '$lib/content/json-basics';
	import * as m from '$lib/paraglide/messages.js';
</script>

<GuidePage
	metaTitle={m.guide_what_is_json_title()}
	metaDescription={m.guide_what_is_json_description()}
	title={m.guide_what_is_json_h1()}
	intro={m.guide_what_is_json_intro()}
	modified="2026-12-26"
	sections={[
		{
			title: m.guide_what_is_json_s1_title(),
			paragraphs: [m.guide_what_is_json_s1_p1()],
			codeExample: SAMPLE_DOCUMENT,
			after: [m.guide_what_is_json_s1_p2()]
		},
		{
			title: m.guide_what_is_json_s2_title(),
			paragraphs: [m.guide_what_is_json_s2_p1()],
			table: {
				headers: [m.guide_what_is_json_th_type(), m.guide_what_is_json_th_valid(), m.guide_what_is_json_th_invalid()],
				rows: TYPE_ROWS,
				code: [0, 1, 2]
			},
			after: [m.guide_what_is_json_s2_p2()]
		},
		{
			title: m.guide_what_is_json_s3_title(),
			paragraphs: [m.guide_what_is_json_s3_p1()],
			table: { headers: [m.guide_what_is_json_th_value(), m.guide_what_is_json_th_result()], rows: STRINGIFY_ROWS, code: [0, 1] },
			after: [m.guide_what_is_json_s3_p2()]
		},
		{
			title: m.guide_what_is_json_s4_title(),
			paragraphs: [m.guide_what_is_json_s4_p1()],
			table: {
				headers: [m.guide_what_is_json_th_text(), 'JavaScript', 'Python', 'jq', 'Ruby'],
				rows: ROUND_TRIP_ROWS,
				code: [0, 1, 2, 3, 4]
			},
			after: [m.guide_what_is_json_s4_p2(), m.guide_what_is_json_s4_p3()]
		},
		{
			title: m.guide_what_is_json_s5_title(),
			paragraphs: [],
			list: [m.guide_what_is_json_s5_li1(), m.guide_what_is_json_s5_li2(), m.guide_what_is_json_s5_li3(), m.guide_what_is_json_s5_li4()]
		}
	]}
	relatedTools={[
		{ href: '/', label: 'JSON Viewer' },
		{ href: '/json-formatter', label: 'JSON Formatter' },
		{ href: '/json-schema-validator', label: 'JSON Schema Validator' }
	]}
	faqs={[
		{ question: m.guide_what_is_json_faq_q1(), answer: m.guide_what_is_json_faq_a1() },
		{ question: m.guide_what_is_json_faq_q2(), answer: m.guide_what_is_json_faq_a2() }
	]}
/>
