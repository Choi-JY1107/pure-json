<script lang="ts">
	import GuidePage from '$lib/components/guide/GuidePage.svelte';
	import {
		JQ_SLICE,
		PARSE_ROWS,
		READ_LINES,
		SAMPLE_RECORD,
		SIZE_ROWS,
		STREAM_ROWS,
		TO_NDJSON,
		TREE_ROWS
	} from '$lib/content/large-files';
	import * as m from '$lib/paraglide/messages.js';

	const count = new Intl.NumberFormat('en-US');
	const forms = $derived([
		m.guide_large_json_files_form_4(),
		m.guide_large_json_files_form_2(),
		m.guide_large_json_files_form_min(),
		m.guide_large_json_files_form_nd(),
		m.guide_large_json_files_form_csv()
	]);
</script>

<GuidePage
	metaTitle={m.guide_large_json_files_title()}
	metaDescription={m.guide_large_json_files_description()}
	title={m.guide_large_json_files_h1()}
	intro={m.guide_large_json_files_intro()}
	modified="2026-12-26"
	sections={[
		{
			title: m.guide_large_json_files_s1_title(),
			paragraphs: [m.guide_large_json_files_s1_p1(), m.guide_large_json_files_s1_p2()],
			codeExample: SAMPLE_RECORD
		},
		{
			title: m.guide_large_json_files_s2_title(),
			paragraphs: [m.guide_large_json_files_s2_p1()],
			table: {
				headers: [m.guide_large_json_files_th_records(), m.guide_large_json_files_th_minified(), m.guide_large_json_files_th_parse(), m.guide_large_json_files_th_format(), m.guide_large_json_files_th_heap()],
				rows: PARSE_ROWS
			},
			after: [m.guide_large_json_files_s2_p2()]
		},
		{
			title: m.guide_large_json_files_s3_title(),
			paragraphs: [m.guide_large_json_files_s3_p1()],
			table: {
				headers: [m.guide_large_json_files_th_records(), m.guide_large_json_files_th_size(), m.guide_large_json_files_th_rows(), m.guide_large_json_files_th_time(), m.guide_large_json_files_th_time_visible()],
				rows: TREE_ROWS.map((r) => [count.format(r.records), r.size, count.format(r.rows), r.allRows, r.visibleRows])
			},
			after: [m.guide_large_json_files_s3_p2(), m.guide_large_json_files_s3_p3()]
		},
		{
			title: m.guide_large_json_files_s4_title(),
			paragraphs: [m.guide_large_json_files_s4_p1()],
			table: {
				headers: [m.guide_large_json_files_th_form(), m.guide_large_json_files_th_raw(), m.guide_large_json_files_th_gzip()],
				rows: SIZE_ROWS.map((row, i) => [forms[i], ...row])
			},
			after: [m.guide_large_json_files_s4_p2()]
		},
		{
			title: m.guide_large_json_files_s5_title(),
			paragraphs: [m.guide_large_json_files_s5_p1()],
			codeExample: READ_LINES,
			table: {
				headers: [m.guide_large_json_files_th_size(), m.guide_large_json_files_th_whole_time(), m.guide_large_json_files_th_whole_mem(), m.guide_large_json_files_th_line_time(), m.guide_large_json_files_th_whole_mem()],
				rows: STREAM_ROWS
			},
			after: [m.guide_large_json_files_s5_p2()]
		},
		{
			title: m.guide_large_json_files_s6_title(),
			paragraphs: [m.guide_large_json_files_s6_p1()],
			codeExample: 'ERR_STRING_TOO_LONG\nCannot create a string longer than 0x1fffffe8 characters',
			after: [m.guide_large_json_files_s6_p2()]
		},
		{
			title: m.guide_large_json_files_s7_title(),
			paragraphs: [m.guide_large_json_files_s7_p1()],
			list: [
				m.guide_large_json_files_s7_li1(),
				m.guide_large_json_files_s7_li2(),
				m.guide_large_json_files_s7_li3(),
				m.guide_large_json_files_s7_li4()
			],
			codeExample: `${JQ_SLICE}\n\n${TO_NDJSON}`
		}
	]}
	relatedTools={[
		{ href: '/', label: 'JSON Viewer' },
		{ href: '/json-formatter', label: 'JSON Formatter' },
		{ href: '/json-minifier', label: 'JSON Minifier' },
		{ href: '/json-to-csv', label: 'JSON → CSV' }
	]}
	faqs={[
		{ question: m.guide_large_json_files_faq_q1(), answer: m.guide_large_json_files_faq_a1() },
		{ question: m.guide_large_json_files_faq_q2(), answer: m.guide_large_json_files_faq_a2() }
	]}
/>
