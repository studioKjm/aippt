---
name: frontend-design
description: Create distinctive, production-grade presentation slides with high design quality
license: Proprietary
---

# Frontend Design Skill (Presentation Mode)

프레젠테이션용 HTML 슬라이드를 디자인하는 스킬입니다. 제네릭 AI 디자인을 피하고, 미려하고 전문적인 슬라이드를 생성합니다.

## Design Thinking for Presentations

**핵심 원칙**: 단순함 속의 차별화, 명확한 메시지 전달

### 1. 목적과 대상 파악
- 프레젠테이션의 목표는 무엇인가?
- 청중은 누구인가? (경영진, 기술팀, 투자자 등)
- 어떤 인상을 남기고 싶은가?

### 2. 미적 방향성 선택

**Corporate/Professional** (기본):
- 신뢰감 있는 색상 (Navy, Gray, Blue)
- 명확한 시각 계층
- 데이터 중심 레이아웃
- 깔끔하고 정돈된 느낌

**Modern/Tech**:
- 대담한 타이포그래피
- 비대칭 레이아웃
- 생동감 있는 색상
- 미니멀하지만 임팩트 있는 디자인

### 3. 차별화 요소
- 흔한 폰트 (Inter, Roboto, Arial) 대신 **Pretendard** 사용
- 제네릭한 템플릿 회피
- 의미 있는 여백과 공간 활용

## 프레젠테이션 슬라이드 사양

### 슬라이드 크기
- **Width**: 720pt (10 inches)
- **Height**: 405pt (5.625 inches)
- **Aspect Ratio**: 16:9

### 필수 설정
모든 HTML 슬라이드는 다음 구조를 따라야 합니다:

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <style>
    body {
      width: 720pt;
      height: 405pt;
      margin: 0;
      padding: 0;
      font-family: 'Pretendard', -apple-system, sans-serif;
    }
  </style>
</head>
<body>
  <!-- 슬라이드 콘텐츠 -->
</body>
</html>
```

## 폰트 시스템

### Pretendard 폰트 (필수)
- **CDN**: `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css`
- **장점**: 한글+영어 모두 아름답게 렌더링
- **가중치**: 100 (Thin) ~ 900 (Black) 지원

### 폰트 크기 가이드
```css
/* 제목 */
h1 { font-size: 42pt; font-weight: 700; }
h2 { font-size: 36pt; font-weight: 600; }

/* 본문 */
p { font-size: 20pt; font-weight: 400; line-height: 1.6; }

/* 강조 */
.highlight { font-weight: 600; }
.caption { font-size: 16pt; font-weight: 400; }
```

## 색상 팔레트

### Corporate/Professional (기본)
```css
:root {
  --primary: #003366;      /* Navy - 주요 제목 */
  --secondary: #5a5a5a;    /* Gray - 본문 */
  --accent: #0078d4;       /* Blue - 강조, 데이터 */
  --highlight: #00bcd4;    /* Teal - 하이라이트 */
  --background: #ffffff;   /* White - 배경 */
  --light-bg: #f5f5f5;     /* Light Gray - 섹션 배경 */
}
```

### Modern/Tech
```css
:root {
  --primary: #1a1a2e;      /* Dark Navy */
  --secondary: #16213e;    /* Deep Blue */
  --accent: #0f3460;       /* Royal Blue */
  --highlight: #e94560;    /* Coral Red */
  --background: #ffffff;
}
```

## 레이아웃 패턴

### 1. 타이틀 슬라이드
```html
<div style="width: 720pt; height: 405pt; background: var(--primary);
            display: flex; flex-direction: column; justify-content: center;
            align-items: center; padding: 60pt;">
  <h1 style="font-size: 48pt; color: white; margin: 0; font-weight: 700;">
    메인 제목
  </h1>
  <p style="font-size: 24pt; color: var(--highlight); margin-top: 20pt;">
    부제목 또는 설명
  </p>
</div>
```

### 2. 콘텐츠 슬라이드
```html
<div style="padding: 50pt 60pt; background: white;">
  <h2 style="color: var(--primary); margin-bottom: 30pt;">섹션 제목</h2>
  <ul style="font-size: 20pt; line-height: 1.8; color: var(--secondary);">
    <li style="margin-bottom: 12pt;">핵심 포인트 1</li>
    <li style="margin-bottom: 12pt;">핵심 포인트 2</li>
    <li style="margin-bottom: 12pt;">핵심 포인트 3</li>
  </ul>
</div>
```

### 3. 데이터 강조 슬라이드
```html
<div style="padding: 50pt 60pt;">
  <h2 style="color: var(--primary); margin-bottom: 25pt;">데이터 제목</h2>
  <div style="display: flex; gap: 30pt;">
    <div style="flex: 1; padding: 25pt; background: var(--light-bg);
                border-left: 4pt solid var(--accent);">
      <p style="font-size: 48pt; color: var(--accent); font-weight: 700; margin: 0;">
        85%
      </p>
      <p style="font-size: 18pt; color: var(--secondary); margin-top: 10pt;">
        기업 AI 도입률
      </p>
    </div>
    <!-- 추가 데이터 카드 -->
  </div>
</div>
```

## 타이포그래피 가이드

### 계층 구조
```css
/* Level 1: 슬라이드 제목 */
.slide-title {
  font-size: 42pt;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 30pt;
  line-height: 1.2;
}

/* Level 2: 섹션 제목 */
.section-title {
  font-size: 28pt;
  font-weight: 600;
  color: var(--primary);
  margin-bottom: 20pt;
}

/* Level 3: 본문 */
.body-text {
  font-size: 20pt;
  font-weight: 400;
  color: var(--secondary);
  line-height: 1.6;
}

/* Level 4: 캡션/주석 */
.caption {
  font-size: 16pt;
  font-weight: 400;
  color: #999;
  font-style: italic;
}
```

### 강조 기법
```html
<!-- 숫자 강조 -->
<span style="font-size: 36pt; font-weight: 700; color: var(--accent);">
  $37B
</span>

<!-- 키워드 강조 -->
<b style="color: var(--accent); font-weight: 600;">Agentic AI</b>

<!-- 인용 -->
<p style="font-size: 22pt; font-style: italic; color: var(--secondary);
           border-left: 3pt solid var(--accent); padding-left: 20pt;">
  "2025년은 AI가 행동으로 전환된 해"
</p>
```

## 지원 HTML 요소

### 텍스트
- `<p>`, `<h1>` ~ `<h6>`: 텍스트 블록
- `<b>`, `<strong>`: 굵게
- `<i>`, `<em>`: 기울임
- `<u>`: 밑줄
- `<span>`: 인라인 스타일

### 리스트
- `<ul>`, `<ol>`: 목록
- `<li>`: 목록 항목

### 레이아웃
- `<div>`: 컨테이너, 배경, 레이아웃

## 지원 CSS 스타일

### Div 스타일
- `background-color`: 배경색
- `border`, `border-left/right/top/bottom`: 테두리
- `border-radius`: 모서리 둥글기
- `box-shadow`: 그림자
- `padding`, `margin`: 여백

### 텍스트 스타일
- `color`: 텍스트 색상
- `font-size`: 폰트 크기 (pt 단위)
- `font-family`: 폰트 (Pretendard 필수)
- `font-weight`: 폰트 굵기 (400, 600, 700)
- `line-height`: 줄 간격
- `text-align`: 정렬 (left, center, right)

## 제약사항

### ❌ 지원하지 않음
- CSS 그래디언트 (`linear-gradient`, `radial-gradient`)
  → 단색 배경 사용
- 외부 CSS 파일
  → 인라인 스타일만 사용
- Flexbox 고급 기능 (justify-content, align-items는 제한적)
  → 단순한 레이아웃 사용
- CSS Transform (회전, 크기 조정)
  → 기본 레이아웃만 사용

### ✅ 권장사항
- 인라인 스타일 사용
- Pretendard 폰트 사용
- pt 단위 사용 (px 대신)
- 명확한 색상 값 (#RRGGBB)

## 한글+영어 혼용 가이드

### 폰트 설정
```css
body {
  font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

### 혼용 예시
```html
<h1>AI Trends 2025<br>인공지능 트렌드</h1>
<p><b>Agentic AI</b>는 2025년 가장 주목받는 기술입니다.</p>
<li><b>85%</b>의 기업이 AI 에이전트를 도입했습니다</li>
```

## 슬라이드 템플릿

### 타이틀 슬라이드
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <style>
    body {
      width: 720pt;
      height: 405pt;
      margin: 0;
      padding: 0;
      background: #003366;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      font-family: 'Pretendard', sans-serif;
    }
  </style>
</head>
<body>
  <h1 style="font-size: 52pt; color: white; margin: 0; font-weight: 700; text-align: center;">
    AI Trends 2025
  </h1>
  <p style="font-size: 28pt; color: #00bcd4; margin-top: 20pt; font-weight: 500; text-align: center;">
    인공지능이 행동으로 전환된 해
  </p>
</body>
</html>
```

## 출력

HTML 파일을 `output/slides/` 디렉토리에 생성:
- `slide-01-title.html`
- `slide-02-agenda.html`
- `slide-03-content.html`
- ...

## 품질 기준

- ✅ Pretendard 폰트 사용
- ✅ 720pt × 405pt 크기 준수
- ✅ 인라인 스타일만 사용
- ✅ 명확한 시각 계층
- ✅ 한글+영어 가독성
- ✅ 슬라이드당 3-5개 핵심 포인트
- ✅ 넉넉한 여백 (최소 40pt padding)
