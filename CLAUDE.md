# CLAUDE.md

## 프로젝트 개요
**hello-ai** (저장소·주소 이름은 hello-llm 유지) — LLM을 "챗봇처럼 묻고 답만 받는" 수준으로 쓰는 일반인이 전문가처럼 쓰게 만드는 가이드.

- **독자**: 개발 지식이 없는 일반인. 용어를 모른다고 가정한다.
- **로드맵** (앞 단계가 뒤 단계의 전제):
  1. `00-common` — 모든 LLM에 통하는 공통 원리·사용법
  2. `10-claude` · `11-chatgpt` — 웹 서비스별 심화
  3. `20-claude-code` · `21-codex` · `22-antigravity` · `23-claude-code-cli`(터미널 전용 강좌) — 코딩 에이전트 도구
  4. `30-ai-sdlc` — AI와 함께하는 소프트웨어 개발 전 과정(최종 목표)
- **실습 환경 (예정)**: 실제 서비스와 같은 UI를 재현한 연습 화면 + 화면 요소를 하나씩 짚어 주는
  코치 마크(coach mark, 처음 쓰는 사람에게 버튼·입력창 위에 말풍선으로 안내를 띄우는 온보딩 UI)

## 기술 스택
- 본문: Markdown → **VitePress 1.6.4** 사이트 (각주: `markdown-it-footnote`)
- 배포: GitHub Pages — `main` 푸시마다 `.github/workflows/deploy.yml` 이 자동 배포 → https://amecoder.github.io/hello-llm/
- 사이트 첫 화면은 소개 페이지 `index.md`(사이트 전용), 장별 카드가 있는 전체 목차는 `guide/index.md`(`/guide/`), GitHub 첫 화면은 `README.md` — 셋은 따로 관리한다. 사이트에는 `index.md` 와 `guide/` 만 나가고 `README.md`·`docs/`·`HANDOFF.md`·`CHANGELOG.md`·`CLAUDE.md` 는 `srcExclude` 로 제외
- ⚠️ `rewrites` 는 페이지 주소만 바꾸고 본문 링크는 안 바꾼다 — 사이트 페이지에서 단계 목차로 갈 때는 `.../README.md` 가 아니라 `/guide/00-common/` 처럼 쓴다(2026-10-20 404 원인)
- 실습 UI: VitePress 페이지 안의 Vue 컴포넌트(`.vitepress/theme/components/`, `theme/index.ts` 에서 전역 등록). 실제 LLM API 는 호출하지 않는다(비용 0 원칙) — 브라우저 안에서만 동작하거나 미리 준비한 답변으로 시뮬레이션
  - 첫 컴포넌트: `<PromptBuilder />` (7장) — 조립 규칙은 `theme/prompt-builder.ts` 순수 함수로 분리해 `tests/` 에서 테스트
  - 확인 퀴즈 `<Quiz id="chN-slug" />`(절마다 1문제)와 이해도 확인 시험 `<CertExam />`(`guide/00-common/certificate.md`, 주소는 탈잉 안내문 때문에 유지) — 확인 퀴즈 문제는 `theme/quiz-bank.ts`, 시험 전용 문제(개념·상황 판단, 장마다 각 2개 이상)는 `theme/exam-bank.ts`, 출제·채점·입문/중급/상급 레벨·배지는 `theme/quiz.ts`. 문제는 그 장을 안 읽은 사람도 알아듣게, 가이드의 이름표 용어 대신 쉬운 말로 쓴다. 배지는 공식 자격증이 아니라 학습 배지임을 화면에 밝힌다
- 테스트: Node 내장 테스트 러너(`node --test`, TS 는 Node 24 타입 제거 기능으로 바로 실행). 배포 워크플로가 빌드 전에 `npm test` 를 돌린다

## 프로젝트 구조
```
guide/                 # 독자에게 보여줄 가이드 본문 (번호 = 학습 순서)
  00-common/
  10-claude/  11-chatgpt/
  20-claude-code/  21-codex/  22-antigravity/  23-claude-code-cli/
  30-ai-sdlc/
docs/                  # 프로젝트 운영 문서 (독자용 아님)
  plans/  reports/  architecture/
assets/                # README 그림 (.excalidraw 원본 + .svg)
```
- 그림은 전역 `excalidraw` 스킬로 만든다. 원본 `.excalidraw` 와 결과 `.svg` 를 함께 커밋한다(Mermaid 사용 안 함)
- 번호 규칙: 십의 자리 = 단계, 일의 자리 = 같은 단계 안의 도구. 새 도구는 같은 단계의 다음 번호(예: `12-gemini`)
- `guide/` 는 독자용, `docs/` 는 작업용 — 섞지 않는다

## 집필 규칙
- **일반인 눈높이**: 전문 용어는 처음 나올 때 괄호로 풀이하고, 개념마다 실제로 입력해 볼 수 있는 프롬프트 예시를 붙인다
- **문체 — OpenAI Academy 강좌처럼** (2026-10-26 사용자 결정: 기존 문체가 "너무 기계 같아 이해하기 어렵다"):
  - 한 문장에 생각 하나. 길어지면 마침표로 끊는다
  - 독자에게 직접 말한다("~해 보세요"). "도움말은 ~라고 합니다"처럼 출처를 주어로 세우는 문장은 출처가 판단의 근거일 때만 쓰고, 나머지는 각주로 보낸다
  - 요령을 말한 뒤 왜 도움이 되는지 한 문장 붙인다("단계가 작으면 잘못 알아들었을 때 일찍 알아챌 수 있습니다")
  - 확인 기준은 독자가 스스로 묻는 질문으로 쓴다("다 답했나? 앞뒤가 맞나?")
  - 아쉬운 예와 나은 예를 나란히 보여 주고 차이를 한 줄로 짚는다
  - 표 칸에는 짧은 말만. 칸에 문장이 두 개 이상 들어가면 표 대신 목록이나 문단으로 쓴다
  - 부담을 덜어 준다("처음부터 완벽할 필요는 없습니다", "대부분은 프롬프트 하나로 충분합니다")
  - 초안을 쓴 뒤 `codex exec` 로 문체를 한 번 봐 달라고 할 수 있다. 단, 다시 쓴 문장이 출처보다 세지지 않았는지 원문과 대조한다
- **전문 용어 병기**: 쉬운 우리말 설명을 먼저 쓰고 영어 원어를 붙인다(예: "예시 보여 주기 — Few-shot"). 장 끝 「용어 정리」 표에 읽는 법과 한 줄 뜻을 모은다. 원 논문이 있으면 각주로 출처
- **공통 → 개별 순서**: 모든 LLM에 통하는 내용은 `00-common` 에 두고, 서비스별 문서는 그 차이만 다룬다(중복 서술 금지, 링크로 참조)
- **사실 확인**: 서비스 기능·요금·메뉴 이름은 자주 바뀐다. 근거(공식 문서 URL)와 확인 날짜를 문서에 남긴다
- **리서치 재사용**: 연구 근거가 필요하면 새로 검색하기 전에 `docs/reports/` 의 리서치 리포트부터 본다(예: AI가 생각하는가·추론의 한계 → `2026-10-21_LLM-추론-최신-연구.md`). 본문에는 리포트에서 VERIFIED 로 표시된 수치만 쓰고, 새로 확인한 연구는 그 리포트의 「갱신 기록」에 덧붙인다
- **외부 영상**: 페이지에 바로 넣는다(임베드, 2026-10-30 사용자 결정 · 종전 "링크로만" 대체). 제목 링크 · 채널 · 대상 한 줄 아래에 `<YouTube id="영상ID" title="제목" />`(`youtube-nocookie.com`)을 둔다. `tests/youtube-embeds.test.ts` 가 YouTube 링크마다 같은 영상의 재생 화면이 있는지 검사한다. 페이지를 열기만 해도 접속 정보가 YouTube로 가므로 첫 화면(`index.md`)의 「모으지 않습니다」 약속에 이 예외를 적어 두었다. 넣기 전에 `https://www.youtube.com/oembed?url=<영상 주소>` 로 제목·채널이 실재하는지 확인하고, 영어 영상에는 자동 번역 자막 안내를 붙인다
- **그림 크기**: 가로로 긴 그림은 휴대폰에서 글자가 작아지므로 `.vitepress/theme/custom.css` 가 640px 아래 화면에서 그림을 옆으로 밀어 보게 한다. 그림은 가로 1,000px 안팎으로 그린다
- **실습 UI의 상표**: 화면 배치는 재현하되 실제 로고·브랜드명을 그대로 쓰지 않고, 연습용 화면임을 명시한다(실제 서비스로 오인되지 않게)

## 새 장을 추가할 때
1. `guide/<단계>/NN-slug.md` 작성, 앞 장의 "다음 장" 링크 연결
2. 단계 목차 `guide/<단계>/README.md` 갱신
3. **`.vitepress/config.mts` 의 `sidebar` 와 `guide/index.md`(전체 목차)의 `features` 카드에 항목 추가** — 빠뜨리면 사이트 목차에 안 보인다. `tests/site-pages.test.ts` 가 둘이 같은 순서로 맞는지 검사한다
4. 아직 없는 장으로 링크하지 않는다 — VitePress 빌드가 죽은 링크에서 실패한다
5. 내용을 설명하는 큰 절(h2)마다 끝에(「직접 해 보기」·「정리」·「용어 정리」·영상 절 제외) `<Quiz id="chN-slug" />` 를 넣고 `theme/quiz-bank.ts` 에 문제를 추가한다(`CHAPTERS` 에도 장 추가). 문제는 본문에 나온 내용만 묻는다. `tests/quiz-bank.test.ts` 가 본문과 문제 은행이 1:1인지 검사한다
6. 장 끝 「다음 장:」 줄 바로 위에 `<ChapterDone :chapter="N" />`(다 읽음 버튼)을 넣는다 — 진행 현황은 `theme/quiz-bank.ts` 의 `CHAPTERS` 로 장 수를 센다. `tests/progress.test.ts` 가 위치와 번호를 검사한다
7. 새 장의 프롬프트 예시 중 바로 쓸 만한 것은 `guide/00-common/prompt-library.md` 의 쓰임새별 절에 추가한다(설명한 장으로 가는 링크 포함). 본문 프롬프트를 고치면 모음도 같이 고친다 — `tests/prompt-library.test.ts` 가 모음의 프롬프트가 본문과 글자 그대로 같은지 검사한다
8. **2단계 이후 장**(예: `guide/11-chatgpt/`)은 장 번호를 `단계 base + N`으로 쓴다(ChatGPT 1장 = 101, Claude 1장 = 201, `theme/stages.ts`). `CHAPTERS`·`<ChapterDone :chapter="101" />`·퀴즈 id `ch101-…` 모두 이 번호를 쓰고, `tests/stages.test.ts` 가 폴더의 파일과 `CHAPTERS` 가 1:1인지 검사한다
9. **서비스 화면 캡처**는 사용자가 직접 로그인한 Playwright 브라우저에서 찍는다. 찍기 전에 대화·프로젝트 제목, 이름, 이메일을 화면에서만 예시로 바꾸고(실제 계정은 바꾸지 않음), 설정은 보기만 한다. 원본은 `.playwright-mcp/`(gitignore)에 두고 확인한 것만 장의 `assets/` 로 복사한다. 서비스 사실은 `docs/reports/2026-10-23_ChatGPT-공식-자료.md` 의 VERIFIED 값과 「실제 화면에서 직접 확인」 절만 쓴다. Claude 장은 `docs/reports/2026-10-26_Claude-공식-자료.md` 의 VERIFIED 값만 쓰고, Claude 퀴즈는 `theme/quiz-bank-claude.ts` 에 둔다. **코딩 에이전트 도구(Claude Code·Codex 등) 화면은 Claude 데스크톱·Codex 데스크톱 같은 데스크톱 앱에서 찍고, 터미널 화면은 새로 찍지 않는다**(2026-12-08 사용자 결정). 터미널 강좌에 이미 넣은 터미널 그림 9장은 그대로 두고, 명령 풀이(옵션·기호 뜻, 명령어 사전)는 글로 계속 쓴다
10. 본문의 `<태그>` 는 반드시 백틱이나 코드 블록 안에 쓴다 — 그냥 쓰면 VitePress(Vue)가 HTML 로 해석해 사라지거나 빌드가 깨진다

## 주요 커맨드
- `npm ci` — 의존성 설치
- `npm run docs:dev` — 로컬 미리보기 (http://localhost:5173/hello-llm/)
- `npm run docs:build` — 배포와 같은 빌드. 죽은 링크가 있으면 실패하므로 PR 전에 실행
- `npm test` — 컴포넌트 로직 단위 테스트
- `npm run test:e2e` — 실제 브라우저로 컴포넌트를 검사(Playwright, 빌드까지 함께 돈다. 브라우저가 없으면 `npx playwright install chromium`). PR 마다 `.github/workflows/e2e.yml` 이 자동으로 돌린다
