<script lang="ts">
	import GuidePage from '$lib/components/guide/GuidePage.svelte';
	import {
		CONFIG_JSON,
		CONFIG_XML,
		CONFIG_YAML,
		FORMAT_SIZE_ROWS,
		JSON_AS_YAML_ROWS,
		PARSE_TIME_ROWS,
		XML_ROUND_TRIP,
		YAML_VALUE_ROWS
	} from '$lib/content/formats';
	import * as m from '$lib/paraglide/messages.js';

	const forms = $derived([
		m.guide_json_vs_yaml_xml_form_json_min(),
		m.guide_json_vs_yaml_xml_form_json(),
		m.guide_json_vs_yaml_xml_form_yaml(),
		m.guide_json_vs_yaml_xml_form_xml_min(),
		m.guide_json_vs_yaml_xml_form_xml()
	]);
</script>

<GuidePage
	metaTitle={m.guide_json_vs_yaml_xml_title()}
	metaDescription={m.guide_json_vs_yaml_xml_description()}
	title={m.guide_json_vs_yaml_xml_h1()}
	intro={m.guide_json_vs_yaml_xml_intro()}
	modified="2026-12-26"
	sections={[
		{ title: m.guide_json_vs_yaml_xml_s1_title(), paragraphs: [m.guide_json_vs_yaml_xml_s1_p1()], codeExample: CONFIG_JSON },
		{ paragraphs: [], codeExample: CONFIG_YAML },
		{ paragraphs: [], codeExample: CONFIG_XML, after: [m.guide_json_vs_yaml_xml_s1_p2()] },
		{
			title: m.guide_json_vs_yaml_xml_s2_title(),
			paragraphs: [m.guide_json_vs_yaml_xml_s2_p1()],
			table: {
				headers: [m.guide_json_vs_yaml_xml_th_format(), m.guide_json_vs_yaml_xml_th_raw(), m.guide_json_vs_yaml_xml_th_gzip()],
				rows: FORMAT_SIZE_ROWS.map((row, i) => [forms[i], ...row])
			},
			after: [m.guide_json_vs_yaml_xml_s2_p2()]
		},
		{
			title: m.guide_json_vs_yaml_xml_s3_title(),
			paragraphs: [m.guide_json_vs_yaml_xml_s3_p1()],
			table: {
				headers: [m.guide_json_vs_yaml_xml_th_written(), 'js-yaml', 'PyYAML', 'Ruby'],
				rows: YAML_VALUE_ROWS,
				code: [0, 1, 2, 3]
			},
			after: [m.guide_json_vs_yaml_xml_s3_p2()]
		},
		{
			title: m.guide_json_vs_yaml_xml_s4_title(),
			paragraphs: [m.guide_json_vs_yaml_xml_s4_p1()],
			table: {
				headers: [m.guide_json_vs_yaml_xml_th_json(), 'js-yaml', 'PyYAML', 'Ruby'],
				rows: JSON_AS_YAML_ROWS.map((r) => [r.shown, r.jsYaml, r.python, r.ruby]),
				code: [0, 1, 2, 3]
			},
			after: [m.guide_json_vs_yaml_xml_s4_p2()]
		},
		{
			title: m.guide_json_vs_yaml_xml_s5_title(),
			paragraphs: [m.guide_json_vs_yaml_xml_s5_p1()],
			codeExample: `${XML_ROUND_TRIP.before}\n\n${XML_ROUND_TRIP.xml}\n\n${XML_ROUND_TRIP.after}`,
			after: [m.guide_json_vs_yaml_xml_s5_p2()]
		},
		{
			title: m.guide_json_vs_yaml_xml_s6_title(),
			paragraphs: [m.guide_json_vs_yaml_xml_s6_p1()],
			table: { headers: [m.guide_json_vs_yaml_xml_th_parser(), m.guide_json_vs_yaml_xml_th_format(), m.guide_json_vs_yaml_xml_th_time()], rows: PARSE_TIME_ROWS },
			after: [m.guide_json_vs_yaml_xml_s6_p2()]
		},
		{ title: m.guide_json_vs_yaml_xml_s7_title(), paragraphs: [], list: [m.guide_json_vs_yaml_xml_s7_li1(), m.guide_json_vs_yaml_xml_s7_li2(), m.guide_json_vs_yaml_xml_s7_li3()] }
	]}
	relatedTools={[
		{ href: '/json-to-yaml', label: 'JSON → YAML' },
		{ href: '/yaml-to-json', label: 'YAML → JSON' },
		{ href: '/json-to-xml', label: 'JSON → XML' },
		{ href: '/xml-to-json', label: 'XML → JSON' }
	]}
	faqs={[
		{ question: m.guide_json_vs_yaml_xml_faq_q1(), answer: m.guide_json_vs_yaml_xml_faq_a1() },
		{ question: m.guide_json_vs_yaml_xml_faq_q2(), answer: m.guide_json_vs_yaml_xml_faq_a2() }
	]}
/>
