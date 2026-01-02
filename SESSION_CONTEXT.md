# AIPPT 프로젝트 세션 컨텍스트

## 프로젝트 개요

Claude Code의 Sub-agent 시스템과 공식 Skill을 활용한 AI 기반 프레젠테이션 자동 생성 시스템입니다.

**핵심 기능:**
- 사용자가 주제만 입력하면 10-12페이지 프레젠테이션 자동 생성
- Research Agent가 최신 웹 정보 수집 (2025년 기준)
- Organizer Agent가 논리적 구조로 정리
- Design-skill로 미려한 HTML 슬라이드 디자인
- PPTX-skill로 PowerPoint 파일 생성

**참고 자료:**
- GitHub 저장소: https://github.com/uxjoseph/ppt_team_agent
- Claude 공식 스킬: https://github.com/anthropics/skills

---

## 디렉토리 구조

```
/Users/jimin/side/aippt/
├── .claude/
│   ├── agents/                     # 에이전트 정의
│   │   ├── research-agent.md       # 웹 리서치 에이전트
│   │   └── organizer-agent.md      # 프레젠테이션 구조화 에이전트
│   │
│   └── skills/                     # 스킬 정의
│       ├── design-skill/
│       │   └── SKILL.md           # HTML 슬라이드 디자인 스킬
│       │
│       └── pptx-skill/             # PPTX 변환 스킬
│           ├── SKILL.md
│           ├── scripts/
│           │   ├── html2pptx.cjs  # HTML → PPTX 변환 (CommonJS)
│           │   └── validate-html.js
│           └── references/
│               └── pptx-api.md
│
├── output/                         # 생성된 파일
│   ├── research/
│   ├── slides/                    # HTML 슬라이드
│   └── *.pptx                     # PowerPoint 파일
│
├── package.json
├── .gitignore
└── README.md
```

---

## 주요 컴포넌트

### 1. Research Agent (`.claude/agents/research-agent.md`)

**역할:** 프레젠테이션 주제에 대한 웹 자료 조사

**도구:** WebSearch, WebFetch, Read, Grep, Glob

**출력:** 마크다운 형식의 리서치 리포트 (`output/research/[주제].md`)

**프로세스:**
1. 주제 분석 및 키워드 추출
2. WebSearch로 최신 정보 검색
3. 신뢰성 검증 (출처 평가)
4. 슬라이드별 콘텐츠 구조화

### 2. Organizer Agent (`.claude/agents/organizer-agent.md`)

**역할:** 리서치 결과를 프레젠테이션 구조로 정리

**도구:** Read, Write, Edit

**출력:** 슬라이드 아웃라인 (`output/slide-outline.md`)

**프로세스:**
1. 리서치 리포트 심층 분석
2. SCQA 프레임워크로 스토리라인 설계
3. 슬라이드별 상세 콘텐츠 작성 (제목, 본문, 지원 데이터)
4. 디자인 권장사항 포함

### 3. Design-skill (`.claude/skills/design-skill/SKILL.md`)

**역할:** 프로페셔널 HTML 슬라이드 디자인 생성

**핵심 기능:**
- **5가지 색상 팔레트:** Executive Minimal (기본), Sage Professional, Modern Dark, Corporate Blue, Warm Neutral
- **타이포그래피 시스템:** 72-96pt (Hero) → 10-12pt (Label)
- **레이아웃 시스템:** 48pt 패딩, 32pt 섹션 간격, 16pt 요소 간격
- **Pretendard 웹폰트** 통합 (한글 최적화)

**출력:** `output/slides/slide-*.html` 파일들

**제약사항:**
- 슬라이드 크기: 720pt × 405pt (16:9)
- 모든 텍스트는 `<p>`, `<h1>`-`<h6>`, `<ul>`, `<ol>` 안에
- 웹 안전 폰트만 사용
- CSS 그래디언트 금지 (solid 색상만)

### 4. PPTX-skill (`.claude/skills/pptx-skill/`)

**역할:** HTML 슬라이드를 PowerPoint 파일로 변환

**핵심 스크립트:** `html2pptx.cjs` (CommonJS 형식)

**주요 기능:**
- **40+ 검증 체크:**
  - 디멘션 검증 (720pt × 405pt)
  - 오버플로우 감지 (scrollWidth/Height)
  - 하단 마진 체크 (최소 0.5인치)
  - 텍스트 태그 검증
  - CSS 그래디언트/배경 이미지 감지

- **고급 기능:**
  - 인라인 포맷팅 파싱 (`<b>`, `<i>`, `<u>`, `<span>`)
  - Box shadow 파싱 (offset → angle/distance)
  - 텍스트 회전 지원 (CSS transform)
  - 부분 테두리 (border-left, border-top 등)

**의존성:**
- pptxgenjs: PowerPoint 생성
- playwright: HTML 렌더링
- sharp: 이미지 처리
- cheerio: HTML 파싱

**사용법:**
```bash
npm run html2pptx -- --input output/slides/ --output output/presentation.pptx
```

---

## 워크플로우

### 전체 프로세스

```
1. 사용자 요청
   └─> "AI trends 2025에 대한 프레젠테이션 만들어줘"

2. Research Agent 활성화
   ├─> WebSearch: 최신 정보 검색
   ├─> WebFetch: 상세 콘텐츠 추출
   └─> output/research/ai-trends-2025.md 생성

3. Organizer Agent 활성화
   ├─> 리서치 결과 분석
   ├─> 스토리라인 설계 (도입→본론→결론)
   └─> output/slide-outline.md 생성

4. Design-skill 활용
   ├─> Executive Minimal + Modern Dark 팔레트 사용
   ├─> 타이포그래피 및 레이아웃 시스템 적용
   └─> output/slides/slide-*.html 생성 (12개)

5. PPTX-skill 활용
   ├─> html2pptx.cjs 실행
   ├─> 40+ 검증 체크
   └─> output/ai-trends-2025.pptx 생성

6. 사용자 확인
   └─> PowerPoint에서 파일 열어 검토
```

---

## 최근 변경사항

### 2025-12-26: CoinSir IR Pitch Deck 프로젝트

**프로젝트:** CoinSir - 실시간 가상화폐 급등락 탐지 서비스 IR 발표자료

#### 작업 내용

**1. Reference 자료 분석 완료**
- ✅ Notion MCP를 통해 수집된 자료 분석
  - `COINSIR_IR_PRESENTATION_OUTLINE.md` (12-15장 구조)
  - `COINSIR_DETAILED_ANALYSIS.md` (세부 분석, 22KB)
  - `IMAGE_INDEX.md` (이미지 매핑 정보)
  - 11개 이미지 파일 (2.7MB)

**2. Research Agent 실행 (백그라운드)**
- 암호화폐 알림 서비스 시장 현황 (2025년)
- ATR (Average True Range) 기술 분석
- 경쟁사 최신 정보
- 투자 시장 동향

**3. Organizer Agent 실행 (백그라운드)**
- 14장 슬라이드 아웃라인 생성
- IR 투자자 대상 구조화
- 차트 데이터 JSON 포함
- 디자인 가이드라인 작성

**4. Frontend-Design Skill로 HTML 슬라이드 생성 완료**
- ✅ 14장 전문 IR 슬라이드 생성
- ✅ Crypto/Fintech 스타일 적용
- ✅ Pretendard 폰트 사용
- ✅ 투자자 친화적 디자인

**출력 위치:** `output/coinsir-slides/`

#### 슬라이드 구성 (14장)

1. **Title** - CoinSir 브랜드 소개
2. **Problem** - 기존 알림 시스템의 노이즈 문제
3. **Solution** - ATR 기반 적응형 탐지
4. **Competitive Advantage** - 2가지 핵심 차별점
5. **Market Opportunity** - TAM/SAM/SOM ($500M/$200M/$50M)
6. **Business Model** - Freemium + Unit Economics (LTV/CAC 15:1)
7. **Roadmap** - 3년 성장 계획 (20K → 100K → 500K users)
8. **Team** - CEO/CTO/Growth Lead
9. **Investment Ask** - $1.5M Seed Round ($6M pre-money)
10. **Vision** - "Noise → Signal" 비전
11. **Competitive Landscape** - 시장 포지셔닝
12. **Traction** - MVP 검증 (500+ coins, 4.7/5, 87% noise reduction)
13. **Why Now?** - 4가지 타이밍 요소
14. **Contact & Q&A** - 투자 제안 및 연락처

#### 디자인 특징

**색상 시스템 (Crypto/Fintech IR 스타일):**
- Primary: #0B1F3A (Navy Blue) - 신뢰감, 전문성
- Accent: #0088CC (Bright Blue) - 기술, 혁신
- Success: #00AA44 (Green) - 성장, 수익
- Alert: #FF6B6B (Red) - 문제점, 긴급성
- Highlight: #00BCD4 (Cyan) - 강조, 차별화

**타이포그래피:**
- 제목: 42-58pt, Pretendard Bold (700)
- 부제: 20-28pt, Pretendard SemiBold (600)
- 본문: 16-18pt, Pretendard Regular (400)
- 강조 데이터: 32-50pt, Bold (700)

**레이아웃 원칙:**
- 슬라이드 크기: 720pt × 405pt (16:9)
- 패딩: 50-60pt (넉넉한 여백)
- 카드 디자인: 6-8pt border-radius
- 색상 구분: 정보 카테고리별 배경색

#### 핵심 메시지

**Problem-Solution Narrative:**
- Problem: 기존 알림 시스템은 노이즈만 생성 (매분 알림 vs 변화 놓침)
- Solution: ATR × 2.5배 적응형 탐지 (80-90% 노이즈 감소 + 100% 포착)
- Market: $500M TAM, 100K+ proven demand
- Ask: $1.5M for 18-month runway to $3.6M ARR

**투자 포인트:**
- Product-Market Fit ✓ (Beta: 4.7/5, 87% reduction)
- Market Timing ✓ (Crypto bull cycle)
- Competitive Gap ✓ (No one solving well)
- Team Ready ✓ (Deep crypto + tech expertise)

#### 다음 단계

**Ready for PPTX Conversion:**
```bash
npm run html2pptx -- --input output/coinsir-slides/ --output output/coinsir-ir-pitch.pptx
```

**파일 위치:**
- HTML 슬라이드: `output/coinsir-slides/slide-*.html` (14개)
- 슬라이드 아웃라인: `output/coinsir-slide-outline.md`
- Reference 이미지: `reference/coinsir/images/` (11개)

---

### 2025-12-25: UTF-8 문자열 처리 버그 수정

**문제:** PPTX 생성 중 한글 텍스트 처리 시 UTF-8 에러 발생
```
byte index 5 is not a char boundary; it is inside '당' (bytes 3..6)
```

**원인:** JavaScript `substring()` 메서드가 바이트 단위로 동작하여 멀티바이트 문자(한글 3바이트)를 잘못 처리

**해결:**
1. `substring()` → `Array.from().slice().join()` 패턴으로 교체
2. HTML 태그 제거 (`/<[^>]*>/g`)
3. 제어 문자 제거 (`/[\x00-\x1F\x7F-\x9F]/g`)
4. NFC 정규화 (`normalize('NFC')`)

**수정 위치:**
- `html2pptx.cjs`: validateTextBoxPosition()
- `html2pptx.cjs`: parseInlineFormatting()
- `html2pptx.cjs`: Table cell processing
- `html2pptx.cjs`: DIV text validation
- `validate-html.js`: Design issue validation

**문서:** `UTF8_FIX_SUMMARY.md` 참조

---

### 2025-12-25: 디자인 품질 개선

**문제:** 기존 PPT의 디자인 수준이 낮고 UI 요소가 화면 밖으로 벗어남

**해결:**

#### 1. Design-skill 업그레이드
- ✅ 5가지 전문 색상 팔레트 추가
- ✅ 체계적 타이포그래피 시스템 (7단계)
- ✅ 일관된 레이아웃 시스템 (48/32/16pt)
- ✅ Pretendard 웹폰트 통합
- ✅ 텍스트 사용 규칙 명확화 (CRITICAL)

**파일:** `.claude/skills/design-skill/SKILL.md`

#### 2. html2pptx.js → html2pptx.cjs 업그레이드
- ✅ 40+ 검증 시스템 통합
- ✅ 오버플로우 감지 로직
- ✅ 인라인 포맷팅 파싱 개선
- ✅ Box shadow, 회전, 부분 테두리 지원
- ✅ CommonJS 형식으로 변환 (require 문제 해결)

**파일:** `.claude/skills/pptx-skill/scripts/html2pptx.cjs`

**에러 해결:**
- **문제:** `ReferenceError: require is not defined in ES module scope`
- **원인:** package.json에 `"type": "module"` 설정
- **해결:** .js → .cjs 확장자 변경

#### 3. PPTX-skill 문서 업데이트
- ✅ 40+ 검증 시스템 문서화
- ✅ 핵심 함수 설명 추가
- ✅ 트러블슈팅 가이드 확장
- ✅ 고급 기능 문서화

**파일:** `.claude/skills/pptx-skill/SKILL.md`

#### 4. AI Trends 2025 프레젠테이션 재생성
- ✅ 12개 HTML 슬라이드 재생성
- ✅ Executive Minimal + Modern Dark 팔레트 적용
- ✅ 정교한 그리드 레이아웃 (1fr 1fr, repeat(3, 1fr), 2fr 3fr)
- ✅ 일관된 패딩/간격 (48pt/32pt/16pt)
- ✅ 다크/라이트 테마 교차 배치

**출력:** `output/ai-trends-2025-v2.pptx` (173 KB)

---

## 슬라이드 예시

### slide-01-title.html (타이틀 슬라이드)
- **배경:** #1a1a1a (다크)
- **제목:** 84pt, 흰색
- **부제:** 24pt, 회색
- **메타 정보:** Date, Audience

### slide-04-market.html (데이터 슬라이드)
- **레이아웃:** 3열 그리드
- **카드:** 배경색 교차 (#252525 / #ffffff)
- **데이터:** 52pt 큰 숫자 + 설명

### slide-07-usecases.html (수평 바 차트)
- **배경:** #f5f5f0 (라이트)
- **바:** 다크 배경 + 흰색 텍스트
- **퍼센트:** 회색 보조 텍스트

---

## 사용 방법

### 1. 새 프레젠테이션 생성

```bash
# Claude Code CLI에서:
"[주제]에 대한 프레젠테이션 만들어줘"
```

예시:
- "AI trends 2025에 대한 프레젠테이션 만들어줘"
- "Climate change solutions 프레젠테이션 만들어줘"
- "Product launch strategy 프레젠테이션 만들어줘"

### 2. HTML 슬라이드 검증

```bash
npm run validate output/slides/
```

### 3. HTML → PPTX 변환

```bash
npm run html2pptx -- --input output/slides/ --output output/my-presentation.pptx
```

### 4. PowerPoint에서 확인

```bash
open output/my-presentation.pptx
```

---

## 기술 스택

- **Node.js:** >=18.0.0
- **PptxGenJS:** ^3.12.0 (PowerPoint 생성)
- **Playwright:** ^1.40.0 (HTML 렌더링)
- **Sharp:** ^0.33.0 (이미지 처리)
- **Cheerio:** ^1.0.0-rc.12 (HTML 파싱)
- **Pretendard Font:** via CDN (웹폰트)

---

## 디자인 시스템 상세

### 색상 팔레트 (Executive Minimal - 기본)

```css
--bg-primary: #f5f5f0;      /* 웜 화이트 배경 */
--bg-secondary: #e8e8e3;    /* 서브 배경 */
--bg-dark: #1a1a1a;         /* 다크 배경 */
--text-primary: #1a1a1a;    /* 메인 텍스트 */
--text-secondary: #666666;  /* 보조 텍스트 */
--text-light: #999999;      /* 약한 텍스트 */
--accent: #1a1a1a;          /* 강조 */
--border: #d4d4d0;          /* 테두리 */
```

### 타이포그래피 스케일

| 레벨 | 크기 | 용도 | 예시 |
|------|------|------|------|
| Hero | 72-96pt | 타이틀 슬라이드 메인 제목 | "AI Trends 2025" |
| Display | 52-64pt | 큰 숫자, 임팩트 텍스트 | "$37B" |
| Headline | 36-42pt | 슬라이드 제목 | "Market Growth" |
| Title | 24-28pt | 서브헤딩 | "The Year Intelligence..." |
| Body | 16-18pt | 본문 | 목록, 문단 |
| Caption | 13-14pt | 보조 정보 | "Per dollar invested" |
| Label | 10-12pt | 작은 라벨 | "2025 Spending" |

### 레이아웃 시스템

```css
/* 슬라이드 패딩 */
padding: 48pt;

/* 섹션 간 간격 */
gap: 32pt;

/* 요소 간 간격 */
margin-bottom: 16pt;

/* 카드 패딩 */
padding: 24pt;

/* 모서리 */
border-radius: 8pt;
```

---

## 검증 시스템

### 40+ 검증 항목

#### 디멘션 검증
- ✅ Body 크기 = 720pt × 405pt
- ✅ 수평 오버플로우 감지
- ✅ 수직 오버플로우 감지
- ✅ 하단 마진 >= 0.5인치 (36pt)

#### 구조 검증
- ✅ 텍스트가 올바른 태그에 (`<p>`, `<h1>`-`<h6>`, `<ul>`, `<ol>`)
- ✅ DIV에 직접 텍스트 금지
- ✅ 인라인 요소 margin 금지

#### 스타일 검증
- ✅ CSS 그래디언트 금지
- ✅ 배경 이미지 금지
- ✅ 텍스트 요소에 배경/테두리/그림자 금지

---

## 트러블슈팅

### 문제: 슬라이드가 비어있음
- **원인:** 지원되지 않는 HTML/CSS 사용
- **해결:** `npm run validate output/slides/` 실행

### 문제: 폰트가 다르게 보임
- **원인:** 웹 안전 글꼴 아님
- **해결:** Pretendard, Arial, Georgia 사용

### 문제: 색상이 다름
- **원인:** PptxGenJS는 `#` 접두사 사용 안 함
- **해결:** `color: '003366'` (✅) vs `color: '#003366'` (❌)

### 문제: 레이아웃 깨짐
- **원인:** 복잡한 CSS (flexbox, grid 일부 지원)
- **해결:** 단순한 구조, 절대 위치 활용

### 문제: require is not defined
- **원인:** ES module 프로젝트에서 CommonJS 사용
- **해결:** .cjs 확장자 사용

---

## 파일 크기 비교

| 파일 | 크기 | 슬라이드 수 | 비고 |
|------|------|-------------|------|
| ai-trends-2025.pptx | 139 KB | 12 | AI Trends 초기 버전 |
| ai-trends-2025-v2.pptx | 173 KB | 12 | AI Trends 업그레이드 버전 |
| coinsir-ir-pitch.pptx | TBD | 14 | CoinSir IR Pitch Deck (생성 예정) |

*크기 증가 이유: 정교한 레이아웃, 다양한 스타일, 그림자 효과 등*

---

## 프로젝트 히스토리

### 완료된 프로젝트

1. **AI Trends 2025** (2025-12-25)
   - 12장 슬라이드
   - 주제: 2025년 AI 트렌드 (Agentic AI, AI Agents, 투자 동향)
   - 스타일: Executive Minimal + Modern Dark
   - 출력: `output/ai-trends-2025-v2.pptx`

2. **CoinSir IR Pitch Deck** (2025-12-26) ✅ HTML 완료
   - 14장 슬라이드
   - 주제: 암호화폐 알림 서비스 IR 발표자료
   - 스타일: Crypto/Fintech Professional
   - 출력: `output/coinsir-slides/` (HTML 14개)
   - 다음: PPTX 변환 대기

---

## 다음 단계 (CoinSir 프로젝트)

### 1. PPTX 변환 실행
```bash
npm run html2pptx -- --input output/coinsir-slides/ --output output/coinsir-ir-pitch.pptx
```

### 2. 검증 및 확인
```bash
# HTML 검증
npm run validate output/coinsir-slides/

# PPTX 열기
open output/coinsir-ir-pitch.pptx
```

### 3. 이미지 추가 (옵션)
Reference 이미지들을 슬라이드에 통합:
- `reference/coinsir/images/atr-ui-example.png` → Slide 3
- `reference/coinsir/images/competitor-*.png` → Slide 11
- `reference/coinsir/images/service-structure-*.png` → Slide 7 (옵션)

---

## 일반적인 다음 단계

1. **프레젠테이션 리뷰**
   ```bash
   open output/[프로젝트명].pptx
   ```

2. **피드백 반영**
   - 디자인 수정 요청
   - 콘텐츠 추가/삭제
   - 색상 팔레트 변경

3. **새 주제로 생성**
   ```
   "[주제] 프레젠테이션 만들어줘"
   ```

4. **커스텀 팔레트 생성**
   - design-skill/SKILL.md에 새 팔레트 추가
   - Sage Professional, Modern Dark 등 활용

---

## 참고 링크

- **프로젝트 저장소:** https://github.com/uxjoseph/ppt_team_agent
- **Claude Skills:** https://github.com/anthropics/skills
- **PptxGenJS 문서:** https://gitbrent.github.io/PptxGenJS/
- **Playwright 문서:** https://playwright.dev/
- **Pretendard 폰트:** https://github.com/orioncactus/pretendard

---

---

## 현재 상태 (2025-12-26 02:15)

### ✅ 완료
- CoinSir IR Pitch Deck HTML 슬라이드 14장 생성
- Crypto/Fintech 전문 디자인 적용
- 슬라이드 아웃라인 문서화
- Reference 자료 분석 완료

### 🔄 진행 중
- Research Agent (백그라운드 실행 중)
- Organizer Agent (백그라운드 실행 중)

### ⏳ 대기 중
- PPTX 변환 (pptx-skill 실행 필요)
- 최종 검증 및 확인
- 이미지 통합 (옵션)

### 📂 주요 파일
- HTML 슬라이드: `output/coinsir-slides/*.html` (14개)
- 아웃라인: `output/coinsir-slide-outline.md`
- Reference: `reference/coinsir/` (문서 4개 + 이미지 11개)
- 세션 컨텍스트: `SESSION_CONTEXT.md` (이 파일)

---

*Last Updated: 2025-12-26 02:15*
*Current Project: CoinSir IR Pitch Deck (HTML 완료)*
*Status: ✅ All systems operational | Ready for PPTX conversion*
