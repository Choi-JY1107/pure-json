<script lang="ts">
	import ToolPage from '$lib/components/tool/ToolPage.svelte';
	import { getEditorStore } from '$lib/stores/editor';
	import { xmlToJson } from '$lib/utils/xml-to-json';
	import * as m from '$lib/paraglide/messages.js';

	const editor = getEditorStore('xml-to-json');
</script>

<ToolPage
	mode="dual"
	{editor}
	transform={xmlToJson}
	metaTitle={m.xml_to_json_title()}
	metaDescription={m.xml_to_json_description()}
	title={m.xml_to_json_h1()}
	actionLabel={m.btn_convert()}
	inputLabel={m.xml_input_label()}
	outputLabel={m.json_output_label()}
	inputLanguage="xml"
	outputLanguage="json"
	intro={m.xml_to_json_intro()}
	body={[m.xml_to_json_body1(), m.xml_to_json_body2()]}
	deep={{
		title: m.xml_to_json_deep_title(),
		paragraphs: [m.xml_to_json_deep_p1(), m.xml_to_json_deep_p2(), m.xml_to_json_deep_p3()]
	}}
	reference={{
		title: m.xml_to_json_ref_title(),
		intro: m.xml_to_json_ref_intro(),
		headers: [m.xml_to_json_ref_h1(), m.xml_to_json_ref_h2(), m.table_note()],
		rows: [
			['<a>1</a>', '"a": "1"', m.xml_to_json_ref_n1()],
			['<zip>07030</zip>', '"zip": "07030"', m.xml_to_json_ref_n2()],
			['<a>1</a><a>2</a>', '"a": ["1", "2"]', m.xml_to_json_ref_n3()],
			[
				'<item id="7">x</item>',
				'"item": {"@id": "7", "#text": "x"}',
				m.xml_to_json_ref_n4()
			],
			['<a />', '"a": null', m.xml_to_json_ref_n5()],
			['<a><![CDATA[<raw>]]></a>', '"a": "<raw>"', m.xml_to_json_ref_n6()],
			['<ns:a>1</ns:a>', '"ns:a": "1"', m.xml_to_json_ref_n7()],
			['<r>before<a>1</a>after</r>', '"#text": "beforeafter"', m.xml_to_json_ref_n8()]
		]
	}}
	examples={{
		title: m.xml_to_json_ex_title(),
		intro: m.xml_to_json_ex_intro(),
		input: `<?xml version="1.0"?>
<order id="A-1">
  <item sku="X1">Desk</item>
  <item sku="X2">Chair</item>
  <note />
</order>`,
		output: `{
  "order": {
    "@id": "A-1",
    "item": [
      {
        "@sku": "X1",
        "#text": "Desk"
      },
      {
        "@sku": "X2",
        "#text": "Chair"
      }
    ],
    "note": null
  }
}`,
		note: m.xml_to_json_ex_note()
	}}
	pitfalls={{
		title: m.xml_to_json_pit_title(),
		items: [
			{
				title: m.xml_to_json_pit1_t(),
				desc: m.xml_to_json_pit1_d(),
				code: '<r><a>1</a><a>2</a></r>   ->  "a": ["1", "2"]\n<r><a>1</a></r>            ->  "a": "1"'
			},
			{
				title: m.xml_to_json_pit2_t(),
				desc: m.xml_to_json_pit2_d(),
				code: '{"a": 1}  ->  JSON to XML  ->  XML to JSON  ->  {"root": {"a": "1"}}'
			},
			{ title: m.xml_to_json_pit3_t(), desc: m.xml_to_json_pit3_d() }
		]
	}}
	faqs={[
		{ question: m.xml_to_json_faq_q1(), answer: m.xml_to_json_faq_a1() },
		{ question: m.xml_to_json_faq_q2(), answer: m.xml_to_json_faq_a2() },
		{ question: m.xml_to_json_faq_q3(), answer: m.xml_to_json_faq_a3() },
		{ question: m.xml_to_json_faq_q4(), answer: m.xml_to_json_faq_a4() },
		{ question: m.xml_to_json_faq_q5(), answer: m.xml_to_json_faq_a5() },
		{ question: m.xml_to_json_faq_q6(), answer: m.xml_to_json_faq_a6() }
	]}
/>
