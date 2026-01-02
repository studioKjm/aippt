# PPT Agent: AI 기반 프레젠테이션 자동 생성 시스템

Claude Code의 Sub-agent 시스템과 공식 Skill을 활용하여 웹 자료를 조사하고 미려한 PowerPoint 프레젠테이션을 자동으로 생성하는 시스템입니다.

## 주요 기능

- **자동 웹 리서치**: Research Agent가 주제에 대한 최신 정보를 웹에서 수집
- **지능형 구조화**: Organizer Agent가 논리적인 프레젠테이션 구조로 정리
- **전문적인 디자인**: Corporate/Professional 스타일의 미려한 슬라이드
- **PPTX 자동 변환**: HTML 슬라이드를 PowerPoint 형식으로 변환
- **차트 자동 생성**: 플레이스홀더 시스템을 통한 차트 자동 삽입 (bar, line, pie, area)
- **테이블 지원**: HTML 테이블을 PPTX 테이블로 완벽 변환
- **템플릿 라이브러리**: 7가지 전문 슬라이드 템플릿 제공
- **디자인 품질 검증**: 40+ 검증 항목으로 품질 보증

## 시스템 아키텍처

```
사용자 입력
  ↓
Research Agent (웹 자료 조사)
  ↓
Organizer Agent (구조화 & 콘텐츠 작성)
  ↓
Frontend-design Skill (HTML 슬라이드 디자인)
  ↓
PPTX Skill (PowerPoint 변환)
  ↓
최종 .pptx 파일 생성
```

## 설치 방법

### 필수 요구사항

- Node.js >= 18.0.0
- npm

### 설치

```bash
# 저장소 클론 또는 다운로드
cd pptagent

# 의존성 설치
npm install

# Playwright 브라우저 설치 (처음 한 번만)
npx playwright install chromium
```

## 사용 방법

### 1. 환경 설정

```bash
# .env 파일 생성
cp .env.example .env
```

### 2. Claude와 함께 사용

이 프로젝트는 Claude Code와 함께 사용하도록 설계되었습니다. Claude에게 다음과 같이 요청하세요:

```
"AI trends 2025에 대한 프레젠테이션을 만들어줘"
"전기차 시장 분석 PPT를 생성해줘"
```

Claude가 자동으로:
1. Research Agent를 활성화하여 웹 리서치
2. Organizer Agent로 콘텐츠 구조화
3. HTML 슬라이드 디자인
4. PPTX 파일 생성

### 3. 직접 스크립트 실행

HTML 슬라이드가 이미 있다면:

```bash
# HTML 검증
npm run validate output/slides/

# PPTX 변환 (기본)
npm run html2pptx -- --input output/slides/ --output output/presentation.pptx

# PPTX 변환 (차트 데이터 포함)
npm run html2pptx -- --input output/slides/ --output output/presentation.pptx --outline output/slide-outline.md
```

## 프로젝트 구조

```
pptagent/
├── .claude/
│   ├── agents/                     # 에이전트 정의
│   │   ├── research-agent.md       # 웹 리서치 에이전트
│   │   └── organizer-agent.md      # 프레젠테이션 구조화 에이전트
│   │
│   └── skills/                     # 스킬 정의
│       ├── frontend-design/        # 디자인 스킬 (Claude 공식)
│       └── pptx-skill/             # PPTX 생성 스킬
│           ├── SKILL.md
│           ├── scripts/
│           │   ├── html2pptx.js    # HTML → PPTX 변환
│           │   └── validate-html.js # HTML 검증
│           └── references/
│               └── pptx-api.md     # PptxGenJS API 레퍼런스
│
├── output/                         # 생성된 파일
│   ├── research/                   # 리서치 리포트
│   ├── slides/                     # HTML 슬라이드
│   └── *.pptx                      # PowerPoint 파일
│
├── package.json
└── README.md
```

## Agents

### Research Agent

**역할**: 웹에서 프레젠테이션 주제 관련 자료 조사

**기능**:
- WebSearch로 최신 정보 검색 (2025년 기준)
- WebFetch로 상세 콘텐츠 추출
- 출처 신뢰도 검증
- 슬라이드 적합 형태로 구조화

**출력**: `output/research/[주제]-research.md`

### Organizer Agent

**역할**: 리서치 결과를 프레젠테이션 구조로 정리

**기능**:
- 논리적 스토리라인 설계 (SCQA 프레임워크)
- 슬라이드별 콘텐츠 작성
- 핵심 메시지 정의
- 디자인 권장사항 제공

**출력**: `output/slide-outline.md`

## Skills

### Frontend-Design Skill

Claude 공식 `frontend-design` 스킬을 활용하여 프레젠테이션용 HTML 슬라이드를 디자인합니다.

**특징**:
- Corporate/Professional 스타일 (기본)
- 16:9 비율 (720pt × 405pt)
- 웹 안전 폰트 사용
- 명확한 시각 계층

### PPTX Skill

HTML 슬라이드를 PowerPoint 형식으로 변환합니다.

**기술 스택**:
- PptxGenJS: PowerPoint 생성
- Playwright: HTML 렌더링
- Sharp: 이미지 처리

**지원 요소**:
- 텍스트: `<p>`, `<h1>`-`<h6>`, `<b>`, `<i>`, `<u>`, `<span>`
- 리스트: `<ul>`, `<ol>`, `<li>`
- 레이아웃: `<div>` (배경, 테두리, 그림자)
- 차트: `<div class="placeholder">` (자동 차트 삽입)
- 테이블: `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<td>`, `<th>`
- 이미지: `<img>`

**제약사항**:
- 웹 안전 폰트만 지원 (Arial, Georgia, Verdana 등)
- CSS 그래디언트 미지원
- 인라인 스타일만 사용

## 예제

### 기본 사용

Claude에게:
```
"2025년 AI 트렌드에 대한 10페이지 프레젠테이션을 만들어줘"
```

결과:
1. `output/research/ai-trends-2025-research.md` - 리서치 리포트
2. `output/slide-outline.md` - 슬라이드 구조
3. `output/slides/slide-01.html ~ slide-10.html` - HTML 슬라이드
4. `output/ai-trends-2025.pptx` - 최종 PowerPoint 파일

### 디자인 커스터마이징

```
"전기차 시장 분석 PPT를 만들어줘. 색상은 네이비와 그린을 사용하고,
차트를 많이 포함해줘"
```

## 기술 문서

### HTML 슬라이드 작성 가이드

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      width: 720pt;
      height: 405pt;
      margin: 0;
      padding: 0;
      background-color: #ffffff;
    }
  </style>
</head>
<body>
  <div style="padding: 40pt;">
    <h1 style="font-size: 42pt; color: #003366; font-family: Arial;">
      Slide Title
    </h1>
    <ul style="font-size: 20pt; font-family: Arial;">
      <li>Point 1</li>
      <li>Point 2</li>
      <li>Point 3</li>
    </ul>
  </div>
</body>
</html>
```

### 색상 사용 주의

PptxGenJS는 색상 코드에 `#` 접두사를 사용하지 않습니다!

```javascript
// ✅ 올바름
slide.background = { color: '003366' };

// ❌ 잘못됨
slide.background = { color: '#003366' };
```

## 트러블슈팅

### 문제: 슬라이드가 비어있음
- **원인**: 지원되지 않는 HTML/CSS 사용
- **해결**: `npm run validate output/slides/`로 검증

### 문제: 폰트가 다르게 보임
- **원인**: 웹 안전 글꼴이 아님
- **해결**: Arial, Georgia 등 사용

### 문제: 색상이 다름
- **원인**: `#` 접두사 사용
- **해결**: `#` 제거

## 개발

### 스크립트 실행 권한 부여

```bash
chmod +x .claude/skills/pptx-skill/scripts/html2pptx.js
chmod +x .claude/skills/pptx-skill/scripts/validate-html.js
```

### 디버깅

```bash
# HTML 검증 (상세 로그)
node .claude/skills/pptx-skill/scripts/validate-html.js output/slides/

# PPTX 변환 (에러 로그 확인)
node .claude/skills/pptx-skill/scripts/html2pptx.js \
  --input output/slides/ \
  --output output/presentation.pptx
```

## 참고 자료

- **GitHub 참조**: https://github.com/uxjoseph/ppt_team_agent
- **Claude Skills**: https://github.com/anthropics/skills
- **PptxGenJS**: https://gitbrent.github.io/PptxGenJS/
- **Playwright**: https://playwright.dev/

## 라이선스

MIT License

## 기여

이슈 및 PR은 언제든 환영합니다!

---

**Made with Claude Code** 🤖
