---
name: pptx-skill
description: HTML을 PowerPoint 형식으로 변환하고 PPTX 파일을 생성하는 스킬
license: Proprietary
---

# PPTX Skill

HTML 슬라이드를 PowerPoint (.pptx) 형식으로 변환하는 스킬입니다.

## 핵심 기능

1. **프레젠테이션 생성**: HTML에서 PPTX 변환
2. **정교한 검증**: 40+ 검증 체크로 품질 보증
3. **완벽한 레이아웃**: 정확한 위치와 크기 변환

## 워크플로우

### HTML to PPTX 변환

1. **HTML 슬라이드 준비**
   - 크기: 720pt × 405pt (16:9)
   - 지원 태그만 사용
   - 웹 안전 폰트

2. **변환 실행**
   ```bash
   npm run html2pptx -- --input output/slides/ --output output/presentation.pptx
   ```
   
   또는 차트 데이터 파일이 있는 경우:
   ```bash
   npm run html2pptx -- --input output/slides/ --output output/presentation.pptx --charts output/charts.json
   ```
   
   또는 slide-outline.md에서 차트 데이터 추출:
   ```bash
   npm run html2pptx -- --input output/slides/ --output output/presentation.pptx --outline output/slide-outline.md
   ```

3. **결과 확인**
   - PowerPoint에서 파일 열어 검증

## 기술 사양

### 슬라이드 크기
- Width: 720pt (10 inches)
- Height: 405pt (5.625 inches)
- Ratio: 16:9

### 지원 HTML 요소

**텍스트**:
- `<p>`, `<h1>`-`<h6>`: 텍스트 블록
- `<b>`, `<i>`, `<u>`: 인라인 포맷팅
- `<span>`: 색상, 폰트 스타일 (인라인만)

**리스트**:
- `<ul>`, `<ol>`, `<li>`: 글머리 기호 목록

**레이아웃**:
- `<div>`: 배경, 테두리, 그림자
- `<div class="placeholder">`: 차트 플레이스홀더

**이미지**:
- `<img>`: 이미지 삽입

**테이블**:
- `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<td>`, `<th>`: 테이블

**차트**:
- 플레이스홀더를 통해 차트 삽입 (자동 생성)

### 지원 CSS 스타일

**Div 스타일**:
- `background-color`: 배경색 (solid only)
- `border`, `border-*`: 테두리 (uniform or partial)
- `border-radius`: 모서리 둥글기
- `box-shadow`: 그림자 효과 (outer only)

**텍스트 스타일**:
- `color`: 텍스트 색상
- `font-size`, `font-family`, `font-weight`
- `line-height`, `letter-spacing`
- `text-align`, `text-transform`

**고급 스타일**:
- `transform: rotate()`: 텍스트 회전
- `writing-mode`: 세로 텍스트

### 제약사항

- ❌ CSS 그래디언트 (linear-gradient, radial-gradient)
- ❌ 외부 CSS 파일
- ❌ 비 웹 안전 폰트
- ❌ 인셋 박스 그림자 (inset box-shadow)
- ✅ 인라인 스타일만
- ✅ 웹 안전 폰트 (Arial, Georgia, Verdana, Times New Roman, Courier New, Pretendard)

## 검증 시스템

html2pptx.js는 **40+ 검증 체크**를 수행합니다:

### 1. 디멘션 검증
- HTML body 크기가 프레젠테이션 레이아웃과 일치하는지 확인
- 오버플로우 감지 (content가 720pt × 405pt를 초과하는 경우)
- 하단 마진 체크 (최소 0.5인치 = 36pt)

### 2. 구조 검증
- 텍스트가 올바른 태그에 있는지 (`<p>`, `<h1>`-`<h6>`, `<ul>`, `<ol>`)
- DIV에 직접 텍스트가 있는지
- 인라인 요소에 margin이 있는지

### 3. 스타일 검증
- CSS 그래디언트 사용 여부
- 지원되지 않는 배경 이미지
- 텍스트 요소에 배경/테두리/그림자 사용 여부

### 4. 플레이스홀더 검증
- 플레이스홀더 크기가 0이 아닌지
- 올바른 ID가 있는지

## 스크립트

### html2pptx.js

HTML 파일을 PowerPoint로 변환하는 메인 스크립트

**의존성**:
- playwright: HTML 렌더링 및 파싱
- sharp: 이미지 처리

**사용법**:
```bash
node .claude/skills/pptx-skill/scripts/html2pptx.js \
  --input <슬라이드 디렉토리> \
  --output <출력 파일.pptx>
```

**처리 과정**:
1. Playwright로 HTML 렌더링
2. Body dimensions 및 오버플로우 검증
3. 프레젠테이션 레이아웃과 크기 일치 확인
4. 요소별로 파싱:
   - 텍스트 요소 (p, h1-h6, ul, ol)
   - 인라인 포맷팅 (b, i, u, span)
   - DIV 배경/테두리/그림자
   - 이미지
   - CSS transforms (rotation)
   - Box shadows
5. PptxGenJS API로 슬라이드 생성
6. 검증 에러가 있으면 상세한 에러 메시지와 함께 실패
7. PPTX 파일 저장

### 핵심 함수

**getBodyDimensions(page)**
- 뷰포트 크기 및 스크롤 크기 추출
- 오버플로우 계산 (horizontal/vertical)
- 오버플로우 발견 시 에러 메시지 생성

**validateDimensions(bodyDimensions, pres)**
- HTML 크기와 프레젠테이션 레이아웃 크기 비교
- 0.1인치 이상 차이나면 에러

**validateTextBoxPosition(slideData, bodyDimensions)**
- 텍스트 요소가 하단에서 최소 0.5인치 떨어져 있는지 확인
- 위반 시 텍스트 일부와 함께 에러 메시지 출력

**extractSlideData(page)**
- 브라우저에서 실행되는 메인 파싱 함수
- 모든 요소 순회하며 데이터 추출
- 40+ 검증 수행
- 색상, 폰트, 위치, 크기 추출
- 인라인 포맷팅 파싱
- CSS transforms 처리

**parseInlineFormatting(element, baseOptions, runs, baseTextTransform)**
- Nested spans, bold, italic, underline 처리
- 텍스트 변환 (uppercase, lowercase, capitalize)
- 색상, 폰트 크기 상속
- 인라인 요소의 margin 검증

**parseBoxShadow(boxShadow)**
- CSS box-shadow를 PptxGenJS shadow 속성으로 변환
- Offset X/Y를 angle과 distance로 변환
- Blur, color, opacity 추출
- Inset shadow는 무시 (PowerPoint 미지원)

**getRotation(transform, writingMode)**
- CSS transform rotate() 추출
- writing-mode 처리 (vertical-rl = 90°, vertical-lr = 270°)
- Matrix transform 파싱
- 0-359° 범위로 정규화

**addBackground(slideData, targetSlide, tmpDir)**
- 배경 이미지 또는 색상 적용

**addElements(slideData, targetSlide, pres)**
- 모든 요소를 슬라이드에 추가
- 이미지, 텍스트, 리스트, 도형, 선
- 싱글라인 텍스트는 2% 너비 증가 (align에 따라)
- Rotation, transparency 적용

## PptxGenJS API 레퍼런스

자세한 API 사용법은 `references/pptx-api.md` 참조

**기본 사용 예제**:
```javascript
const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_16x9';

const slide = pptx.addSlide();
slide.background = { color: '003366' };

slide.addText('Title', {
  x: 0.5, y: 0.5, w: 9, h: 1,
  fontSize: 42, bold: true, fontFace: 'Arial', color: 'FFFFFF'
});

slide.addText([
  { text: 'Point 1', options: { bullet: true } },
  { text: 'Point 2', options: { bullet: true } }
], {
  x: 0.5, y: 2, w: 9, h: 3,
  fontSize: 20, fontFace: 'Arial'
});

await pptx.writeFile({ fileName: 'presentation.pptx' });
```

## 색상 사용 주의사항

**중요**: PptxGenJS는 색상 코드에 `#` 접두사를 사용하지 않습니다!

- ✅ 올바름: `color: '003366'`
- ❌ 잘못됨: `color: '#003366'`

HTML에서는 `#`을 포함하지만, html2pptx.js가 자동으로 제거합니다.

## 폰트 처리

**웹 안전 폰트 매핑**:
- Pretendard → Arial (PowerPoint에서)
- Helvetica → Arial
- Times → Times New Roman
- Courier → Courier New
- 기타 → Arial (기본값)

**싱글 웨이트 폰트**:
- Impact: bold 적용 안 함 (faux bold 방지)

## 단위 변환

- **PT_PER_PX**: 0.75 (1px = 0.75pt)
- **PX_PER_IN**: 96 (1inch = 96px)
- **EMU_PER_IN**: 914400 (1inch = 914400 EMU)

## 출력

변환 완료 후:
- **파일**: `output/presentation.pptx`
- **로그**: 변환 과정 및 경고/에러
- **메타데이터**: 슬라이드 수, 크기, 폰트 정보

```
✓ Conversion complete
  - Input: output/slides/ (12 files)
  - Output: output/presentation.pptx
  - Slides: 12
  - Dimensions: 720pt × 405pt (16:9)
  - Fonts: Arial, Georgia
  - Size: 2.3 MB
```

## 품질 보증

변환 후 확인:
1. PowerPoint/Keynote에서 파일 열기
2. 모든 슬라이드 정상 렌더링 확인
3. 폰트 및 색상 일치 확인
4. 레이아웃 일관성 확인
5. 텍스트 가독성 확인

## 트러블슈팅

### 문제: HTML content overflows body
**원인**: 콘텐츠가 720pt × 405pt를 초과
**해결**:
- padding 포함한 전체 크기 확인
- 폰트 크기 줄이기
- 여백 조정
- 하단 마진 최소 0.5인치 확보

### 문제: 텍스트가 PowerPoint에서 안 보임
**원인**: DIV에 직접 텍스트 입력
**해결**: `<div><p>텍스트</p></div>` 형태로 수정

### 문제: 배경/테두리/그림자 안 보임
**원인**: 텍스트 요소에 적용
**해결**: DIV에만 적용

### 문제: CSS gradients are not supported
**원인**: linear-gradient 또는 radial-gradient 사용
**해결**: 단색 background-color 사용

### 문제: Multiple validation errors found
**원인**: 여러 검증 실패
**해결**: 에러 메시지를 하나씩 확인하고 수정

### 문제: DIV element contains unwrapped text
**원인**: `<div>텍스트</div>` 형태
**해결**: `<div><p>텍스트</p></div>` 형태로 수정

## 검증 에러 예시

```
Multiple validation errors found:
  1. HTML content overflows body by 15.0pt vertically (Remember: leave 0.5" margin at bottom of slide)
  2. Text box "AI trends 2025에 대한..." ends too close to bottom edge (0.32" from bottom, minimum 0.50" required)
  3. DIV element contains unwrapped text "Welcome to our presentation". All text must be wrapped in <p>, <h1>-<h6>, <ul>, or <ol> tags to appear in PowerPoint.
  4. CSS gradients are not supported. Use Sharp to rasterize gradients as PNG images first
```

## 고급 기능

### Partial Borders
Uniform하지 않은 테두리는 line 객체로 렌더링:
```html
<div style="border-top: 2pt solid #000; border-left: 1pt solid #999;">
```
→ 상단과 좌측에 각각 다른 두께의 선 생성

### Text Rotation
```html
<p style="transform: rotate(45deg);">Rotated text</p>
<p style="writing-mode: vertical-rl;">세로 텍스트</p>
```

### Box Shadow
```html
<div style="box-shadow: 2px 2px 8px rgba(0,0,0,0.3);">
  <p>그림자 있는 박스</p>
</div>
```

### Inline Formatting
```html
<p>
  This is <b>bold</b>, <i>italic</i>, and <u>underlined</u> text.
  <span style="color: #ff0000;">Red text</span> is also supported.
</p>
```

## 참고 자료

- PptxGenJS 공식 문서: https://gitbrent.github.io/PptxGenJS/
- Playwright 공식 문서: https://playwright.dev/
- `.claude/skills/pptx-skill/references/pptx-api.md`: 상세 API 레퍼런스

---

**변환 전 체크리스트**:
- [ ] 모든 텍스트가 `<p>`, `<h1>`-`<h6>`, `<ul>`, `<ol>` 안에 있는가?
- [ ] CSS 그래디언트를 사용하지 않았는가?
- [ ] 슬라이드 크기가 720pt × 405pt인가?
- [ ] 하단 마진이 최소 36pt인가?
- [ ] Pretendard CDN이 포함되어 있는가?
