# PureJSON 기획안

## 1. 프로젝트 개요

- **서비스명:** PureJSON (Privacy-focused JSON Tool)
- **핵심 가치:** "No Server, No Data Leak" — 보안 강조를 통한 사용자 신뢰 및 체류 시간 확보
- **목표:** 구글 검색 유입(SEO) → 애드센스 수익 창출, 운영비 0원 유지

## 2. 주요 기능 (MVP)

| 기능 | 설명 | 상태 |
|---|---|---|
| Smart Editor | Monaco Editor 기반 하이라이팅, 자동 들여쓰기, 괄호 짝 맞추기 | Done |
| Dual View | Raw Text 편집기 + Tree View를 한 화면에 배치 | Done |
| Formatter | 인덴트 옵션(2칸/4칸/탭) 선택 포맷팅 | Done |
| Minify | 공백 제거로 파일 용량 축소 + 절감률 표시 | Done |
| JSON → TypeScript | TypeScript 인터페이스 자동 생성 | Done |
| JSON → YAML | YAML 형식 변환 | Done |
| JSON → CSV | JSON 배열을 CSV 형식으로 변환 | Done |
| CSV → JSON | CSV 데이터를 JSON 배열로 변환 | Done |
| YAML → JSON | YAML을 JSON으로 변환. 멀티 도큐먼트, 머지 키, YAML 1.2 타입 해석 | Done |
| XML → JSON | XML을 JSON으로 변환. 속성, CDATA, 네임스페이스, 반복 요소 | Done |
| JWT 디코더 | JWT를 헤더/페이로드/서명으로 디코딩. 날짜 클레임 ISO 8601 변환 | Done |
| JSON Schema 생성 | 샘플 문서에서 draft 2020-12 스키마 추론. required 교집합, 배열 요소 병합 | Done |
| JSON Schema 검증 | 스키마와 데이터를 받아 실패 위치를 JSON Pointer로 보고. draft-07과 2020-12 | Done |
| JSON → XML | JSON을 XML 문서로 변환 | Done |
| JSON Key Sorter | 키를 알파벳순(asc/desc)으로 재귀 정렬 | Done |
| JSON Diff | 두 JSON 문서의 차이점 비교 | Done |
| Offline Support | PWA 적용, 인터넷 없이 사용 가능 | Done |
| Dark/Light 모드 | 테마 전환 지원 | Done |
| 반응형 레이아웃 | 모바일 대응 (drawer 기반 사이드바) | Done |

### 기획 대비 변경 사항

- **Instant Validator**: 초기 기획에 포함되었으나 개발 중 필요성이 낮다고 판단하여 제거
- **i18n 솔루션**: 기획 시 `sveltekit-i18n` 예정 → 실제 구현은 `Inlang Paraglide JS`로 변경 (컴파일 타임 i18n, 번들 크기 최소화)

## 3. 기술 아키텍처 (Zero-Cost Stack)

| 영역 | 기획 | 실제 적용 |
|---|---|---|
| Frontend | SvelteKit (`adapter-static`) | SvelteKit 2 + Svelte 5 (runes) |
| Styling | Tailwind CSS + DaisyUI | Tailwind CSS 4 + DaisyUI 5 |
| Editor | Monaco Editor | monaco-editor ^0.52 |
| i18n | sveltekit-i18n | Inlang Paraglide JS |
| Deploy | Cloudflare Pages | Cloudflare Workers (`release/production` 푸시 시 자동 배포) |
| PWA | PWA 적용 | @vite-pwa/sveltekit |

## 4. 수익 모델 및 광고 배치

- **수익원:** Google AdSense
- **배치 전략:**
  - 상단 배너: 에디터 바로 위 가로형 (클릭률 높음)
  - 사이드바: 유틸리티 버튼 하단 수직형
  - 전면 광고: '파일 다운로드' 또는 '복사' 버튼 클릭 시 간헐적 노출
- **현재 상태:** 트래픽 확보 후 애드센스 신청 예정

## 5. SEO 전략

- 다국어 경로: `/en/json-viewer`, `/ko/json-viewer`, `/ja/json-viewer`
- 각 언어별 핵심 키워드 메타 태그 삽입 (svelte-meta-tags)
- 동적 sitemap.xml 생성 → 구글 서치 콘솔 등록
- 각 도구 페이지별 SEO 최적화된 h1, intro, FAQ 콘텐츠

## 6. 실행 로드맵

### Phase 1: 빌드 — Done

- [x] SvelteKit 정적 사이트 구조
- [x] Monaco Editor 연동 및 JSON 처리 로직
- [x] Dark/Light 모드 및 반응형 레이아웃
- [x] 10개 도구 (Viewer, Formatter, Minifier, JSON→TS, JSON→YAML, JSON→CSV, CSV→JSON, JSON→XML, Sorter, Diff)
- [x] PWA 오프라인 지원

### Phase 2: SEO 최적화 — Done

- [x] 다국어 경로 설정 (en, ko, ja) → 이후 lang prefix 제거 (ADR-005)
- [x] 각 언어별 메타 태그 및 키워드 삽입
- [x] sitemap.xml 자동 생성 (동적 서버 라우트, 13개 URL)
- [x] 구글 서치 콘솔 등록
- [ ] 전체 페이지 인덱싱 확인

### Phase 2.5: 교육 가이드 콘텐츠 — Done

- [x] GuidePage 공통 컴포넌트 생성
- [x] 가이드 인덱스 페이지 (`/guides`)
- [x] 6개 교육 가이드 (what-is-json, json-vs-yaml-xml, json-syntax-errors, json-rest-api, json-schema, large-json-files)
- [x] 사이드바에 Guides 그룹 추가
- [x] sitemap에 가이드 URL 추가
- [x] 3개 언어 번역 완료 (en, ko, ja)
- 각 가이드 800-1500 words, 도구 페이지 내부 링크 포함

### Phase 2.6: 전면 비주얼 리브랜딩 — Done

- [x] pure.json 아이덴티티 디자인 시스템 (`app.css` 팔레트/폰트/구문 토큰 전면 교체)
- [x] 레이아웃 크롬 리브랜딩 (브레이스 로고, 가독성 개선, 프라이버시 트러스트 배지 승격)
- [x] ToolPage 리스타일로 10개 도구 페이지 일괄 반영
- [x] 홈 히어로(자기 설명 JSON 시그니처) + 10개 도구 그리드(내부 링크) 추가
- [x] 모바일 에디터 높이 축소, 접근성 기본값(focus-visible, reduced-motion)
- [x] 3개 언어 히어로/그리드 카피 추가
- 상세: [ADR-007](decisions/007-visual-rebrand.md)

### Phase 3: AdSense 승인 대응 — In Progress

- [x] Privacy Policy, Terms of Service, About 페이지 추가
- [x] 5개 신규 도구 추가 (CSV, XML, Sorter, Diff)
- [x] 10개 도구 페이지 콘텐츠 보강 (howto, features, usecases, FAQ 5개)
- [x] 10개 도구 페이지 본문 확충 (도구당 교육 문단 2개 추가 → 페이지당 ~300단어 이상, 3개 언어)
- [x] 가이드 코드 예시 리터럴 중괄호 이스케이프 (Paraglide undefined 렌더 버그 수정, svelte-check 에러 8→2)
- [x] 사이드바 From JSON / To JSON 그룹 분리
- [x] BASE_URL purejson.org 반영
- [x] robots.txt, sitemap.xml 도메인 수정
- [x] 도구 페이지 편집 콘텐츠 확충 (thin content 해소, ADR-007)
- [x] Contact 페이지 신설 (contact@purejson.org, 3개 언어, sitemap/footer 반영)
- [x] About E-E-A-T 보강 (운영 주체/전문성 섹션 추가)
- [x] 가이드 6개 확충 (각 섹션+FAQ 추가로 800단어 수준, 3개 언어)
- [ ] **배포 필수**: main → release/production 병합 (Cloudflare 배포 트리거는 release/production)
- [ ] Search Console 인덱싱 완료 대기
- [x] 추적과 쿠키가 없다는 문구를 실제 사용 서비스(AdSense, Cloudflare Web Analytics)에 맞게 수정 (2026-12-29)
- [ ] AdSense 재신청
- 상세: [ADR-006](decisions/006-adsense-rejection-analysis.md)

> AdSense 자격 재평가(2026-07-16): 리서치 결과 도구형 사이트는 "도구 UI + 이를 뒷받침하는 편집 콘텐츠"가 핵심. thin content(핵심 거절 사유), Contact 부재, E-E-A-T 약함을 이번에 보강. 남은 리스크는 배포 미반영과 신규 사이트 트래픽. 배포 후 색인 완료를 기다려 재신청 권장.

### Phase 3.5: "가치 없는 콘텐츠" 거절 대응 — Done (2026-07-30)

Phase 3의 템플릿 일괄 적용이 오히려 "가치 없는 콘텐츠" 거절을 불러왔다.
실측 결과 도구 10개 중 9개가 완전히 동일한 29키 구조였고, 페이지당 337~441단어였다.

- [x] ToolPage에 도구별 고유 섹션 4종 추가 (`deep`, `reference` 표, `examples` 코드쌍, `pitfalls`)
- [x] 도구 10개 심층 콘텐츠 작성 (각 984~1,179단어, 3개 언어) — 페이지 간 텍스트 유사도 평균 2.9%
- [x] 모든 레퍼런스 표와 예시를 실행 검증 후 작성
- [x] 검증 중 발견한 버그 4건 수정 (Tab 들여쓰기, CSV 파서 CRLF/인용 개행, XML 루트 배열, XML 숫자 시작 키)
- [x] `AuthorByline` 컴포넌트 신설 → 도구 10 + 가이드 6 + About에 실명 저자 표기
- [x] 가이드에 `Article` JSON-LD, 도구에 `FAQPage` + `HowTo` JSON-LD
- [x] 실재하지 않던 GitHub 링크 삽입 (Contact/Privacy/Terms/About/사이드바)
- [x] canonical 태그 추가 (기존 전무)
- [x] AdSlot을 `{#key locale.current}` 밖으로 이동 (중복 `adsbygoogle.push` 방지)
- [x] `/contact`를 prerender entries에 명시
- [x] 배포 및 색인 완료 대기 후 재심사 신청 → **2026-08-08 같은 사유로 재거절** (Phase 3.6 참고)
- 상세: [ADR-008](decisions/008-adsense-low-value-content.md)

> 보류: 로케일별 URL과 `hreflang`. ko/ja 번역 283KB가 SEO상 보이지 않는 상태이지만,
> 라우팅 전면 변경이라 재심사 직전에 손대지 않는다. 승인 후 별도 ADR로 다룬다.

### Phase 3.6: 2차 거절 대응 — 템플릿 제거 (2026-08-11)

ADR-008로 단어 수를 3배 늘렸으나 2026-08-08에 **같은 사유로 다시 거절**되었다.
라이브 사이트 확인 결과 콘텐츠는 정상 배포되어 있었으므로 배포 사고가 아니라
판정 자체가 같았다. 진단 결과 ADR-008은 고유 섹션을 위에 얹었을 뿐
ADR-006이 만든 골격을 걷어내지 않았다.

- [x] `howto`/`features`/`usecases` 3섹션 제거 (10페이지, i18n 133키, 1,113단어)
      — `howto`는 8/10 페이지가 "Paste → Click → Copy" 동일 문안
- [x] `HowTo` JSON-LD 제거 (구글이 2023년 리치 결과에서 제외, 없는 섹션을 주장하게 됨)
- [x] FAQ를 `<details>` 아코디언에서 펼친 제목으로 전환
      — 도구 최대 블록 2,631단어가 기본 접힌 상태였음
- [x] 페이지 내부 FAQ 중복 3건 제거 (minifier q4, csv-to-json q1, sorter q2)
- [x] `/guides` 인덱스를 실질 허브로 재작성 (184 → 483단어, 난이도/다루는 내용/진입 경로)
- [x] `AuthorByline` 소스 링크 복구 (`de3fe39`에서 실수로 함께 제거됨)
- [ ] **가이드 확충** — 다음 우선순위. 실제 편집 콘텐츠가 4,538단어(27%)뿐이다.
      기존 6편을 1,500~2,500단어로 확장 + 신규 3~4편 → 12,000단어 이상 목표
- [ ] Search Console sitemap 재제출 및 색인 생성 요청
- [ ] 재심사 신청 (**2026-08-15부터 가능**, 요청 횟수 소진 상태)
- 상세: [ADR-009](decisions/009-adsense-template-removal.md)

> 애드센스 화면 판독 주의: `정책 센터`가 "위반 없음"이어도 거절 상태일 수 있다.
> 정책 센터는 게재 중인 사이트만 다루므로, 판정 근거는 `사이트` → 사이트 상세 쪽이다.

### Phase 3.7: 도구 범위 확장 — In Progress (2026-09-17)

JSON 단일 포맷만 다루는 범위가 좁다는 판단. 변환기가 한 방향으로만 뚫려 있던
구멍부터 메우고, "온라인 도구에 붙여넣으면 안 되는 데이터"를 다루는 도구로
넓힌다. 얇은 도구 페이지를 대량으로 추가하면 ADR-009와 같은 판정을 부르므로
배치당 3~4개씩, 각각 구현 실행으로 검증한 콘텐츠를 붙인다.

- [x] **YAML → JSON** — 역방향 구멍. `js-yaml` DEFAULT_SCHEMA에서 `timestamp`와
      `binary` 태그만 비활성화. 기본 스키마는 `2026-01-01`을 `Date`로 해석해
      `"2026-01-01T00:00:00.000Z"`로 값을 변조한다. 멀티 도큐먼트는 JSON 배열로,
      `.inf`/`.nan`은 null로 쓰지 않고 오류로 반환
- [x] `ToolPage`에 `inputLanguage` prop 추가 (입력 에디터가 항상 JSON 검사를 걸던 문제)
- [x] **XML → JSON** — `DOMParser` 채택. 스펙 준수 파서를 번들 비용 0으로 쓸 수 있고
      CDATA/엔티티/네임스페이스를 직접 구현하는 위험을 피한다. Node에서 검증할 수 없는
      문제는 매핑 로직을 파싱에서 분리(`XmlNode` 인터페이스)하고 DOMParser 의존 동작은
      브라우저에서 실행해 확인하는 방식으로 해결했다
      - 모든 값을 문자열로 유지 (CSV → JSON과 동일 원칙, `07030`이 7030이 되지 않게)
      - 속성은 `@` 접두어, 인접 텍스트는 `#text`, 이름이 같은 형제는 배열
      - 항목 하나짜리 목록이 스칼라로 내려앉는 것은 XML 자체의 모호함이라 문서에 명시
- [x] XML Monarch 토크나이저 번들 누락 수정 (`json-to-xml`이 `outputLanguage="xml"`을
      쓰는데도 구문 강조가 동작하지 않고 있었다)
- [x] **JWT 디코더** — 브랜드 적합도 최상. JWT는 살아있는 자격증명이므로
      "서버 없음"이 마케팅 문구가 아니라 기능이 되는 유일한 도구
      - **서명 검증은 넣지 않는다.** 검증에는 토큰이 제공할 수 없는 키가 필요하다.
        HS256은 공유 비밀, RS256/ES256은 발급자의 공개 키(보통 JWKS 조회)가 있어야 한다.
        브라우저 도구가 HMAC 비밀을 붙여넣으라고 요구하는 것은 토큰보다 위험한 것을
        요구하는 일이고, 헤더의 `alg`만 보고 판정을 내리는 것은 `alg: none` 및
        RS256 → HS256 혼동 취약점을 재현하는 일이다. 헤더는 데이터로만 표시한다
      - **만료 여부를 표시하지 않는다.** 같은 입력이 실행 시점마다 다른 출력을 내면
        diff도 버그 리포트 인용도 불가능해진다. `iat`/`nbf`/`exp`를 ISO 8601로
        다시 적은 `timestamps` 블록만 제공하고 판정은 하지 않는다
      - 페이로드는 토큰이 적어 보낸 바이트 그대로 유지. `timestamps`를 페이로드 안이
        아니라 옆에 두는 이유이며, 숫자가 아닌 값과 Date 범위를 넘는 값은 건너뛴다
      - `atob`은 바이트를 latin1로 읽으므로 `TextDecoder('utf-8', { fatal: true })`로
        다시 읽는다. 이 단계가 없으면 `café`가 `cafÃ©`가 된다 (실행으로 확인)
      - `Bearer` 접두어와 모든 공백 제거. 5조각은 JWE로 판별해 복호화 키가 필요하다고 안내
      - 26개 사례를 Node에서 실행해 레퍼런스 표와 예시 값을 확정
- [x] **JSON Schema 생성** — 가이드는 있는데 도구가 없어 콘텐츠와 끊겨 있던 것을 메웠다.
      `guides/json-schema`의 "기존 JSON에서 스키마를 만들 수 있나요" FAQ가 이제 도구로 연결된다
      - draft 2020-12. `$schema`로 방언을 선언한다. validator가 그것으로 동작을 고르므로
        생략하면 같은 스키마가 도구마다 다르게 동작한다
      - **`anyOf` vs 타입 목록은 측정으로 결정했다.** ajv는 기본이 strict 모드이고
        `"type": ["integer","string"]`을 `allowUnionTypes` 없이는 거부한다. 단
        `"type": ["string","null"]`처럼 타입 하나와 null의 짝은 허용한다. 둘 다
        2020-12에서 유효하므로, 추가 설정 없이 컴파일되는 쪽을 고른다
      - `required`는 배열 요소들의 **교집합**. 어느 한 요소에 없는 키는 선택적이라는 증명이다.
        객체 하나만 주면 모든 키가 required가 되는데 이것이 첫 번째 함정
      - `integer` + `number` → `number`로 좁힌다. 모든 정수는 수이므로 목록에 둘을
        함께 두면 대안처럼 읽히고 ajv strict도 거부한다
      - 검증 방법: 문서 21개에 대해 생성한 스키마를 **ajv 2020 strict로 컴파일하고
        원본 문서를 자기 스키마로 검증**해 21/21 통과를 확인했다. 함정 3건은
        반대 방향으로도 검증했다(`10.0` 스키마가 `10.5`를 거부, `null` 스키마가 실제 값을 거부,
        `[]` 스키마가 아무 배열이나 허용). ajv는 devDependency로도 추가하지 않았고
        transitive로 이미 있는 것을 검증 스크립트에서만 썼다
- [x] **JSON Schema 검증** — 생성기의 남은 절반. 생성 → 손질 → 실제 데이터로 검증이
      한 사이트 안에서 닫힌다. 상세 근거는 [ADR-010](decisions/010-ajv-schema-validator.md)
      - **스펙을 직접 구현하지 않고 ajv 8.18.0을 런타임 의존성으로 추가했다.** 변환 도구가
        틀리면 결과를 보고 알아챌 수 있지만 검증기가 틀리면 `valid: true` 한 단어가 돌아오고
        그것이 거짓인지 확인할 방법이 사용자에게 없다. 부분 구현은 지원하지 않는 키워드를
        조용히 무시하는 형태로 실패한다
      - 번들 비용 실측 raw 286KB, gzip 상한 54KB. 검증기 페이지에서만 임포트한다
      - **`strict`를 끈다. 생성기와 반대다.** 생성기는 스키마를 쓰므로 strict를 만족시키는
        비용이 없지만, 검증기는 남이 쓴 스키마를 받는다. strict는 명세 위의 추가 의견이라
        명세가 허용하는 구성을 거절한다. 적법한 스키마를 검증 거부하는 것이 더 나쁜 실패다
      - **결과의 첫 필드는 실제로 적용한 dialect다.** 방언을 잘못 고르는 것이 항상
        시끄러운 실패가 아니기 때문이다. `prefixItems`를 draft-07로 선언하면 모르는 키워드는
        거절이 아니라 무시이므로 `[1]`이 2020-12에서 invalid, draft-07에서 valid가 된다
        (실행으로 확인). 반대로 draft-07 튜플을 2020-12로 선언하면 메타스키마에서 걸려
        `data/items must be object,boolean`이 나온다. 조용한 쪽이 있으므로 적어서 보고한다
      - `$schema`가 없으면 2020-12로 처리하고 그 가정을 결과에 적는다. draft-07의 정식 id는
        http이고 `#`이 붙으므로 정규화해서 보고한다. 2019-09 등은 가장 가까운 규칙으로
        대체하지 않고 이름을 붙여 거절한다
      - 원격 `$ref`는 해석하지 않는다. 네트워크 요청이 필요하고 이 사이트는 하지 않는다.
        문서 내부 `$ref`는 정상 해석되고 실패는 참조한 위치에 보고된다
      - `allErrors`로 전부 보고한다. 대가는 하나의 원인이 여러 번 나타날 수 있는 것이고,
        스키마 자체가 메타스키마에서 걸릴 때 같은 문장이 8번 나오던 것은 중복 제거로 1번으로 줄였다
      - ajv는 `$id` 기준 캐시가 있어 인스턴스를 재사용하면 같은 스키마 두 번째 실행을
        중복으로 거절한다. 호출마다 새 인스턴스를 만든다
      - `ToolPage`의 `diff` 모드에 `diffSampleLeft`/`diffSampleRight`/`diffResultLanguage`를
        추가했다. 샘플 버튼이 json-diff용 쌍을 하드코딩하고 결과 패널이 `plaintext` 고정이었다
      - 검증 방법: 레퍼런스 표 8행, 예시 입출력, 함정 3건의 코드 블록을 전부 Node에서
        유틸을 실행해 출력과 대조했다

### Phase 3.8: 가이드를 실측 콘텐츠로 교체 (In Progress, 2026-12-26)

- [x] 검색 노출 상위 3편 재작성: `large-json-files`, `json-syntax-errors`, `json-schema`
- [x] 예제를 실제 코드로 실행하는 테스트 추가 (`npm test`)
- [x] 나머지 3편: `what-is-json`, `json-vs-yaml-xml`, `json-rest-api` (구현 완료, 배포 전)
- [x] JSON 뷰어 대용량 배열 렌더링 개선: 보이는 행만 그려 4.8MB가 11.6초에서 약 0.1초로 단축 ([ADR-012](decisions/012-virtual-tree.md))
- [x] 뷰어 개선 배포 후 운영 사이트에서 재측정
- [x] 뷰어에 타입 이름 표시와 경로 복사 추가: 설명에는 있었지만 화면에 없던 기능. 경로는 `root`부터 시작하고
      단순한 이름이 아닌 키는 `root["content-type"]`처럼 따옴표로 감싼다 (`tests/tree-path.test.mjs`)
- [x] 가이드 3편과 신규 도구 배포 (2026-12-26)
- [ ] Search Console 사이트맵 재제출
- [ ] 검색 클릭이 늘어난 것을 확인한 뒤 AdSense 재심사 신청
- 상세: [ADR-011](decisions/011-measured-guides.md)

### Phase 4: 수익화 — Pending

- [ ] AdSense 승인 후 광고 배치 최적화 (현재 하단 AdSlot만 활성)
- [ ] 트래픽 증가에 따른 추가 수익 전략

## 7. 핵심 성공 지표 (KPI)

| 지표 | 목표 |
|---|---|
| 구글 검색 노출 | "JSON Viewer" 등 주요 키워드 3페이지 이내 |
| 페이지 체류 시간 | 평균 2분 이상 (에디터 사용 시간 확보) |
| 서버 비용 | 0원 유지 (Cloudflare Workers 무료 티어) |
