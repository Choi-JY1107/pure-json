<script lang="ts">
	import ToolPage from '$lib/components/tool/ToolPage.svelte';
	import { getEditorStore } from '$lib/stores/editor';
	import { jwtDecode } from '$lib/utils/jwt-decode';
	import * as m from '$lib/paraglide/messages.js';

	const editor = getEditorStore('jwt-decoder');
</script>

<ToolPage
	mode="dual"
	{editor}
	transform={jwtDecode}
	metaTitle={m.jwt_decoder_title()}
	metaDescription={m.jwt_decoder_description()}
	title={m.jwt_decoder_h1()}
	actionLabel={m.btn_decode()}
	inputLabel={m.jwt_input_label()}
	outputLabel={m.json_output_label()}
	inputLanguage="plaintext"
	outputLanguage="json"
	intro={m.jwt_decoder_intro()}
	body={[m.jwt_decoder_body1(), m.jwt_decoder_body2()]}
	deep={{
		title: m.jwt_decoder_deep_title(),
		paragraphs: [m.jwt_decoder_deep_p1(), m.jwt_decoder_deep_p2(), m.jwt_decoder_deep_p3()]
	}}
	reference={{
		title: m.jwt_decoder_ref_title(),
		intro: m.jwt_decoder_ref_intro(),
		headers: [m.jwt_decoder_ref_h1(), m.jwt_decoder_ref_h2(), m.table_note()],
		rows: [
			['"exp": 1789693200', '"exp": "2026-09-18T01:00:00.000Z"', m.jwt_decoder_ref_n1()],
			['"exp": "1789693200"', m.jwt_decoder_ref_v_absent(), m.jwt_decoder_ref_n2()],
			['"exp": 99999999999999', m.jwt_decoder_ref_v_absent(), m.jwt_decoder_ref_n3()],
			[
				'{"exp":1700000000,"exp":1900000000}',
				'"exp": 1900000000',
				m.jwt_decoder_ref_n4()
			],
			['Bearer eyJhbGci...', m.jwt_decoder_ref_v_decoded(), m.jwt_decoder_ref_n5()],
			['{"sub":"café"}', '"sub": "café"', m.jwt_decoder_ref_n6()],
			['header.payload.', '"signature": ""', m.jwt_decoder_ref_n7()],
			['a.b.c.d.e', m.jwt_decoder_ref_v_error(), m.jwt_decoder_ref_n8()]
		]
	}}
	examples={{
		title: m.jwt_decoder_ex_title(),
		intro: m.jwt_decoder_ex_intro(),
		input: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjIwMjYtMDkifQ.eyJzdWIiOiJ1c2VyXzgyMTMiLCJzY29wZSI6WyJyZWFkIiwid3JpdGUiXSwiaWF0IjoxNzg5Njg5NjAwLCJleHAiOjE3ODk2OTMyMDB9.dBjftJeZ4CVPmB92K27uhbUJU1p1r_wW1gFWFOEjXk`,
		output: `{
  "header": {
    "alg": "HS256",
    "typ": "JWT",
    "kid": "2026-09"
  },
  "payload": {
    "sub": "user_8213",
    "scope": [
      "read",
      "write"
    ],
    "iat": 1789689600,
    "exp": 1789693200
  },
  "signature": "dBjftJeZ4CVPmB92K27uhbUJU1p1r_wW1gFWFOEjXk",
  "timestamps": {
    "iat": "2026-09-18T00:00:00.000Z",
    "exp": "2026-09-18T01:00:00.000Z"
  }
}`,
		note: m.jwt_decoder_ex_note()
	}}
	pitfalls={{
		title: m.jwt_decoder_pit_title(),
		items: [
			{
				title: m.jwt_decoder_pit1_t(),
				desc: m.jwt_decoder_pit1_d(),
				code: 'eyJzdWIiOiJhZG1pbiJ9   ->  {"sub": "admin"}'
			},
			{
				title: m.jwt_decoder_pit2_t(),
				desc: m.jwt_decoder_pit2_d(),
				code: '{"exp":1700000000,"exp":1900000000}  ->  "exp": 1900000000'
			},
			{ title: m.jwt_decoder_pit3_t(), desc: m.jwt_decoder_pit3_d() }
		]
	}}
	faqs={[
		{ question: m.jwt_decoder_faq_q1(), answer: m.jwt_decoder_faq_a1() },
		{ question: m.jwt_decoder_faq_q2(), answer: m.jwt_decoder_faq_a2() },
		{ question: m.jwt_decoder_faq_q3(), answer: m.jwt_decoder_faq_a3() },
		{ question: m.jwt_decoder_faq_q4(), answer: m.jwt_decoder_faq_a4() },
		{ question: m.jwt_decoder_faq_q5(), answer: m.jwt_decoder_faq_a5() },
		{ question: m.jwt_decoder_faq_q6(), answer: m.jwt_decoder_faq_a6() }
	]}
/>
