#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';

const SLIDE_WIDTH_PT = 720;
const SLIDE_HEIGHT_PT = 405;

const SUPPORTED_TAGS = ['html', 'head', 'body', 'meta', 'link', 'style', 'title', 'div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'b', 'i', 'u', 'span', 'img', 'br', 'strong', 'em', 'table', 'thead', 'tbody', 'tr', 'td', 'th'];
const WEB_SAFE_FONTS = ['Arial', 'Helvetica', 'Georgia', 'Times New Roman', 'Times', 'Courier New', 'Courier', 'Verdana', 'Trebuchet MS', 'Palatino'];

/**
 * HTML 파일 검증
 */
async function validateHTML(htmlFile) {
  const errors = [];
  const warnings = [];

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    // HTML 로드
    await page.goto(`file://${path.resolve(htmlFile)}`);

    // 슬라이드 크기 검증
    const dimensions = await page.evaluate(() => {
      const body = document.body;
      const styles = window.getComputedStyle(body);
      return {
        width: parseFloat(styles.width),
        height: parseFloat(styles.height)
      };
    });

    if (Math.abs(dimensions.width - SLIDE_WIDTH_PT) > 5) {
      warnings.push(`Slide width is ${dimensions.width}pt, expected ${SLIDE_WIDTH_PT}pt`);
    }
    if (Math.abs(dimensions.height - SLIDE_HEIGHT_PT) > 5) {
      warnings.push(`Slide height is ${dimensions.height}pt, expected ${SLIDE_HEIGHT_PT}pt`);
    }

    // HTML 태그 및 스타일 검증
    const issues = await page.evaluate(({ supportedTags, webSafeFonts }) => {
      const issues = {
        unsupportedTags: [],
        gradients: [],
        nonWebSafeFonts: [],
        designIssues: []
      };

      // 디자인 품질 검증
      const body = document.body;
      const bodyStyle = window.getComputedStyle(body);
      const bodyPadding = parseFloat(bodyStyle.paddingTop) || 0;

      // 패딩 검증 (48pt 권장)
      if (bodyPadding > 0 && Math.abs(bodyPadding - 48) > 10) {
        issues.designIssues.push(`Body padding is ${bodyPadding}pt, recommended 48pt`);
      }

      // DIV에 직접 텍스트 확인
      document.querySelectorAll('div').forEach(div => {
        for (const node of div.childNodes) {
          if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
            // UTF-8 안전한 텍스트 추출: Array.from()을 사용하여 유니코드 문자 단위로 처리
            const text = node.textContent.trim();
            const textArray = Array.from(text);
            const textPrefix = textArray.slice(0, 30).join('') + (textArray.length > 30 ? '...' : '');
            issues.designIssues.push(`DIV contains unwrapped text: "${textPrefix}"`);
          }
        }
      });

      // 플레이스홀더 ID 확인
      document.querySelectorAll('.placeholder').forEach(placeholder => {
        if (!placeholder.id) {
          issues.designIssues.push('Placeholder element missing id attribute');
        }
        const rect = placeholder.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
          issues.designIssues.push(`Placeholder "${placeholder.id || 'unnamed'}" has zero dimensions`);
        }
      });

      document.querySelectorAll('*').forEach((el) => {
        const tagName = el.tagName.toLowerCase();
        const styles = window.getComputedStyle(el);

        // 지원되지 않는 태그 확인
        if (!supportedTags.includes(tagName)) {
          issues.unsupportedTags.push(`<${tagName}>`);
        }

        // CSS 그래디언트 확인
        const bg = styles.background || styles.backgroundImage;
        if (bg && (bg.includes('linear-gradient') || bg.includes('radial-gradient'))) {
          issues.gradients.push(tagName);
        }

        // 웹 안전 폰트 확인
        const fontFamily = styles.fontFamily;
        if (fontFamily) {
          const firstFont = fontFamily.split(',')[0].trim().replace(/["']/g, '');
          if (!webSafeFonts.includes(firstFont) && !['serif', 'sans-serif', 'monospace'].includes(firstFont)) {
            issues.nonWebSafeFonts.push(firstFont);
          }
        }

        // 텍스트 요소에 배경/테두리/그림자 확인
        if (['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6'].includes(el.tagName)) {
          const hasBg = styles.backgroundColor && styles.backgroundColor !== 'rgba(0, 0, 0, 0)';
          const hasBorder = parseFloat(styles.borderWidth) > 0;
          const hasShadow = styles.boxShadow && styles.boxShadow !== 'none';

          if (hasBg || hasBorder || hasShadow) {
            issues.designIssues.push(`Text element <${tagName}> has ${hasBg ? 'background' : hasBorder ? 'border' : 'shadow'} (not supported)`);
          }
        }
      });

      return issues;
    }, { supportedTags: SUPPORTED_TAGS, webSafeFonts: WEB_SAFE_FONTS });

    // 지원되지 않는 태그
    if (issues.unsupportedTags.length > 0) {
      const uniqueTags = [...new Set(issues.unsupportedTags)];
      errors.push(`Unsupported HTML tags: ${uniqueTags.join(', ')}`);
    }

    // CSS 그래디언트
    if (issues.gradients.length > 0) {
      errors.push(`CSS gradients are not supported (found in ${issues.gradients.length} elements)`);
    }

    // 비 웹 안전 폰트
    if (issues.nonWebSafeFonts.length > 0) {
      const uniqueFonts = [...new Set(issues.nonWebSafeFonts)];
      warnings.push(`Non-web-safe fonts: ${uniqueFonts.join(', ')} (will be mapped to web-safe alternatives)`);
    }

    // 디자인 품질 이슈
    if (issues.designIssues && issues.designIssues.length > 0) {
      issues.designIssues.forEach(issue => {
        warnings.push(`Design issue: ${issue}`);
      });
    }

  } catch (error) {
    errors.push(`Failed to load HTML: ${error.message}`);
  } finally {
    await browser.close();
  }

  return { errors, warnings };
}

/**
 * 메인 실행
 */
async function main() {
  const args = process.argv.slice(2);
  const inputPath = args[0];

  if (!inputPath) {
    console.error('Usage: node validate-html.js <file.html | directory>');
    console.error('');
    console.error('Examples:');
    console.error('  node validate-html.js output/slides/slide-01.html');
    console.error('  node validate-html.js output/slides/');
    process.exit(1);
  }

  // 파일인지 디렉토리인지 확인
  const stats = fs.statSync(inputPath);
  let files = [];

  if (stats.isDirectory()) {
    files = fs.readdirSync(inputPath)
      .filter(f => f.endsWith('.html'))
      .map(f => path.join(inputPath, f))
      .sort();
  } else {
    files = [inputPath];
  }

  if (files.length === 0) {
    console.error(`No HTML files found in ${inputPath}`);
    process.exit(1);
  }

  console.log(`Validating ${files.length} HTML file(s)...\n`);

  let totalErrors = 0;
  let totalWarnings = 0;

  for (const file of files) {
    const filename = path.basename(file);
    console.log(`Checking ${filename}...`);

    const { errors, warnings } = await validateHTML(file);

    if (errors.length > 0) {
      console.log(`  ❌ Errors:`);
      errors.forEach(err => console.log(`     - ${err}`));
      totalErrors += errors.length;
    }

    if (warnings.length > 0) {
      console.log(`  ⚠️  Warnings:`);
      warnings.forEach(warn => console.log(`     - ${warn}`));
      totalWarnings += warnings.length;
    }

    if (errors.length === 0 && warnings.length === 0) {
      console.log(`  ✅ Valid`);
    }

    console.log('');
  }

  // 요약
  console.log('─'.repeat(60));
  console.log(`Summary: ${files.length} files validated`);
  console.log(`  Errors: ${totalErrors}`);
  console.log(`  Warnings: ${totalWarnings}`);

  if (totalErrors > 0) {
    console.log('\n❌ Validation failed');
    process.exit(1);
  } else if (totalWarnings > 0) {
    console.log('\n⚠️  Validation passed with warnings');
  } else {
    console.log('\n✅ All files valid');
  }
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
