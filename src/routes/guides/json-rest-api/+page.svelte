<script lang="ts">
	import GuidePage from '$lib/components/guide/GuidePage.svelte';
	import {
		BIG_ID,
		CORRECT_REQUEST,
		PATCH_ROWS,
		PROBLEM_JSON,
		READ_JSON,
		REQUEST_ROWS,
		RESPONSE_CASES
	} from '$lib/content/rest-api';
	import * as m from '$lib/paraglide/messages.js';

	const cases = $derived({
		notFound: m.guide_json_rest_api_case_not_found(),
		noContent: m.guide_json_rest_api_case_no_content(),
		gateway: m.guide_json_rest_api_case_gateway(),
		cut: m.guide_json_rest_api_case_cut(),
		plain: m.guide_json_rest_api_case_plain()
	});
</script>

<GuidePage
	metaTitle={m.guide_json_rest_api_title()}
	metaDescription={m.guide_json_rest_api_description()}
	title={m.guide_json_rest_api_h1()}
	intro={m.guide_json_rest_api_intro()}
	modified="2026-12-26"
	sections={[
		{
			title: m.guide_json_rest_api_s1_title(),
			paragraphs: [m.guide_json_rest_api_s1_p1()],
			table: {
				headers: [m.guide_json_rest_api_th_call(), 'Content-Type', m.guide_json_rest_api_th_body()],
				rows: REQUEST_ROWS,
				code: [0, 1, 2]
			},
			after: [m.guide_json_rest_api_s1_p2()]
		},
		{ paragraphs: [], codeExample: CORRECT_REQUEST },
		{
			title: m.guide_json_rest_api_s2_title(),
			paragraphs: [m.guide_json_rest_api_s2_p1()],
			table: {
				headers: [m.guide_json_rest_api_th_response(), 'res.ok', m.guide_json_rest_api_th_result()],
				rows: RESPONSE_CASES.map((r) => [cases[r.id], String(r.ok), r.result]),
				code: [1, 2]
			},
			after: [m.guide_json_rest_api_s2_p2()]
		},
		{ paragraphs: [], codeExample: READ_JSON, after: [m.guide_json_rest_api_s2_p3()] },
		{
			title: m.guide_json_rest_api_s3_title(),
			paragraphs: [m.guide_json_rest_api_s3_p1()],
			table: { headers: [m.guide_json_rest_api_th_object(), m.guide_json_rest_api_th_sent()], rows: PATCH_ROWS, code: [0, 1] },
			after: [m.guide_json_rest_api_s3_p2()]
		},
		{
			title: m.guide_json_rest_api_s4_title(),
			paragraphs: [m.guide_json_rest_api_s4_p1()],
			codeExample: `${BIG_ID.sent}\n${BIG_ID.received}`,
			after: [m.guide_json_rest_api_s4_p2()]
		},
		{
			title: m.guide_json_rest_api_s5_title(),
			paragraphs: [m.guide_json_rest_api_s5_p1()],
			codeExample: PROBLEM_JSON,
			after: [m.guide_json_rest_api_s5_p2()]
		}
	]}
	relatedTools={[
		{ href: '/', label: 'JSON Viewer' },
		{ href: '/json-diff', label: 'JSON Diff' },
		{ href: '/json-to-typescript', label: 'JSON → TypeScript' },
		{ href: '/json-schema-validator', label: 'JSON Schema Validator' }
	]}
	faqs={[
		{ question: m.guide_json_rest_api_faq_q1(), answer: m.guide_json_rest_api_faq_a1() },
		{ question: m.guide_json_rest_api_faq_q2(), answer: m.guide_json_rest_api_faq_a2() }
	]}
/>
