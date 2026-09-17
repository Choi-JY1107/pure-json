<script lang="ts">
	import ToolPage from '$lib/components/tool/ToolPage.svelte';
	import { getEditorStore } from '$lib/stores/editor';
	import { yamlToJson } from '$lib/utils/yaml-to-json';
	import * as m from '$lib/paraglide/messages.js';

	const editor = getEditorStore('yaml-to-json');
</script>

<ToolPage
	mode="dual"
	{editor}
	transform={yamlToJson}
	metaTitle={m.yaml_to_json_title()}
	metaDescription={m.yaml_to_json_description()}
	title={m.yaml_to_json_h1()}
	actionLabel={m.btn_convert()}
	inputLabel={m.yaml_input_label()}
	outputLabel={m.json_output_label()}
	inputLanguage="yaml"
	outputLanguage="json"
	intro={m.yaml_to_json_intro()}
	body={[m.yaml_to_json_body1(), m.yaml_to_json_body2()]}
	deep={{
		title: m.yaml_to_json_deep_title(),
		paragraphs: [
			m.yaml_to_json_deep_p1(),
			m.yaml_to_json_deep_p2(),
			m.yaml_to_json_deep_p3()
		]
	}}
	reference={{
		title: m.yaml_to_json_ref_title(),
		intro: m.yaml_to_json_ref_intro(),
		headers: [m.yaml_to_json_ref_h1(), m.yaml_to_json_ref_h2(), m.table_note()],
		rows: [
			['enabled: no', '"enabled": "no"', m.yaml_to_json_ref_n1()],
			['released: 2026-01-01', '"released": "2026-01-01"', m.yaml_to_json_ref_n2()],
			['version: 1.0', '"version": 1', m.yaml_to_json_ref_n3()],
			['mask: 0x1F', '"mask": 31', m.yaml_to_json_ref_n4()],
			['mode: 017', '"mode": 17', m.yaml_to_json_ref_n5()],
			['at: 12:30', '"at": "12:30"', m.yaml_to_json_ref_n6()],
			['child: {<<: *base, y: 2}', '"child": {"x": 1, "y": 2}', m.yaml_to_json_ref_n7()],
			['ratio: .inf', m.yaml_to_json_ref_v8(), m.yaml_to_json_ref_n8()]
		]
	}}
	examples={{
		title: m.yaml_to_json_ex_title(),
		intro: m.yaml_to_json_ex_intro(),
		input: `defaults: &d
  replicas: 1
  released: 2026-01-01
service:
  <<: *d
  replicas: 3`,
		output: `{
  "defaults": {
    "replicas": 1,
    "released": "2026-01-01"
  },
  "service": {
    "replicas": 3,
    "released": "2026-01-01"
  }
}`,
		note: m.yaml_to_json_ex_note()
	}}
	pitfalls={{
		title: m.yaml_to_json_pit_title(),
		items: [
			{
				title: m.yaml_to_json_pit1_t(),
				desc: m.yaml_to_json_pit1_d(),
				code: 'base: &b\n  k: v\nc1: *b\nc2: *b\n\n->  base, c1, c2 each carry their own copy of {"k": "v"}'
			},
			{ title: m.yaml_to_json_pit2_t(), desc: m.yaml_to_json_pit2_d() },
			{ title: m.yaml_to_json_pit3_t(), desc: m.yaml_to_json_pit3_d() }
		]
	}}
	faqs={[
		{ question: m.yaml_to_json_faq_q1(), answer: m.yaml_to_json_faq_a1() },
		{ question: m.yaml_to_json_faq_q2(), answer: m.yaml_to_json_faq_a2() },
		{ question: m.yaml_to_json_faq_q3(), answer: m.yaml_to_json_faq_a3() },
		{ question: m.yaml_to_json_faq_q4(), answer: m.yaml_to_json_faq_a4() },
		{ question: m.yaml_to_json_faq_q5(), answer: m.yaml_to_json_faq_a5() },
		{ question: m.yaml_to_json_faq_q6(), answer: m.yaml_to_json_faq_a6() }
	]}
/>
