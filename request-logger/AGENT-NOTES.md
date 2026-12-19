# 에이전트별 주의 사항

[README](./README.md#에이전트)의 에이전트 표를 보충하는 문서입니다.

## Google Vertex AI의 Claude Code

Claude Code가 이미 Vertex AI와 통신하고 있다면(`CLAUDE_CODE_USE_VERTEX=1`이 설정되어
있다면), 제공자 질문에서 **Anthropic** 대신 **Google Vertex AI**를 고르세요. Vertex
모드는 base URL을 덮어쓸 때 다른 변수를 읽습니다. `ANTHROPIC_BASE_URL`이 아니라
`ANTHROPIC_VERTEX_BASE_URL`입니다. `ANTHROPIC_BASE_URL`은 직접 API 경로에 속하는
변수라서 Vertex 모드가 켜지면 아무 말 없이 무시됩니다. `CLAUDE_CODE_USE_VERTEX=1`이
설정된 상태에서 여기서 **Anthropic**을 고르는 것이, Vertex를 쓰는 수강생의 logs
폴더가 아무 오류 없이 비어 있게 되는 가장 흔한 원인입니다.

이 경로는 기본값이자 가장 흔한 설정인 `CLOUD_ML_REGION=global`만 다룹니다. 지역 값(예:
`us-east5`)은 다른 호스트와 통신하며 아직 연결되어 있지 않습니다. 이 경우를 만나면
이슈 트래커로 요청하세요.

## Antigravity CLI

Antigravity CLI(`agy`)는 Gemini CLI와 별개의 Google 제품입니다. 바이너리도 다르고
에이전트 하니스도 다르며, Gemini CLI의 이름만 바꾼 것이 아닙니다. 하지만 API 키
경로는 설정을 Gemini CLI 자신의 디렉터리(`~/.gemini/antigravity-cli/settings.json`)
아래에 저장하고, 공개 Gemini API를 직접 호출하며, Gemini CLI의 API 키 경로가 읽는
것과 똑같은 `GOOGLE_GEMINI_BASE_URL` 변수를 읽습니다. 그래서 기존 `gemini` 렌더러가
이 캡처를 이미 올바르게 읽습니다. 새 wire format은 필요 없었고, 카탈로그 항목 하나만
추가했습니다.

Antigravity CLI가 자체 계정 로그인으로 돌아가지 않고 이 경로를 타려면 두 가지가
모두 참이어야 합니다.

- 마법사가 써 주는 설정 파일에서 `modelProvider`가 `"gemini"`일 것.
- 셸에 `GEMINI_API_KEY`가 export되어 있을 것. 이 도구는 이 값을 설정하지 않습니다.
  Claude Code의 API 키 경로에서 `ANTHROPIC_API_KEY`를 설정하지 않는 것과 같습니다.

이 API 키 경로만 다룹니다. Antigravity CLI의 기본 계정 로그인은 검증하지 않았습니다.
Antigravity CLI는 소스가 공개되어 있지 않고, 관련 제품인 Antigravity IDE에 대한 공개
보고를 보면 계정 로그인 트래픽이 Gemini CLI의 무료 로그인이 쓰는 Code Assist 호스트가
아니라 다른 내부 호스트로 갈 수 있다고 합니다. 기록이 필요하면 이슈 트래커로
요청하세요.

## Junie

Junie는 고정된 호스트 없이 여러 백엔드에서 BYOK로 동작합니다. OMP와 같은 형태입니다.
그래서 custom 대상처럼 base URL과 wire format 질문을 거치고, 고른 쪽에 따라 실제
Anthropic-compatible 또는 OpenAI-compatible 템플릿을 사용합니다. 프록시 항목을
`~/.junie/config.json`(사용자 범위)에 쓰며, 이미 있는 내용과 병합합니다. 프로젝트
범위 파일 `<project-root>/.junie/config.json`이 있으면 그쪽이 우선합니다. Junie 자체
문서를 보세요.

Junie는 이 도구가 그대로 통과시킬 기존 로그인이 없는 유일한 에이전트입니다. Junie의
custom 프록시 방식은 JetBrains AI 인증을 완전히 우회하므로, 출력되는 설정에는 자리
표시용 헤더 줄이 들어 있고 실제 API 키는 직접 붙여 넣어야 합니다.
Anthropic-compatible 경로에는 Anthropic 키를, OpenAI-compatible 경로에는 OpenAI 키를
넣습니다. 실제 키가 든 다른 파일과 똑같이 다루세요. 커밋하지 마세요.

## Cursor와 Amp가 동작할 수 없는 이유

이 수업 전체에서 가장 흥미로운 부분이므로 분명하게 말해 둘 가치가 있습니다.

어떤 벤더는 시스템 프롬프트를 **여러분의 컴퓨터에서** 만들어 모델에 보냅니다. 이것은
네트워크 카드를 지나가므로 읽을 수 있습니다.

어떤 벤더는 시스템 프롬프트를 **자기 서버에서** 만듭니다. 여러분의 컴퓨터는 메시지와
그 밖의 아주 적은 정보만 보냅니다. 프롬프트와 도구 목록은 요청이 서버에 도착한 뒤에
덧붙여집니다.

Cursor와 Amp는 두 번째 종류입니다. 배포된 Cursor 번들 전체를 뒤져도 시스템 프롬프트
텍스트나 도구 스키마는 전혀 없습니다. 여러분의 컴퓨터가 보내지 않는 것은 어떤 프록시도
읽을 수 없습니다. 이것은 이 도구의 한계가 아니라 제품의 특성입니다.

Cursor나 Amp를 쓴다면 수업을 따라가기 위해 다른 에이전트 하나를 설치하세요.
