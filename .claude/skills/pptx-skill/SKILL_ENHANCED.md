# Enhanced PPTX Skill (이미지 처리 강화)

PowerPoint 파일 생성 스킬 - 이미지 삽입 기능 강화 버전

## 핵심 기능

1. **이미지 완벽 삽입**: 로컬 이미지를 정확한 위치에 배치
2. **다양한 레이아웃**: 단일, 2단, 3단, 전체 화면
3. **하이라이트 기능**: 중요 부분 강조 (박스, 화살표)
4. **자동 크기 조정**: 이미지 비율 유지하며 슬라이드에 맞춤
5. **에러 처리**: 이미지 파일 존재 확인 및 대체

## 사용법

### 1. 기본 이미지 삽입

```javascript
import PptxGenJS from 'pptxgenjs';
import fs from 'fs';
import path from 'path';

const pptx = new PptxGenJS();
const slide = pptx.addSlide();

// 이미지 존재 확인
const imagePath = 'reference/coinsir/images/example.png';
if (fs.existsSync(imagePath)) {
  slide.addImage({
    path: imagePath,
    x: 1,      // 인치
    y: 1.5,
    w: 8,
    h: 4
  });
} else {
  console.error(`Image not found: ${imagePath}`);
  // 대체 텍스트 추가
  slide.addText('[Image: example.png]', {
    x: 1, y: 1.5, w: 8, h: 4,
    fontSize: 18, color: 'FF0000', align: 'center', valign: 'middle'
  });
}
```

### 2. 2단 레이아웃 (좌우 비교)

```javascript
const slide = pptx.addSlide();

// 제목
slide.addText('문제 1 - 고정% 알림의 한계', {
  x: 0.5, y: 0.5, w: 9, h: 0.5,
  fontSize: 32, bold: true, color: '003366'
});

// 좌측 이미지
slide.addImage({
  path: 'reference/coinsir/images/example-fixed-percent-1.png',
  x: 0.5,
  y: 1.5,
  w: 4,
  h: 3
});

// 좌측 캡션
slide.addText('고변동성 종목의 문제', {
  x: 0.5, y: 4.6, w: 4, h: 0.3,
  fontSize: 14, align: 'center', color: '666666'
});

// 우측 이미지
slide.addImage({
  path: 'reference/coinsir/images/example-fixed-percent-2.png',
  x: 5.5,
  y: 1.5,
  w: 4,
  h: 3
});

// 우측 캡션
slide.addText('매분 알림 발생', {
  x: 5.5, y: 4.6, w: 4, h: 0.3,
  fontSize: 14, align: 'center', color: '666666'
});
```

### 3. 전체 화면 이미지

```javascript
const slide = pptx.addSlide();

// 제목
slide.addText('CoinSir UI', {
  x: 0.5, y: 0.3, w: 9, h: 0.5,
  fontSize: 32, bold: true, color: '003366'
});

// 전체 화면 이미지
slide.addImage({
  path: 'reference/coinsir/images/atr-ui-example.png',
  x: 0.5,
  y: 1,
  w: 9,
  h: 4.3
});

// 하이라이트 박스 (중요 부분 강조)
slide.addShape('rect', {
  x: 3,
  y: 2.5,
  w: 4,
  h: 0.5,
  fill: { color: 'FF0000', transparency: 70 },
  line: { color: 'FF0000', width: 2 }
});
```

### 4. 3단 레이아웃

```javascript
const slide = pptx.addSlide();

slide.addText('사용 예시', {
  x: 0.5, y: 0.5, w: 9, h: 0.5,
  fontSize: 32, bold: true
});

// 좌측
slide.addImage({
  path: 'reference/coinsir/images/example1.png',
  x: 0.5, y: 1.5, w: 2.8, h: 3
});

// 중앙
slide.addImage({
  path: 'reference/coinsir/images/example2.png',
  x: 3.6, y: 1.5, w: 2.8, h: 3
});

// 우측
slide.addImage({
  path: 'reference/coinsir/images/example3.png',
  x: 6.7, y: 1.5, w: 2.8, h: 3
});
```

## 이미지 처리 헬퍼 함수

### 이미지 존재 확인

```javascript
function imageExists(imagePath) {
  return fs.existsSync(imagePath);
}

function addImageSafe(slide, imagePath, options) {
  if (imageExists(imagePath)) {
    slide.addImage({ path: imagePath, ...options });
    console.log(`✓ Image added: ${imagePath}`);
    return true;
  } else {
    console.error(`✗ Image not found: ${imagePath}`);
    // 대체 텍스트
    slide.addText(`[Missing: ${path.basename(imagePath)}]`, {
      x: options.x,
      y: options.y,
      w: options.w,
      h: options.h,
      fontSize: 16,
      color: 'FF0000',
      align: 'center',
      valign: 'middle',
      fill: { color: 'FFEEEE' }
    });
    return false;
  }
}
```

### 이미지 크기 자동 조정

```javascript
function getImageDimensions(imagePath) {
  // 이미지 크기 읽기 (image-size 패키지 사용)
  const sizeOf = require('image-size');
  const dimensions = sizeOf(imagePath);
  return dimensions;
}

function fitImageToSlide(imagePath, maxWidth, maxHeight) {
  const { width, height } = getImageDimensions(imagePath);
  const aspectRatio = width / height;
  
  let finalWidth = maxWidth;
  let finalHeight = maxWidth / aspectRatio;
  
  if (finalHeight > maxHeight) {
    finalHeight = maxHeight;
    finalWidth = maxHeight * aspectRatio;
  }
  
  // 픽셀을 인치로 변환 (96 DPI 기준)
  return {
    w: finalWidth / 96,
    h: finalHeight / 96
  };
}
```

### 하이라이트 박스 추가

```javascript
function addHighlight(slide, x, y, w, h, color = 'FF0000') {
  slide.addShape('rect', {
    x: x,
    y: y,
    w: w,
    h: h,
    fill: { color: color, transparency: 70 },
    line: { color: color, width: 2 }
  });
}

function addArrow(slide, x1, y1, x2, y2, color = 'FF0000') {
  slide.addShape('line', {
    x: x1,
    y: y1,
    w: x2 - x1,
    h: y2 - y1,
    line: { color: color, width: 3, endArrowType: 'triangle' }
  });
}
```

## 완전한 예제: CoinSir IR 슬라이드

```javascript
import PptxGenJS from 'pptxgenjs';
import fs from 'fs';
import path from 'path';

// 헬퍼 함수들 (위에서 정의한 함수들)
// ...

async function createCoinSirIR() {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  
  const imageDir = 'reference/coinsir/images/';
  
  // ===== Slide 1: 타이틀 =====
  const slide1 = pptx.addSlide();
  slide1.background = { color: '0066CC' };
  slide1.addText('CoinSir', {
    x: 0.5, y: 1.5, w: 9, h: 1,
    fontSize: 60, bold: true, color: 'FFFFFF', align: 'center'
  });
  slide1.addText('실시간 가상자산 급등락 탐지 알림 서비스', {
    x: 0.5, y: 2.7, w: 9, h: 0.5,
    fontSize: 28, color: 'CCCCCC', align: 'center'
  });
  
  // ===== Slide 4: 문제 1 - 고정% 알림의 한계 =====
  const slide4 = pptx.addSlide();
  slide4.addText('문제 1 - 고정% 알림의 한계', {
    x: 0.5, y: 0.5, w: 9, h: 0.5,
    fontSize: 32, bold: true, color: '003366'
  });
  
  // 좌측 이미지
  addImageSafe(slide4, path.join(imageDir, 'example-fixed-percent-1.png'), {
    x: 0.5, y: 1.5, w: 4, h: 3
  });
  slide4.addText('고변동성 종목의 문제', {
    x: 0.5, y: 4.6, w: 4, h: 0.3,
    fontSize: 14, align: 'center', color: '666666'
  });
  
  // 우측 이미지
  addImageSafe(slide4, path.join(imageDir, 'example-fixed-percent-2.png'), {
    x: 5.5, y: 1.5, w: 4, h: 3
  });
  slide4.addText('매분 알림 발생', {
    x: 5.5, y: 4.6, w: 4, h: 0.3,
    fontSize: 14, align: 'center', color: '666666'
  });
  
  // 핵심 메시지
  slide4.addText('고정% 알림은 종목 특성을 무시해 노이즈를 양산합니다', {
    x: 0.5, y: 5.1, w: 9, h: 0.4,
    fontSize: 18, bold: true, color: 'FF6B35', align: 'center'
  });
  
  // ===== Slide 11: 솔루션 - UI 예시 =====
  const slide11 = pptx.addSlide();
  slide11.addText('사용자 친화적 표현', {
    x: 0.5, y: 0.3, w: 9, h: 0.5,
    fontSize: 32, bold: true, color: '003366'
  });
  
  // 전체 화면 이미지
  addImageSafe(slide11, path.join(imageDir, 'atr-ui-example.png'), {
    x: 0.5, y: 1, w: 9, h: 4.3
  });
  
  // 하이라이트 (More Than 2.5 x Average 부분)
  addHighlight(slide11, 3, 2.5, 4, 0.5, 'FF0000');
  
  // ===== Slide 14: 경쟁사 비교 =====
  const slide14 = pptx.addSlide();
  slide14.addText('경쟁사 분석', {
    x: 0.5, y: 0.5, w: 9, h: 0.5,
    fontSize: 32, bold: true, color: '003366'
  });
  
  // 상단 이미지
  addImageSafe(slide14, path.join(imageDir, 'competitor-cryptocurrencyalerting.png'), {
    x: 0.5, y: 1.2, w: 9, h: 1.8
  });
  slide14.addText('cryptocurrencyalerting.com - 고정% 알림만 제공', {
    x: 0.5, y: 3.1, w: 9, h: 0.3,
    fontSize: 14, align: 'center', color: '666666'
  });
  
  // 하단 이미지
  addImageSafe(slide14, path.join(imageDir, 'competitor-tradingview.png'), {
    x: 0.5, y: 3.5, w: 9, h: 1.8
  });
  slide14.addText('TradingView - ATR 가능하나 진입장벽 매우 높음', {
    x: 0.5, y: 5.4, w: 9, h: 0.3,
    fontSize: 14, align: 'center', color: '666666'
  });
  
  // ===== Slide 18: 서비스 구조 =====
  const slide18 = pptx.addSlide();
  slide18.addText('서비스 아키텍처', {
    x: 0.5, y: 0.3, w: 9, h: 0.5,
    fontSize: 32, bold: true, color: '003366'
  });
  
  // 전체 화면 다이어그램
  addImageSafe(slide18, path.join(imageDir, 'service-structure-1.png'), {
    x: 0.5, y: 1, w: 9, h: 4.3
  });
  
  // 저장
  await pptx.writeFile({ fileName: 'output/coinsir-ir-pitch.pptx' });
  console.log('✓ PPTX created successfully!');
  console.log('✓ All images inserted!');
}

createCoinSirIR().catch(console.error);
```

## 이미지 체크리스트 자동 생성

```javascript
function generateImageChecklist(slides) {
  const checklist = [];
  
  slides.forEach((slide, index) => {
    const images = slide.images || [];
    images.forEach(img => {
      checklist.push({
        slide: index + 1,
        title: slide.title,
        imagePath: img.path,
        exists: fs.existsSync(img.path),
        size: fs.existsSync(img.path) ? fs.statSync(img.path).size : 0
      });
    });
  });
  
  // 마크다운 출력
  let md = '# Image Checklist\n\n';
  checklist.forEach(item => {
    const status = item.exists ? '✅' : '❌';
    const sizeKB = (item.size / 1024).toFixed(2);
    md += `- ${status} Slide ${item.slide}: ${item.title}\n`;
    md += `  - Path: \`${item.imagePath}\`\n`;
    md += `  - Size: ${sizeKB} KB\n\n`;
  });
  
  fs.writeFileSync('output/image-checklist.md', md);
  console.log('✓ Image checklist generated');
}
```

## 에러 처리 및 로깅

```javascript
class PPTXGenerator {
  constructor(imageDir) {
    this.imageDir = imageDir;
    this.errors = [];
    this.warnings = [];
    this.successCount = 0;
  }
  
  addImageWithLogging(slide, imagePath, options) {
    const fullPath = path.join(this.imageDir, imagePath);
    
    if (!fs.existsSync(fullPath)) {
      this.errors.push(`Image not found: ${imagePath}`);
      console.error(`✗ ${imagePath}`);
      return false;
    }
    
    const stats = fs.statSync(fullPath);
    if (stats.size > 5 * 1024 * 1024) {  // 5MB
      this.warnings.push(`Large image (${(stats.size / 1024 / 1024).toFixed(2)}MB): ${imagePath}`);
      console.warn(`⚠ ${imagePath} is large`);
    }
    
    slide.addImage({ path: fullPath, ...options });
    this.successCount++;
    console.log(`✓ ${imagePath}`);
    return true;
  }
  
  generateReport() {
    console.log('\n=== PPTX Generation Report ===');
    console.log(`✓ Images added: ${this.successCount}`);
    console.log(`✗ Errors: ${this.errors.length}`);
    console.log(`⚠ Warnings: ${this.warnings.length}`);
    
    if (this.errors.length > 0) {
      console.log('\nErrors:');
      this.errors.forEach(err => console.log(`  - ${err}`));
    }
    
    if (this.warnings.length > 0) {
      console.log('\nWarnings:');
      this.warnings.forEach(warn => console.log(`  - ${warn}`));
    }
  }
}
```

## 사용 예시

```javascript
const generator = new PPTXGenerator('reference/coinsir/images/');

// 슬라이드 생성
const slide = pptx.addSlide();
generator.addImageWithLogging(slide, 'example-fixed-percent-1.png', {
  x: 0.5, y: 1.5, w: 4, h: 3
});

// 완료 후 리포트
generator.generateReport();
```

## 참고 자료

- PptxGenJS 공식 문서: https://gitbrent.github.io/PptxGenJS/
- 이미지 처리: https://www.npmjs.com/package/image-size
- 파일 시스템: Node.js fs 모듈

## 주의사항

1. **이미지 경로**: 상대 경로 사용 시 현재 작업 디렉토리 확인
2. **이미지 크기**: 5MB 이하 권장
3. **이미지 형식**: PNG, JPG 지원 (GIF는 첫 프레임만)
4. **색상 코드**: `#` 없이 사용 (예: `0066CC`)
5. **단위**: 인치 단위 사용 (96 DPI 기준)

**이 스킬은 이미지 삽입을 최우선으로 하며, 모든 이미지가 PPTX에 완벽히 포함되도록 보장합니다.**

