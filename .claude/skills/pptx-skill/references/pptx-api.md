# PptxGenJS API 레퍼런스

PptxGenJS를 사용한 PowerPoint 생성 참고 자료입니다.

## 기본 사용법

```javascript
import PptxGenJS from 'pptxgenjs';

// 프레젠테이션 초기화
const pptx = new PptxGenJS();

// 레이아웃 설정
pptx.layout = 'LAYOUT_16x9';  // 16:9 비율

// 슬라이드 추가
const slide = pptx.addSlide();

// 파일 저장
await pptx.writeFile({ fileName: 'presentation.pptx' });
```

## 슬라이드 관리

### 슬라이드 추가
```javascript
const slide1 = pptx.addSlide();
const slide2 = pptx.addSlide();
```

### 슬라이드 배경
```javascript
// 단색 배경
slide.background = { color: '003366' };

// 이미지 배경
slide.background = { path: 'background.jpg' };
```

## 텍스트

### 기본 텍스트
```javascript
slide.addText('Hello World', {
  x: 0.5,        // 인치 단위
  y: 0.5,
  w: 9,
  h: 1,
  fontSize: 24,
  fontFace: 'Arial',
  color: '000000',
  bold: true
});
```

### 텍스트 옵션
- `x`, `y`: 위치 (인치)
- `w`, `h`: 크기 (인치)
- `fontSize`: 폰트 크기 (pt)
- `fontFace`: 폰트 이름
- `color`: 텍스트 색상 (# 제외)
- `bold`: 굵게 (true/false)
- `italic`: 기울임 (true/false)
- `underline`: 밑줄 (true/false)
- `align`: 정렬 ('left', 'center', 'right')
- `valign`: 수직 정렬 ('top', 'middle', 'bottom')

### 글머리 기호
```javascript
slide.addText([
  { text: 'Point 1', options: { bullet: true } },
  { text: 'Point 2', options: { bullet: true } },
  { text: 'Point 3', options: { bullet: true } }
], {
  x: 0.5, y: 2, w: 9, h: 3,
  fontSize: 20
});
```

### 번호 매기기
```javascript
slide.addText([
  { text: 'First', options: { bullet: { code: '1.' } } },
  { text: 'Second', options: { bullet: { code: '2.' } } },
  { text: 'Third', options: { bullet: { code: '3.' } } }
], {
  x: 0.5, y: 2, w: 9, h: 3
});
```

## 도형

### 사각형
```javascript
slide.addShape('rect', {
  x: 1, y: 1, w: 3, h: 2,
  fill: { color: 'FF0000' },
  line: { color: '000000', width: 1 }
});
```

### 원형
```javascript
slide.addShape('ellipse', {
  x: 5, y: 1, w: 2, h: 2,
  fill: { color: '00FF00' }
});
```

### 도형 옵션
- `fill`: 채우기 색상 `{ color: 'RRGGBB' }`
- `line`: 테두리 `{ color: 'RRGGBB', width: 1 }`
- `rectRadius`: 모서리 둥글기 (사각형만)

## 이미지

### 이미지 추가
```javascript
slide.addImage({
  path: 'image.png',
  x: 1, y: 1, w: 5, h: 3
});
```

### URL 이미지
```javascript
slide.addImage({
  data: 'https://example.com/image.jpg',
  x: 1, y: 1, w: 5, h: 3
});
```

## 표 (Table)

```javascript
const rows = [
  [{ text: 'Header 1' }, { text: 'Header 2' }, { text: 'Header 3' }],
  [{ text: 'Row 1, Col 1' }, { text: 'Row 1, Col 2' }, { text: 'Row 1, Col 3' }],
  [{ text: 'Row 2, Col 1' }, { text: 'Row 2, Col 2' }, { text: 'Row 2, Col 3' }]
];

slide.addTable(rows, {
  x: 0.5, y: 1, w: 9, h: 3,
  fontSize: 16,
  border: { pt: 1, color: '000000' },
  fill: { color: 'F7F7F7' }
});
```

## 차트

### 막대 차트
```javascript
const chartData = [
  {
    name: 'Series 1',
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    values: [10, 20, 30, 40]
  }
];

slide.addChart(pptx.ChartType.bar, chartData, {
  x: 1, y: 1, w: 8, h: 4,
  chartColors: ['0088CC'],
  showTitle: true,
  title: 'Quarterly Results'
});
```

### 차트 타입
- `pptx.ChartType.bar`: 막대 차트
- `pptx.ChartType.line`: 선 그래프
- `pptx.ChartType.pie`: 원 그래프
- `pptx.ChartType.area`: 영역 차트

## 색상 사용

**중요**: PptxGenJS는 색상 코드에 `#` 접두사를 사용하지 않습니다!

```javascript
// ✅ 올바른 사용
slide.background = { color: '003366' };
slide.addText('Text', { color: 'FFFFFF' });

// ❌ 잘못된 사용
slide.background = { color: '#003366' };  // 작동하지 않음!
```

## 단위 변환

### 픽셀 to 인치
```javascript
const inches = pixels / 96;
```

### 포인트 to 인치
```javascript
const inches = points / 72;
```

### 슬라이드 크기 (16:9)
- Width: 10 inches (720pt)
- Height: 5.625 inches (405pt)

## 완전한 예제

```javascript
import PptxGenJS from 'pptxgenjs';

async function createPresentation() {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';

  // 슬라이드 1: 타이틀
  const slide1 = pptx.addSlide();
  slide1.background = { color: '003366' };
  slide1.addText('My Presentation', {
    x: 0.5, y: 1.5, w: 9, h: 1,
    fontSize: 48, bold: true, color: 'FFFFFF', align: 'center'
  });
  slide1.addText('Subtitle Here', {
    x: 0.5, y: 2.5, w: 9, h: 0.5,
    fontSize: 24, color: 'CCCCCC', align: 'center'
  });

  // 슬라이드 2: 콘텐츠
  const slide2 = pptx.addSlide();
  slide2.addText('Main Points', {
    x: 0.5, y: 0.5, w: 9, h: 0.5,
    fontSize: 32, bold: true, color: '003366'
  });
  slide2.addText([
    { text: 'First important point', options: { bullet: true } },
    { text: 'Second important point', options: { bullet: true } },
    { text: 'Third important point', options: { bullet: true } }
  ], {
    x: 0.5, y: 1.5, w: 9, h: 3,
    fontSize: 20, color: '000000'
  });

  // 저장
  await pptx.writeFile({ fileName: 'output/presentation.pptx' });
  console.log('✓ Presentation created!');
}

createPresentation();
```

## 참고 자료

- 공식 문서: https://gitbrent.github.io/PptxGenJS/
- GitHub: https://github.com/gitbrent/PptxGenJS
- API Docs: https://gitbrent.github.io/PptxGenJS/docs/api.html
