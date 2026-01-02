#!/usr/bin/env node
/**
 * html2pptx-main - Main script to convert multiple HTML slides to PPTX
 * 
 * USAGE:
 *   node html2pptx-main.cjs --input output/slides/ --output output/presentation.pptx
 *   node html2pptx-main.cjs --input output/slides/ --output output/presentation.pptx --charts output/charts.json
 */

const fs = require('fs');
const path = require('path');
const PptxGenJS = require('pptxgenjs');
const html2pptx = require('./html2pptx.cjs');

// 차트 데이터를 로드하는 함수
function loadChartData(chartsFile) {
  if (!chartsFile || !fs.existsSync(chartsFile)) {
    return {};
  }

  try {
    const content = fs.readFileSync(chartsFile, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.warn(`Warning: Could not load chart data from ${chartsFile}: ${error.message}`);
    return {};
  }
}

// slide-outline.md에서 차트 데이터를 추출하는 함수
function extractChartDataFromOutline(outlineFile) {
  if (!fs.existsSync(outlineFile)) {
    return {};
  }

  const charts = {};
  const content = fs.readFileSync(outlineFile, 'utf-8');
  
  // ```json 블록에서 차트 데이터 추출
  const jsonBlockRegex = /```json\s*(\{[\s\S]*?\})\s*```/g;
  let match;
  
  while ((match = jsonBlockRegex.exec(content)) !== null) {
    try {
      const data = JSON.parse(match[1]);
      // chart-1, chart-2 등의 키를 찾아서 저장
      Object.keys(data).forEach(key => {
        if (key.startsWith('chart-')) {
          charts[key] = data[key];
        }
      });
    } catch (e) {
      // JSON 파싱 실패는 무시
    }
  }

  // Chart Data: 섹션에서도 추출 시도
  const chartDataRegex = /Chart Data[:\s]*\n```json\s*(\{[\s\S]*?\})\s*```/gi;
  while ((match = chartDataRegex.exec(content)) !== null) {
    try {
      const data = JSON.parse(match[1]);
      Object.assign(charts, data);
    } catch (e) {
      // 무시
    }
  }

  return charts;
}

// 차트를 생성하는 함수
function addChartToSlide(slide, placeholder, chartData, pres) {
  if (!chartData || !chartData.type) {
    console.warn(`Warning: Invalid chart data for placeholder ${placeholder.id}`);
    return;
  }

  const chartTypeMap = {
    'bar': pres.ChartType.bar,
    'line': pres.ChartType.line,
    'pie': pres.ChartType.pie,
    'area': pres.ChartType.area,
    'scatter': pres.ChartType.scatter,
    'bubble': pres.ChartType.bubble
  };

  const pptxChartType = chartTypeMap[chartData.type.toLowerCase()];
  if (!pptxChartType) {
    console.warn(`Warning: Unknown chart type: ${chartData.type}`);
    return;
  }

  // UTF-8 안전한 텍스트 정리 함수
  const cleanText = (text) => {
    if (typeof text !== 'string') return text;
    let cleaned = text.replace(/<[^>]*>/g, ''); // HTML 태그 제거
    cleaned = cleaned.replace(/[\x00-\x1F\x7F-\x9F]/g, ''); // 제어 문자 제거
    try {
      cleaned = cleaned.normalize('NFC'); // NFC 정규화
    } catch (e) {
      // normalize가 지원되지 않는 환경에서는 그대로 사용
    }
    return cleaned;
  };

  // UTF-8 안전한 배열 정리 함수
  const cleanArray = (arr) => {
    if (!Array.isArray(arr)) return arr;
    return arr.map(item => {
      if (typeof item === 'string') {
        return cleanText(item);
      }
      return item;
    });
  };

  // 차트 데이터 형식 변환
  const chartDataArray = [];
  
  if (chartData.series && Array.isArray(chartData.series)) {
    chartData.series.forEach(series => {
      chartDataArray.push({
        name: cleanText(series.name || 'Series'),
        labels: cleanArray(series.labels || chartData.labels || []),
        values: series.values || []
      });
    });
  } else if (chartData.data) {
    // 단순 데이터 형식
    chartDataArray.push({
      name: cleanText(chartData.name || 'Data'),
      labels: cleanArray(chartData.labels || []),
      values: chartData.values || chartData.data || []
    });
  }

  if (chartDataArray.length === 0) {
    console.warn(`Warning: No chart data found for placeholder ${placeholder.id}`);
    return;
  }

  // 차트 옵션 설정 (모든 문자열 필드 정리)
  const chartOptions = {
    x: placeholder.x,
    y: placeholder.y,
    w: placeholder.w,
    h: placeholder.h,
    chartColors: chartData.colors || ['0088CC', '00AA44', 'FF6600', 'CC0000', '6600CC'],
    showTitle: chartData.showTitle !== false,
    title: cleanText(chartData.title || ''),
    showLegend: chartData.showLegend !== false,
    catAxisTitle: cleanText(chartData.catAxisTitle || ''),
    valAxisTitle: cleanText(chartData.valAxisTitle || '')
  };

  try {
    slide.addChart(pptxChartType, chartDataArray, chartOptions);
    console.log(`✓ Chart added: ${chartData.type} chart at placeholder ${placeholder.id}`);
  } catch (error) {
    console.error(`Error adding chart to placeholder ${placeholder.id}: ${error.message}`);
  }
}

// 메인 실행 함수
async function main() {
  const args = process.argv.slice(2);
  let inputDir = null;
  let outputFile = null;
  let chartsFile = null;
  let outlineFile = null;

  // 인자 파싱
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--input' && i + 1 < args.length) {
      inputDir = args[i + 1];
      i++;
    } else if (args[i] === '--output' && i + 1 < args.length) {
      outputFile = args[i + 1];
      i++;
    } else if (args[i] === '--charts' && i + 1 < args.length) {
      chartsFile = args[i + 1];
      i++;
    } else if (args[i] === '--outline' && i + 1 < args.length) {
      outlineFile = args[i + 1];
      i++;
    }
  }

  if (!inputDir || !outputFile) {
    console.error('Usage: node html2pptx-main.cjs --input <dir> --output <file.pptx> [--charts <charts.json>] [--outline <slide-outline.md>]');
    process.exit(1);
  }

  // 입력 디렉토리 확인
  if (!fs.existsSync(inputDir)) {
    console.error(`Error: Input directory does not exist: ${inputDir}`);
    process.exit(1);
  }

  // HTML 파일 목록 가져오기
  const htmlFiles = fs.readdirSync(inputDir)
    .filter(f => f.endsWith('.html'))
    .map(f => path.join(inputDir, f))
    .sort();

  if (htmlFiles.length === 0) {
    console.error(`Error: No HTML files found in ${inputDir}`);
    process.exit(1);
  }

  console.log(`Found ${htmlFiles.length} HTML slide(s)...\n`);

  // 차트 데이터 로드
  let chartDataMap = {};
  if (chartsFile) {
    chartDataMap = loadChartData(chartsFile);
    console.log(`Loaded chart data from ${chartsFile}`);
  }
  
  // slide-outline.md에서 차트 데이터 추출
  const outlinePath = outlineFile || path.join(path.dirname(inputDir), 'slide-outline.md');
  const outlineCharts = extractChartDataFromOutline(outlinePath);
  if (Object.keys(outlineCharts).length > 0) {
    Object.assign(chartDataMap, outlineCharts);
    console.log(`Extracted chart data from ${outlinePath}`);
  }

  // 프레젠테이션 생성
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';

  // 각 HTML 파일 처리
  for (const htmlFile of htmlFiles) {
    const filename = path.basename(htmlFile);
    console.log(`Processing ${filename}...`);

    try {
      const { slide, placeholders } = await html2pptx(htmlFile, pptx);

      // 플레이스홀더에 차트 추가
      for (const placeholder of placeholders) {
        const chartData = chartDataMap[placeholder.id];
        if (chartData) {
          addChartToSlide(slide, placeholder, chartData, pptx);
        } else {
          console.warn(`Warning: No chart data found for placeholder ${placeholder.id}`);
        }
      }

      console.log(`  ✓ Slide created (${placeholders.length} placeholder(s))`);
    } catch (error) {
      console.error(`  ✗ Error processing ${filename}: ${error.message}`);
      process.exit(1);
    }
  }

  // PPTX 파일 저장
  try {
    await pptx.writeFile({ fileName: outputFile });
    console.log(`\n✓ Presentation saved: ${outputFile}`);
    console.log(`  - Slides: ${pptx.slides.length}`);
    console.log(`  - Size: ${(fs.statSync(outputFile).size / 1024).toFixed(1)} KB`);
  } catch (error) {
    console.error(`Error saving presentation: ${error.message}`);
    process.exit(1);
  }
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});

