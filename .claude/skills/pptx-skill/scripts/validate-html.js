#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';

const SLIDE_WIDTH_PT = 720;
const SLIDE_HEIGHT_PT = 405;

const SUPPORTED_TAGS = ['html', 'head', 'body', 'div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'b', 'i', 'u', 'span', 'img', 'br', 'strong', 'em'];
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
    const issues = await page.evaluate((supportedTags, webSafeFonts) => {
      const issues = { unsupportedTags: [], gradients: [], nonWebSafeFonts: [] };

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
      });

      return issues;
    }, SUPPORTED_TAGS, WEB_SAFE_FONTS);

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
