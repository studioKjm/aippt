# Enhanced Design Skill (VC IR 특화)

VC 투자 유치용 IR 발표자료 디자인 스킬

## 핵심 원칙

### VC IR 디자인 3대 원칙
1. **Data-Driven**: 모든 주장을 데이터와 비주얼로 뒷받침
2. **Professional**: 신뢰감을 주는 전문적 디자인
3. **Clear**: 복잡한 내용을 단순하고 명확하게

## 색상 팔레트

### CoinSir 전용 색상
```css
/* Primary Colors */
--primary-blue: #0066CC;      /* 신뢰감, 기술력 */
--primary-green: #00CC88;     /* 성장, 기회 */
--accent-orange: #FF6B35;     /* 급등락, 긴급성 */

/* Background */
--bg-white: #FFFFFF;
--bg-light-gray: #F5F5F5;
--bg-dark: #1A1A1A;

/* Text */
--text-dark: #1A1A1A;
--text-gray: #666666;
--text-light: #999999;

/* Status Colors */
--success: #00AA44;
--warning: #FFAA00;
--error: #FF3333;
--info: #0088CC;
```

### 색상 사용 가이드
- **타이틀 슬라이드**: Primary Blue 배경 + White 텍스트
- **문제 정의**: Accent Orange 강조
- **솔루션**: Primary Green 강조
- **데이터**: Primary Blue 차트
- **경쟁사**: Gray 톤 + Primary Blue 강조

## 타이포그래피

### 폰트 시스템
```css
/* 한글 */
font-family: 'Pretendard', -apple-system, sans-serif;

/* 영문/숫자 */
font-family: 'Inter', 'Pretendard', sans-serif;
```

### 폰트 크기
```
타이틀 슬라이드 제목: 60pt, Bold
타이틀 슬라이드 부제: 28pt, Regular
섹션 제목: 42pt, Bold
슬라이드 제목: 32pt, Bold
본문 텍스트: 20pt, Regular
캡션/주석: 14pt, Regular
데이터 레이블: 16pt, Medium
```

## 레이아웃 템플릿

### 1. 타이틀 슬라이드
```
┌────────────────────────────────────────┐
│                                        │
│                                        │
│           [큰 제목]                     │
│         [부제/태그라인]                  │
│                                        │
│                                        │
└────────────────────────────────────────┘

배경: Primary Blue (#0066CC)
제목: White, 60pt, Bold, Center
부제: Light Gray (#CCCCCC), 28pt, Center
```

### 2. 문제 정의 (2단 이미지)
```
┌────────────────────────────────────────┐
│ [제목]                                  │
│                                        │
│  ┌──────────┐    ┌──────────┐         │
│  │ 이미지 1  │    │ 이미지 2  │         │
│  │          │    │          │         │
│  └──────────┘    └──────────┘         │
│   [캡션 1]        [캡션 2]             │
│                                        │
│  [핵심 메시지 - 강조]                   │
└────────────────────────────────────────┘

제목: 32pt, Bold, Primary Blue
이미지: 각 4" x 3"
캡션: 14pt, Gray, Center
핵심 메시지: 18pt, Bold, Accent Orange, Center
```

### 3. 솔루션 (전체 화면 이미지)
```
┌────────────────────────────────────────┐
│ [제목]                                  │
│                                        │
│  ┌──────────────────────────────┐     │
│  │                              │     │
│  │      전체 화면 이미지          │     │
│  │                              │     │
│  └──────────────────────────────┘     │
│                                        │
└────────────────────────────────────────┘

제목: 32pt, Bold, Primary Blue
이미지: 9" x 4.3" (거의 전체 화면)
하이라이트 박스: Red, 70% Transparency
```

### 4. 데이터 슬라이드 (차트)
```
┌────────────────────────────────────────┐
│ [제목]                                  │
│                                        │
│  ┌──────────────────────────────┐     │
│  │                              │     │
│  │         차트/그래프            │     │
│  │                              │     │
│  └──────────────────────────────┘     │
│                                        │
│  • 핵심 인사이트 1                      │
│  • 핵심 인사이트 2                      │
└────────────────────────────────────────┘

제목: 32pt, Bold, Primary Blue
차트: Primary Blue + Primary Green
인사이트: 18pt, Bullet points
```

### 5. 경쟁사 비교 (상하 2단)
```
┌────────────────────────────────────────┐
│ [제목]                                  │
│                                        │
│  ┌──────────────────────────────┐     │
│  │      경쟁사 A 이미지           │     │
│  └──────────────────────────────┘     │
│  [경쟁사 A 설명]                        │
│                                        │
│  ┌──────────────────────────────┐     │
│  │      경쟁사 B 이미지           │     │
│  └──────────────────────────────┘     │
│  [경쟁사 B 설명]                        │
└────────────────────────────────────────┘

제목: 32pt, Bold, Primary Blue
이미지: 각 9" x 1.8"
설명: 14pt, Gray, Center
```

## 이미지 처리 가이드

### 이미지 배치 규칙
1. **여백 확보**: 이미지 주변 최소 0.5" 여백
2. **정렬**: 중앙 정렬 또는 그리드 정렬
3. **크기 일관성**: 같은 타입의 이미지는 같은 크기
4. **캡션**: 모든 이미지에 간단한 설명 추가

### 하이라이트 기법
```javascript
// 빨간 박스 (중요 부분 강조)
slide.addShape('rect', {
  x: 3, y: 2.5, w: 4, h: 0.5,
  fill: { color: 'FF0000', transparency: 70 },
  line: { color: 'FF0000', width: 2 }
});

// 화살표 (주목 유도)
slide.addShape('line', {
  x: 2, y: 2, w: 1.5, h: 0.5,
  line: { color: 'FF0000', width: 3, endArrowType: 'triangle' }
});

// 텍스트 하이라이트
slide.addText('중요 텍스트', {
  x: 3, y: 2.5, w: 4, h: 0.3,
  fontSize: 18, bold: true, color: 'FFFFFF',
  fill: { color: 'FF0000' }
});
```

## 차트 디자인

### 막대 차트
```javascript
const chartData = [{
  name: 'Market Size',
  labels: ['2021', '2022', '2023', '2024', '2025'],
  values: [10, 15, 22, 30, 37]
}];

slide.addChart(pptx.ChartType.bar, chartData, {
  x: 1, y: 1.5, w: 8, h: 3.5,
  chartColors: ['0066CC'],
  showTitle: true,
  title: 'Market Growth',
  titleFontSize: 20,
  titleColor: '003366',
  showLegend: false,
  catAxisTitle: 'Year',
  valAxisTitle: 'Billion USD',
  valAxisMaxVal: 40,
  dataLabelFontSize: 14,
  dataLabelColor: '666666'
});
```

### 선 그래프
```javascript
const lineData = [{
  name: 'User Growth',
  labels: ['Q1', 'Q2', 'Q3', 'Q4'],
  values: [1000, 2500, 5000, 10000]
}];

slide.addChart(pptx.ChartType.line, lineData, {
  x: 1, y: 1.5, w: 8, h: 3.5,
  chartColors: ['00CC88'],
  lineSize: 3,
  lineSmooth: true,
  showTitle: true,
  title: 'Quarterly User Growth'
});
```

### 원 그래프
```javascript
const pieData = [{
  name: 'Revenue Mix',
  labels: ['Freemium', 'Premium', 'API', 'Marketplace'],
  values: [30, 50, 15, 5]
}];

slide.addChart(pptx.ChartType.pie, pieData, {
  x: 2, y: 1.5, w: 6, h: 3.5,
  chartColors: ['0066CC', '00CC88', 'FF6B35', 'FFAA00'],
  showTitle: true,
  title: 'Revenue Breakdown',
  showLegend: true,
  legendPos: 'r',
  dataLabelFontSize: 14
});
```

## 아이콘 및 일러스트

### 무료 아이콘 소스
1. **Font Awesome**: https://fontawesome.com/
2. **Heroicons**: https://heroicons.com/
3. **Lucide**: https://lucide.dev/

### 사용 방법
```javascript
// SVG를 PNG로 변환 후 사용
slide.addImage({
  path: 'icons/chart-icon.png',
  x: 1, y: 1, w: 0.5, h: 0.5
});

// 또는 도형으로 간단한 아이콘 제작
slide.addShape('ellipse', {
  x: 1, y: 1, w: 0.5, h: 0.5,
  fill: { color: '0066CC' }
});
slide.addText('$', {
  x: 1, y: 1, w: 0.5, h: 0.5,
  fontSize: 24, bold: true, color: 'FFFFFF',
  align: 'center', valign: 'middle'
});
```

## 애니메이션 가이드

### 권장 애니메이션
1. **페이드 인**: 텍스트, 이미지 등장
2. **와이프**: 차트 데이터 표시
3. **줌**: 중요 이미지 강조

### 사용 자제
- 과도한 애니메이션
- 회전, 튕김 등 산만한 효과
- 긴 애니메이션 시간

## 완전한 예제: VC IR 슬라이드

```javascript
import PptxGenJS from 'pptxgenjs';

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_16x9';

// 색상 정의
const colors = {
  primaryBlue: '0066CC',
  primaryGreen: '00CC88',
  accentOrange: 'FF6B35',
  textDark: '1A1A1A',
  textGray: '666666',
  bgWhite: 'FFFFFF',
  bgLightGray: 'F5F5F5'
};

// ===== Slide 1: 타이틀 =====
const slide1 = pptx.addSlide();
slide1.background = { color: colors.primaryBlue };

slide1.addText('CoinSir', {
  x: 0.5, y: 1.5, w: 9, h: 1,
  fontSize: 60, bold: true, color: colors.bgWhite, align: 'center'
});

slide1.addText('실시간 가상자산 급등락 탐지 알림 서비스', {
  x: 0.5, y: 2.7, w: 9, h: 0.5,
  fontSize: 28, color: 'CCCCCC', align: 'center'
});

slide1.addText('ATR 기반 적응형 알림으로 노이즈는 줄이고, 시그널은 놓치지 않습니다', {
  x: 0.5, y: 3.5, w: 9, h: 0.4,
  fontSize: 20, color: 'AAAAAA', align: 'center', italic: true
});

// ===== Slide 4: 문제 정의 (2단 이미지) =====
const slide4 = pptx.addSlide();
slide4.background = { color: colors.bgWhite };

slide4.addText('문제 1 - 고정% 알림의 한계', {
  x: 0.5, y: 0.5, w: 9, h: 0.5,
  fontSize: 32, bold: true, color: colors.primaryBlue
});

// 좌측 이미지 + 캡션
slide4.addImage({
  path: 'reference/coinsir/images/example-fixed-percent-1.png',
  x: 0.5, y: 1.5, w: 4, h: 3
});
slide4.addText('고변동성 종목의 문제', {
  x: 0.5, y: 4.6, w: 4, h: 0.3,
  fontSize: 14, align: 'center', color: colors.textGray
});

// 우측 이미지 + 캡션
slide4.addImage({
  path: 'reference/coinsir/images/example-fixed-percent-2.png',
  x: 5.5, y: 1.5, w: 4, h: 3
});
slide4.addText('매분 알림 발생', {
  x: 5.5, y: 4.6, w: 4, h: 0.3,
  fontSize: 14, align: 'center', color: colors.textGray
});

// 핵심 메시지 (강조)
slide4.addText('고정% 알림은 종목 특성을 무시해 노이즈를 양산합니다', {
  x: 0.5, y: 5.1, w: 9, h: 0.4,
  fontSize: 18, bold: true, color: colors.accentOrange, align: 'center'
});

// ===== Slide 12: 시장 규모 (차트) =====
const slide12 = pptx.addSlide();
slide12.background = { color: colors.bgWhite };

slide12.addText('시장 규모 - TAM/SAM/SOM', {
  x: 0.5, y: 0.5, w: 9, h: 0.5,
  fontSize: 32, bold: true, color: colors.primaryBlue
});

// 막대 차트
const marketData = [{
  name: 'Market Size',
  labels: ['TAM', 'SAM', 'SOM'],
  values: [100, 30, 5]
}];

slide12.addChart(pptx.ChartType.bar, marketData, {
  x: 1, y: 1.5, w: 8, h: 3,
  chartColors: [colors.primaryBlue],
  showTitle: false,
  valAxisTitle: 'Billion USD',
  dataLabelFontSize: 18,
  dataLabelColor: colors.textDark
});

// 인사이트
slide12.addText([
  { text: '• TAM: 전 세계 가상화폐 투자자 (수억 명)', options: { bullet: true } },
  { text: '• SAM: 액티브 트레이더 + 단타 투자자', options: { bullet: true } },
  { text: '• SOM: ATR 기반 알림 니즈 보유 사용자', options: { bullet: true } }
], {
  x: 0.5, y: 4.7, w: 9, h: 0.8,
  fontSize: 16, color: colors.textDark
});

// 저장
await pptx.writeFile({ fileName: 'output/coinsir-ir-design.pptx' });
console.log('✓ VC IR PPTX created with enhanced design!');
```

## 품질 체크리스트

### 디자인 일관성
- [ ] 색상 팔레트 일관성 유지
- [ ] 폰트 크기 및 스타일 통일
- [ ] 여백 및 정렬 일관성
- [ ] 슬라이드 간 전환 자연스러움

### 가독성
- [ ] 텍스트와 배경 대비 충분
- [ ] 폰트 크기 적절 (최소 14pt)
- [ ] 한 슬라이드에 너무 많은 정보 없음
- [ ] 핵심 메시지가 명확히 보임

### 전문성
- [ ] 깔끔하고 정돈된 레이아웃
- [ ] 고품질 이미지 사용
- [ ] 데이터 시각화가 명확
- [ ] 오타 및 문법 오류 없음

### VC 관점
- [ ] 데이터가 주장을 뒷받침
- [ ] 복잡한 내용이 단순하게 표현
- [ ] 중요 정보가 강조됨
- [ ] 전체적으로 신뢰감 있는 디자인

**이 디자인 스킬은 VC 투자 유치에 최적화되어 있으며, 전문성과 신뢰성을 극대화합니다.**

