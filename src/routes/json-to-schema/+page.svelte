<script lang="ts">
	import ToolPage from '$lib/components/tool/ToolPage.svelte';
	import { getEditorStore } from '$lib/stores/editor';
	import { jsonToSchema } from '$lib/utils/json-to-schema';
	import * as m from '$lib/paraglide/messages.js';

	const editor = getEditorStore('json-to-schema');
</script>

<ToolPage
	mode="dual"
	{editor}
	transform={jsonToSchema}
	metaTitle={m.json_to_schema_title()}
	metaDescription={m.json_to_schema_description()}
	title={m.json_to_schema_h1()}
	actionLabel={m.btn_generate()}
	inputLabel={m.json_input_label()}
	outputLabel={m.schema_output_label()}
	outputLanguage="json"
	intro={m.json_to_schema_intro()}
	body={[m.json_to_schema_body1(), m.json_to_schema_body2()]}
	deep={{
		title: m.json_to_schema_deep_title(),
		paragraphs: [
			m.json_to_schema_deep_p1(),
			m.json_to_schema_deep_p2(),
			m.json_to_schema_deep_p3()
		]
	}}
	reference={{
		title: m.json_to_schema_ref_title(),
		intro: m.json_to_schema_ref_intro(),
		headers: [m.json_to_schema_ref_h1(), m.json_to_schema_ref_h2(), m.table_note()],
		rows: [
			['42', '"type": "integer"', m.json_to_schema_ref_n1()],
			['10.0', '"type": "integer"', m.json_to_schema_ref_n2()],
			['[1, 2.5]', '"items": {"type": "number"}', m.json_to_schema_ref_n3()],
			[
				'[1, "a"]',
				'"anyOf": [{"type": "integer"}, {"type": "string"}]',
				m.json_to_schema_ref_n4()
			],
			['["a", null]', '"type": ["string", "null"]', m.json_to_schema_ref_n5()],
			['[]', '{"type": "array"}', m.json_to_schema_ref_n6()],
			['{}', '{"type": "object"}', m.json_to_schema_ref_n7()],
			['[{"a":1},{"a":1,"b":2}]', '"required": ["a"]', m.json_to_schema_ref_n8()]
		]
	}}
	examples={{
		title: m.json_to_schema_ex_title(),
		intro: m.json_to_schema_ex_intro(),
		input: `[
  { "id": 1, "name": "Ada", "score": 9.5, "tags": ["admin"], "deletedAt": null },
  { "id": 2, "name": "Alan", "score": 8, "tags": [], "deletedAt": null, "nickname": "al" }
]`,
		output: `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": {
        "type": "integer"
      },
      "name": {
        "type": "string"
      },
      "score": {
        "type": "number"
      },
      "tags": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "deletedAt": {
        "type": "null"
      },
      "nickname": {
        "type": "string"
      }
    },
    "required": [
      "id",
      "name",
      "score",
      "tags",
      "deletedAt"
    ]
  }
}`,
		note: m.json_to_schema_ex_note()
	}}
	pitfalls={{
		title: m.json_to_schema_pit_title(),
		items: [
			{
				title: m.json_to_schema_pit1_t(),
				desc: m.json_to_schema_pit1_d(),
				code: '{"a":1,"b":2}  ->  validating {"a":1}  ->  must have required property \'b\''
			},
			{
				title: m.json_to_schema_pit2_t(),
				desc: m.json_to_schema_pit2_d(),
				code: '{"price":10.0}  ->  validating {"price":10.5}  ->  data/price must be integer'
			},
			{
				title: m.json_to_schema_pit3_t(),
				desc: m.json_to_schema_pit3_d(),
				code:
					'{"meta":null}  ->  {"meta":"x"} rejected\n' +
					'{"tags":[]}    ->  {"tags":[1,"a",{"x":1}]} accepted'
			}
		]
	}}
	faqs={[
		{ question: m.json_to_schema_faq_q1(), answer: m.json_to_schema_faq_a1() },
		{ question: m.json_to_schema_faq_q2(), answer: m.json_to_schema_faq_a2() },
		{ question: m.json_to_schema_faq_q3(), answer: m.json_to_schema_faq_a3() },
		{ question: m.json_to_schema_faq_q4(), answer: m.json_to_schema_faq_a4() },
		{ question: m.json_to_schema_faq_q5(), answer: m.json_to_schema_faq_a5() },
		{ question: m.json_to_schema_faq_q6(), answer: m.json_to_schema_faq_a6() }
	]}
/>
