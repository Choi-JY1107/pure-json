<script lang="ts">
	import GuidePage from '$lib/components/guide/GuidePage.svelte';
	import {
		CHROME_MESSAGES,
		LENIENT_INPUTS,
		LOCATE_COMMAND,
		PARSER_COMPARISON,
		PATH_EXAMPLE
	} from '$lib/content/syntax-errors';
	import * as m from '$lib/paraglide/messages.js';

	const fixes = $derived([
		m.guide_json_syntax_errors_fix1(),
		m.guide_json_syntax_errors_fix2(),
		m.guide_json_syntax_errors_fix3(),
		m.guide_json_syntax_errors_fix4(),
		m.guide_json_syntax_errors_fix5(),
		m.guide_json_syntax_errors_fix6(),
		m.guide_json_syntax_errors_fix7(),
		m.guide_json_syntax_errors_fix8(),
		m.guide_json_syntax_errors_fix9(),
		m.guide_json_syntax_errors_fix10(),
		m.guide_json_syntax_errors_fix11()
	]);
</script>

<GuidePage
	metaTitle={m.guide_json_syntax_errors_title()}
	metaDescription={m.guide_json_syntax_errors_description()}
	title={m.guide_json_syntax_errors_h1()}
	intro={m.guide_json_syntax_errors_intro()}
	modified="2026-12-26"
	sections={[
		{
			title: m.guide_json_syntax_errors_s1_title(),
			paragraphs: [m.guide_json_syntax_errors_s1_p1()],
			table: {
				headers: [m.guide_json_syntax_errors_th_message(), m.guide_json_syntax_errors_th_input(), m.guide_json_syntax_errors_th_fix()],
				rows: CHROME_MESSAGES.map((r, i) => [r.message, r.shown ?? r.raw, fixes[i]]),
				code: [0, 1]
			}
		},
		{
			title: m.guide_json_syntax_errors_s2_title(),
			paragraphs: [m.guide_json_syntax_errors_s2_p1(), m.guide_json_syntax_errors_s2_p2()],
			codeExample: LOCATE_COMMAND
		},
		{
			title: m.guide_json_syntax_errors_s3_title(),
			paragraphs: [m.guide_json_syntax_errors_s3_p1()],
			table: {
				headers: [m.guide_json_syntax_errors_th_input(), 'Chrome', 'Safari', 'Python', 'jq'],
				rows: PARSER_COMPARISON.map((r) => [r.input, r.chrome, r.safari, r.python, r.jq]),
				code: [0]
			}
		},
		{
			title: m.guide_json_syntax_errors_s4_title(),
			paragraphs: [m.guide_json_syntax_errors_s4_p1()],
			table: {
				headers: [m.guide_json_syntax_errors_th_input(), 'Python', 'jq'],
				rows: LENIENT_INPUTS.map((r) => [
					r.shown ?? r.raw,
					r.python ?? m.guide_json_syntax_errors_rejected(),
					r.jq ?? m.guide_json_syntax_errors_rejected()
				]),
				code: [0]
			},
			after: [m.guide_json_syntax_errors_s4_p2()]
		},
		{
			title: m.guide_json_syntax_errors_s5_title(),
			paragraphs: [m.guide_json_syntax_errors_s5_p1()],
			codeExample: PATH_EXAMPLE,
			after: [m.guide_json_syntax_errors_s5_p2()]
		},
		{
			title: m.guide_json_syntax_errors_s6_title(),
			paragraphs: [m.guide_json_syntax_errors_s6_p1()],
			list: [m.guide_json_syntax_errors_s6_li1(), m.guide_json_syntax_errors_s6_li2(), m.guide_json_syntax_errors_s6_li3()]
		},
		{
			title: m.guide_json_syntax_errors_s7_title(),
			paragraphs: [m.guide_json_syntax_errors_s7_p1(), m.guide_json_syntax_errors_s7_p2()]
		}
	]}
	relatedTools={[
		{ href: '/json-formatter', label: 'JSON Formatter' },
		{ href: '/', label: 'JSON Viewer' }
	]}
	faqs={[
		{ question: m.guide_json_syntax_errors_faq_q1(), answer: m.guide_json_syntax_errors_faq_a1() },
		{ question: m.guide_json_syntax_errors_faq_q2(), answer: m.guide_json_syntax_errors_faq_a2() }
	]}
/>
