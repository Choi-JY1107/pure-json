<script lang="ts">
	import ToolPage from '$lib/components/tool/ToolPage.svelte';
	import { validateAgainstSchema } from '$lib/utils/schema-validate';
	import * as m from '$lib/paraglide/messages.js';

	const SAMPLE_SCHEMA = `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "price": { "type": "integer" },
    "tags": { "type": "array", "items": { "type": "string" } }
  },
  "required": ["name", "price"]
}`;

	const SAMPLE_DATA = `{
  "price": 10.5,
  "tags": ["new", 7]
}`;
</script>

<ToolPage
	mode="diff"
	diffTransform={validateAgainstSchema}
	metaTitle={m.schema_validator_title()}
	metaDescription={m.schema_validator_description()}
	title={m.schema_validator_h1()}
	actionLabel={m.btn_validate()}
	diffLeftLabel={m.schema_input_label()}
	diffRightLabel={m.data_input_label()}
	diffResultLabel={m.validation_result_label()}
	diffResultLanguage="json"
	diffSampleLeft={SAMPLE_SCHEMA}
	diffSampleRight={SAMPLE_DATA}
	intro={m.schema_validator_intro()}
	body={[m.schema_validator_body1(), m.schema_validator_body2()]}
	deep={{
		title: m.schema_validator_deep_title(),
		paragraphs: [
			m.schema_validator_deep_p1(),
			m.schema_validator_deep_p2(),
			m.schema_validator_deep_p3()
		]
	}}
	reference={{
		title: m.schema_validator_ref_title(),
		intro: m.schema_validator_ref_intro(),
		headers: [m.schema_validator_ref_h1(), m.schema_validator_ref_h2(), m.table_note()],
		rows: [
			[
				'{"price": {"type": "integer"}} + 10.5',
				'"path": "/price", "keyword": "type"',
				m.schema_validator_ref_n1()
			],
			[
				'"required": ["name"] + {}',
				'"path": "", "keyword": "required"',
				m.schema_validator_ref_n2()
			],
			[
				'"items": {"type": "string"} + ["new", 7]',
				'"path": "/tags/1"',
				m.schema_validator_ref_n3()
			],
			[
				'{"type": "object"}',
				'"dialect": "https://json-schema.org/draft/2020-12/schema"',
				m.schema_validator_ref_n4()
			],
			[
				'"$schema": "http://json-schema.org/draft-07/schema#"',
				'"dialect": "https://json-schema.org/draft-07/schema"',
				m.schema_validator_ref_n5()
			],
			[
				'{"a": {"$ref": "#/$defs/n"}} + {"a": "x"}',
				'"path": "/a", "keyword": "type"',
				m.schema_validator_ref_n6()
			],
			[
				'"$ref": "https://example.com/s.json"',
				m.schema_validator_ref_v_ref_error(),
				m.schema_validator_ref_n7()
			],
			[
				'"$schema": "https://json-schema.org/draft/2019-09/schema"',
				m.schema_validator_ref_v_dialect_error(),
				m.schema_validator_ref_n8()
			]
		]
	}}
	examples={{
		title: m.schema_validator_ex_title(),
		intro: m.schema_validator_ex_intro(),
		input: `schema:
${SAMPLE_SCHEMA}

data:
${SAMPLE_DATA}`,
		output: `{
  "dialect": "https://json-schema.org/draft/2020-12/schema",
  "valid": false,
  "errors": [
    {
      "path": "",
      "keyword": "required",
      "message": "must have required property 'name'"
    },
    {
      "path": "/price",
      "keyword": "type",
      "message": "must be integer"
    },
    {
      "path": "/tags/1",
      "keyword": "type",
      "message": "must be string"
    }
  ]
}`,
		note: m.schema_validator_ex_note()
	}}
	pitfalls={{
		title: m.schema_validator_pit_title(),
		items: [
			{
				title: m.schema_validator_pit1_t(),
				desc: m.schema_validator_pit1_d(),
				code:
					'"prefixItems": [{"type":"string"}]  ->  [1] invalid under 2020-12\n' +
					'same schema declared draft-07      ->  [1] valid'
			},
			{
				title: m.schema_validator_pit2_t(),
				desc: m.schema_validator_pit2_d(),
				code:
					'"$ref": "https://example.com/s.json"  ->  can\'t resolve reference\n' +
					'"$ref": "#/$defs/n"                   ->  resolves'
			},
			{
				title: m.schema_validator_pit3_t(),
				desc: m.schema_validator_pit3_d(),
				code:
					'{"name": {"type":"string"}}   + {"nmae":"x"}  ->  valid: true\n' +
					'"additionalProperties": false + {"nmae":"x"}  ->  must NOT have additional properties'
			}
		]
	}}
	faqs={[
		{ question: m.schema_validator_faq_q1(), answer: m.schema_validator_faq_a1() },
		{ question: m.schema_validator_faq_q2(), answer: m.schema_validator_faq_a2() },
		{ question: m.schema_validator_faq_q3(), answer: m.schema_validator_faq_a3() },
		{ question: m.schema_validator_faq_q4(), answer: m.schema_validator_faq_a4() },
		{ question: m.schema_validator_faq_q5(), answer: m.schema_validator_faq_a5() },
		{ question: m.schema_validator_faq_q6(), answer: m.schema_validator_faq_a6() }
	]}
/>
