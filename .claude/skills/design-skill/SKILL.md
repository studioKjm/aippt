---
name: design-skill
description: 프레젠테이션 슬라이드를 미려한 HTML로 디자인. 슬라이드 HTML 생성, 시각적 디자인, 레이아웃 구성이 필요할 때 사용.
---

# Design Skill - 프로페셔널 프레젠테이션 디자인 시스템

최고 수준의 비즈니스 프레젠테이션을 위한 HTML 슬라이드 디자인 스킬입니다.
미니멀하고 세련된 디자인, 전문적인 타이포그래피, 정교한 레이아웃을 제공합니다.

---

## 핵심 디자인 철학

### 1. Less is More
- 불필요한 장식 요소 제거
- 콘텐츠가 주인공이 되는 디자인
- 여백(Whitespace)을 적극 활용
- 시각적 계층 구조 명확화

### 2. 타이포그래피 중심 디자인
- Pretendard를 기본 폰트로 사용
- 폰트 크기 대비로 시각적 임팩트 생성
- 자간과 행간의 섬세한 조절
- 웨이트 변화로 강조점 표현

### 3. 전략적 색상 사용
- 제한된 색상 팔레트 (2-3색)
- 모노톤 기반 + 포인트 컬러
- 배경색으로 분위기 연출
- 고대비로 가독성 확보

---

## 기본 설정

### 슬라이드 크기 (16:9 기본)
```html
<body style="width: 720pt; height: 405pt;">
```

### 지원 비율
| 비율 | 크기 | 용도 |
|------|------|------|
| 16:9 | 720pt × 405pt | 기본, 모니터/화면 |
| 4:3 | 720pt × 540pt | 구형 프로젝터 |
| 16:10 | 720pt × 450pt | 맥북 |

### 기본 폰트 스택
```css
font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Pretendard 웹폰트 CDN
```html
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
```

---

## 타이포그래피 시스템

### 폰트 크기 스케일
| 용도 | 크기 | 웨이트 | 사용 예시 |
|------|------|--------|----------|
| Hero Title | 72-96pt | 700-800 | 표지 메인 타이틀 |
| Section Title | 48-60pt | 700 | 섹션 구분 제목 |
| Slide Title | 32-40pt | 600-700 | 슬라이드 제목 |
| Subtitle | 20-24pt | 500 | 부제목, 설명 |
| Body | 16-20pt | 400 | 본문 텍스트 |
| Caption | 12-14pt | 400 | 캡션, 출처 |
| Label | 10-12pt | 500-600 | 뱃지, 태그 |

### 자간 설정 (letter-spacing)
```css
/* 대형 제목: 타이트하게 */
letter-spacing: -0.02em;

/* 중형 제목 */
letter-spacing: -0.01em;

/* 본문: 기본 */
letter-spacing: 0;

/* 캡션, 레이블: 약간 넓게 */
letter-spacing: 0.02em;
```

### 행간 설정 (line-height)
```css
/* 제목 (단일 라인) */
line-height: 1.0 - 1.2;

/* 본문 */
line-height: 1.6 - 1.8;
```

---

## 색상 팔레트 시스템

### 1. Executive Minimal (기본 권장)
세련된 비즈니스 프레젠테이션용
```css
--bg-primary: #f5f5f0;      /* 웜 화이트 배경 */
--bg-secondary: #e8e8e3;    /* 서브 배경 */
--bg-dark: #1a1a1a;         /* 다크 배경 */
--text-primary: #1a1a1a;    /* 메인 텍스트 */
--text-secondary: #666666;  /* 보조 텍스트 */
--text-light: #999999;      /* 약한 텍스트 */
--accent: #1a1a1a;          /* 강조 (검정) */
--border: #d4d4d0;          /* 테두리 */
```

### 2. Sage Professional
차분하고 신뢰감 있는 톤
```css
--bg-primary: #b8c4b8;      /* 세이지 그린 배경 */
--bg-secondary: #a3b0a3;    /* 짙은 세이지 */
--bg-light: #f8faf8;        /* 밝은 배경 */
--text-primary: #1a1a1a;    /* 메인 텍스트 */
--text-secondary: #3d3d3d;  /* 보조 텍스트 */
--accent: #2d2d2d;          /* 강조 */
--border: #9aa89a;          /* 테두리 */
```

### 3. Modern Dark
임팩트 있는 다크 테마
```css
--bg-primary: #0f0f0f;      /* 순수 다크 */
--bg-secondary: #1a1a1a;    /* 카드 배경 */
--bg-elevated: #252525;     /* 강조 영역 */
--text-primary: #ffffff;    /* 메인 텍스트 */
--text-secondary: #b0b0b0;  /* 보조 텍스트 */
--accent: #ffffff;          /* 강조 (화이트) */
--border: #333333;          /* 테두리 */
```

### 4. Corporate Blue
전통적 비즈니스 톤
```css
--bg-primary: #ffffff;      /* 화이트 배경 */
--bg-secondary: #f7f9fc;    /* 밝은 블루 그레이 */
--text-primary: #1e2a3a;    /* 다크 네이비 */
--text-secondary: #5a6b7d;  /* 블루 그레이 */
--accent: #2563eb;          /* 블루 강조 */
--border: #e2e8f0;          /* 테두리 */
```

### 5. Warm Neutral
따뜻하고 친근한 톤
```css
--bg-primary: #faf8f5;      /* 크림 화이트 */
--bg-secondary: #f0ebe3;    /* 웜 베이지 */
--text-primary: #2d2a26;    /* 다크 브라운 */
--text-secondary: #6b6560;  /* 미디움 브라운 */
--accent: #c45a3b;          /* 테라코타 */
--border: #ddd8d0;          /* 테두리 */
```

---

## 레이아웃 시스템

### 여백 기준 (padding/margin)
```css
/* 슬라이드 전체 여백 */
padding: 48pt;

/* 섹션 간 여백 */
gap: 32pt;

/* 요소 간 여백 */
gap: 16pt;

/* 텍스트 블록 내 여백 */
gap: 8pt;
```

### 그리드 시스템
```css
/* 2단 레이아웃 */
display: grid;
grid-template-columns: 1fr 1fr;
gap: 32pt;

/* 3단 레이아웃 */
grid-template-columns: repeat(3, 1fr);

/* 비대칭 레이아웃 (40:60) */
grid-template-columns: 2fr 3fr;

/* 비대칭 레이아웃 (30:70) */
grid-template-columns: 1fr 2.3fr;
```

---

## 텍스트 사용 규칙 (CRITICAL)

### 필수 태그
```html
<!-- 모든 텍스트는 반드시 다음 태그 안에 -->
<p>, <h1>-<h6>, <ul>, <ol>, <li>

<!-- 금지 - PowerPoint에서 무시됨 -->
<div>텍스트</div>
<span>텍스트</span>
```

### 권장 사용법
```html
<!-- 좋은 예 -->
<h1 style="...">제목</h1>
<p style="...">본문 텍스트</p>
<ul>
  <li>항목 1</li>
  <li>항목 2</li>
</ul>

<!-- 나쁜 예 -->
<div style="...">텍스트 직접 입력</div>
<span>텍스트</span>
```

### DIV 요소는 배경/레이아웃용
```html
<!-- DIV는 배경색, 테두리, 레이아웃만 -->
<div style="background: #f5f5f0; padding: 24pt; border-radius: 8pt;">
  <p style="font-size: 18pt;">이 안에 텍스트</p>
</div>
```

---

## 주요 제약사항 (PowerPoint 변환 고려)

### ❌ 지원 안되는 기능
1. **CSS 그라데이션**: `linear-gradient`, `radial-gradient` 사용 금지
   - 대신: 단색 배경 (`background: #f5f5f0;`)

2. **복잡한 Flexbox/Grid**: 일부만 변환됨
   - 대신: 간단한 레이아웃 사용

3. **외부 CSS 파일**: 인라인 스타일만 지원
   - 모든 스타일을 `style="..."` 속성으로

4. **비표준 폰트**: 웹 안전 폰트만
   - Pretendard (권장), Arial, Georgia, Verdana

5. **텍스트 직접 입력**: DIV/SPAN에 텍스트 금지
   - 반드시 `<p>`, `<h1>`-`<h6>`, `<ul>`, `<ol>` 사용

### ✅ 지원되는 기능
- 단색 배경 (`background-color`)
- 테두리 (`border`, `border-radius`)
- 박스 그림자 (`box-shadow` - outer only)
- 텍스트 스타일 (`color`, `font-size`, `font-weight`, `line-height`)
- 리스트 (`<ul>`, `<ol>`, `<li>`)
- 이미지 (`<img>`)
- 테이블 (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<td>`, `<th>`)
- 차트 플레이스홀더 (`<div class="placeholder">`)

---

## 템플릿 라이브러리

다양한 슬라이드 타입의 템플릿을 제공합니다:

### 타이틀 슬라이드
- `templates/title-minimal.html` - 미니멀 스타일 (라이트 배경)
- `templates/title-dark.html` - 다크 스타일 (다크 배경)

### 콘텐츠 슬라이드
- `templates/content-2col.html` - 2단 레이아웃
- `templates/content-3col.html` - 3단 레이아웃

### 데이터 슬라이드
- `templates/data-chart.html` - 차트 중심 레이아웃 (플레이스홀더 포함)
- `templates/data-stats.html` - 통계 카드 레이아웃

### 기타
- `templates/table.html` - 테이블 슬라이드

**템플릿 사용법:**
1. 템플릿 파일을 복사하여 시작
2. 콘텐츠에 맞게 수정
3. 색상 팔레트 적용
4. 텍스트 및 데이터 교체

## 워크플로우

1. **분석**: `slide-outline.md` 읽고 콘텐츠 파악
2. **테마 결정**: 색상 팔레트, 전체적인 무드 선택
3. **템플릿 선택**: 슬라이드 타입에 맞는 템플릿 선택
4. **구조 설계**: 슬라이드별 레이아웃 타입 결정
5. **디자인 실행**: 각 슬라이드 HTML 생성 (템플릿 기반)
6. **일관성 검토**: 전체 프레젠테이션의 통일성 확인
7. **저장**: `output/slides/` 디렉토리에 파일 저장

---

## 슬라이드 파일 명명 규칙

```
output/slides/
├── slide-01-title.html       (표지)
├── slide-02-agenda.html      (목차)
├── slide-03-section.html     (섹션 구분)
├── slide-04-content.html     (내용)
├── ...
└── slide-12-conclusion.html  (마무리)
```

- 2자리 숫자 사용
- 의미 있는 접미사 추가 (title, agenda, section, content, conclusion 등)
- 특수문자, 공백 사용 금지

---

## 디자인 품질 체크리스트

슬라이드 디자인 후 반드시 확인:

- [ ] 모든 텍스트가 `<p>`, `<h1>`-`<h6>`, `<ul>`, `<ol>` 태그 안에 있는가?
- [ ] `<div>`에 텍스트를 직접 입력하지 않았는가?
- [ ] CSS 그라데이션 대신 단색 배경을 사용했는가?
- [ ] Pretendard 웹폰트 CDN을 `<head>`에 포함했는가?
- [ ] 슬라이드 크기가 `720pt × 405pt`인가?
- [ ] 모든 색상 코드에 `#`이 포함되어 있는가? (예: `#f5f5f0`)
- [ ] 여백이 일관성 있게 적용되었는가? (48pt, 32pt, 16pt 시스템)
- [ ] 폰트 크기가 타이포그래피 시스템을 따르는가?
- [ ] 하단 마진이 최소 0.5인치(36pt) 확보되었는가?

---

## 예제: 표지 슬라이드

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 720pt;
      height: 405pt;
      font-family: 'Pretendard', -apple-system, sans-serif;
      background: #f5f5f0;
      padding: 48pt;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div>
    <p style="font-size: 10pt; font-weight: 600; color: #666;">PRESENTATION</p>
  </div>

  <div>
    <h1 style="font-size: 84pt; font-weight: 700; color: #1a1a1a; letter-spacing: -0.02em; line-height: 1.1;">
      Business Deck
    </h1>
    <p style="font-size: 18pt; color: #666; margin-top: 16pt;">
      Presented by Luna Martinez
    </p>
  </div>

  <div style="display: flex; gap: 48pt;">
    <div>
      <p style="font-size: 10pt; color: #999; margin-bottom: 4pt;">Date</p>
      <p style="font-size: 13pt; font-weight: 500; color: #1a1a1a;">March 2025</p>
    </div>
    <div>
      <p style="font-size: 10pt; color: #999; margin-bottom: 4pt;">Website</p>
      <p style="font-size: 13pt; font-weight: 500; color: #1a1a1a;">www.company.com</p>
    </div>
  </div>
</body>
</html>
```

---

## 예제: 콘텐츠 슬라이드

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 720pt;
      height: 405pt;
      font-family: 'Pretendard', -apple-system, sans-serif;
      background: #ffffff;
      padding: 48pt;
    }
  </style>
</head>
<body>
  <div style="margin-bottom: 32pt;">
    <h2 style="font-size: 36pt; font-weight: 700; color: #1a1a1a;">Main Topic</h2>
  </div>

  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32pt;">
    <div>
      <h3 style="font-size: 20pt; font-weight: 600; color: #1a1a1a; margin-bottom: 12pt;">Key Point One</h3>
      <p style="font-size: 16pt; color: #666; line-height: 1.7;">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
    </div>
    <div>
      <h3 style="font-size: 20pt; font-weight: 600; color: #1a1a1a; margin-bottom: 12pt;">Key Point Two</h3>
      <p style="font-size: 16pt; color: #666; line-height: 1.7;">
        Sed do eiusmod tempor incididunt ut labore.
      </p>
    </div>
  </div>

  <div style="margin-top: 40pt;">
    <p style="font-size: 11pt; color: #999;">© 2025 Company Name</p>
  </div>
</body>
</html>
```

---

## 차트 플레이스홀더 사용법

HTML 슬라이드에서 차트를 삽입하려면 플레이스홀더를 사용합니다:

```html
<div class="placeholder" id="chart-1" style="width: 500pt; height: 280pt; background: #f5f5f0; border: 1pt dashed #ccc; border-radius: 4pt;">
  <!-- 차트가 여기에 자동으로 삽입됩니다 -->
  <p style="font-size: 12pt; color: #999; text-align: center; margin-top: 120pt;">차트 영역</p>
</div>
```

**중요 사항:**
- `class="placeholder"` 필수
- `id` 속성 필수 (차트 데이터와 매칭)
- `slide-outline.md`에 차트 데이터 정의 필요
- 플레이스홀더 크기는 차트 크기를 결정

**차트 데이터는 `slide-outline.md`에 정의:**
```json
{
  "chart-1": {
    "type": "bar",
    "title": "시장 성장률",
    "labels": ["2021", "2022", "2023", "2024", "2025"],
    "series": [
      {
        "name": "Market Size",
        "values": [10, 15, 22, 30, 37]
      }
    ],
    "colors": ["0088CC"],
    "showTitle": true,
    "showLegend": true
  }
}
```

## 테이블 사용법

HTML 테이블은 자동으로 PPTX 테이블로 변환됩니다:

```html
<table style="width: 100%; border-collapse: collapse; font-size: 14pt;">
  <thead>
    <tr>
      <th style="background: #1a1a1a; color: #fff; padding: 12pt; text-align: left;">항목</th>
      <th style="background: #1a1a1a; color: #fff; padding: 12pt; text-align: right;">값</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 12pt; border-bottom: 1pt solid #ddd;">항목 1</td>
      <td style="padding: 12pt; border-bottom: 1pt solid #ddd; text-align: right;">100</td>
    </tr>
    <tr>
      <td style="padding: 12pt; border-bottom: 1pt solid #ddd;">항목 2</td>
      <td style="padding: 12pt; border-bottom: 1pt solid #ddd; text-align: right;">200</td>
    </tr>
  </tbody>
</table>
```

## 아이콘 및 그래픽 요소

### Unicode 아이콘 사용

```html
<p style="font-size: 24pt;">
  ✓ 완료된 작업
  → 다음 단계
  ⚠ 주의사항
  ℹ 정보
  ✗ 취소
</p>
```

### SVG 아이콘 (이미지로 변환)

1. SVG 파일을 PNG로 변환 (Sharp 사용)
2. `<img>` 태그로 삽입:

```html
<img src="icon-check.png" style="width: 24pt; height: 24pt;" alt="Check">
```

### 이모지 사용

```html
<p style="font-size: 32pt;">🚀 빠른 성장</p>
<p style="font-size: 32pt;">📊 데이터 분석</p>
<p style="font-size: 32pt;">💡 아이디어</p>
```

## 팁 & 트릭

### 색상 일관성
프레젠테이션 전체에서 동일한 색상 코드를 사용하세요:
- Primary: `#1a1a1a`
- Secondary: `#666666`
- Light: `#999999`
- Background: `#f5f5f0` 또는 `#ffffff`

### 여백 리듬
일관된 여백 시스템을 유지하세요:
- 48pt: 슬라이드 padding
- 32pt: 섹션 간 gap
- 16pt: 요소 간 gap
- 8pt: 텍스트 내부 gap

### 폰트 크기 조화
한 슬라이드 내에서 폰트 크기 단계를 3-4개로 제한:
- 예: 36pt (제목) → 20pt (부제목) → 16pt (본문) → 11pt (캡션)

---

## 출력

슬라이드 HTML 파일을 `output/slides/` 디렉토리에 생성합니다.
각 파일은 독립적으로 브라우저에서 열어 미리보기할 수 있으며,
pptx-skill을 통해 PowerPoint로 변환할 수 있습니다.
