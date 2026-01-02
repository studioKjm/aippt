# HTML to PowerPoint Guide

Convert HTML slides to PowerPoint presentations with accurate positioning using the `html2pptx` conversion system.

## Table of Contents

1. [Design Skills Overview](#design-skills-overview)
2. [Creating HTML Slides](#creating-html-slides)
3. [Using the html2pptx Conversion System](#using-the-html2pptx-conversion-system)
4. [Chart Integration](#chart-integration)
5. [Table Support](#table-support)
6. [Advanced Features](#advanced-features)

---

## Design Skills Overview

This project uses two design skills for creating presentation slides:

### Design-Skill (Primary - Recommended)

**Location**: `.claude/skills/design-skill/SKILL.md`

The `design-skill` is **more detailed and specialized for presentations**. It provides:

- **5 Color Palettes**: Executive Minimal (default), Sage Professional, Modern Dark, Corporate Blue, Warm Neutral
- **Comprehensive Typography System**: 72-96pt (Hero) → 10-12pt (Label) with detailed guidelines
- **Layout System**: 48pt padding, 32pt section gaps, 16pt element gaps
- **Template Library**: 7 pre-designed slide templates
- **Chart Placeholder Guide**: Detailed instructions for chart integration
- **Table Usage Guide**: HTML table to PPTX conversion guidelines
- **Icons & Graphics Guide**: Unicode, SVG, and emoji recommendations

**Use `design-skill` as the primary skill** for creating presentation slides.

### Frontend-Design Skill (Reference)

**Location**: `.claude/skills/frontend-design/SKILL.md`

The `frontend-design` skill is Claude's official skill that includes a presentation mode. It provides:

- 2 Color Palettes: Corporate/Professional, Modern/Tech
- Basic design guidelines
- General frontend design principles

**Keep `frontend-design` for reference**, but **use `design-skill` as the primary skill** for presentation-specific work.

---

## Creating HTML Slides

Every HTML slide must include proper body dimensions and follow specific rules for PowerPoint conversion.

### Layout Dimensions

- **16:9** (default): `width: 720pt; height: 405pt`
- **4:3**: `width: 720pt; height: 540pt`
- **16:10**: `width: 720pt; height: 450pt`

### Supported Elements

- `<p>`, `<h1>`-`<h6>` - Text blocks with styling
- `<ul>`, `<ol>`, `<li>` - Lists (never use manual bullets •, -, *)
- `<b>`, `<strong>` - Bold text (inline formatting)
- `<i>`, `<em>` - Italic text (inline formatting)
- `<u>` - Underlined text (inline formatting)
- `<span>` - Inline formatting with CSS styles (bold, italic, underline, color)
- `<br>` - Line breaks
- `<div>` - Background, border, shadow containers (NOT for text)
- `<img>` - Images
- `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<td>`, `<th>` - Tables
- `<div class="placeholder" id="chart-X">` - Reserved space for charts

### Critical Text Rules

**ALL text MUST be inside `<p>`, `<h1>`-`<h6>`, `<ul>`, or `<ol>` tags:**

- ✅ **Correct**: `<div><p>Text here</p></div>`
- ❌ **Wrong**: `<div>Text here</div>` - **Text will NOT appear in PowerPoint**
- ❌ **Wrong**: `<span>Text</span>` - **Text will NOT appear in PowerPoint**
- Text in `<div>` or `<span>` without a text tag will be silently ignored

**NEVER use manual bullet symbols (•, -, *, etc.)** - Use `<ul>` or `<ol>` lists instead

**ONLY use web-safe fonts:**
- ✅ Web-safe fonts: `Arial`, `Helvetica`, `Times New Roman`, `Georgia`, `Courier New`, `Verdana`, `Tahoma`, `Trebuchet MS`, `Impact`, `Comic Sans MS`, `Pretendard`
- ❌ Wrong: `'Segoe UI'`, `'SF Pro'`, `'Roboto'`, custom fonts - **Might cause rendering issues**

**Recommended**: Use **Pretendard** font for Korean/English mixed content:
```html
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
```

### Styling

- Use `display: flex` on body to prevent margin collapse from breaking overflow validation
- Use `margin` for spacing (padding included in size)
- Inline formatting: Use `<b>`, `<i>`, `<u>` tags OR `<span>` with CSS styles
  - `<span>` supports: `font-weight: bold`, `font-style: italic`, `text-decoration: underline`, `color: #rrggbb`
  - `<span>` does NOT support: `margin`, `padding` (not supported in PowerPoint text runs)
  - Example: `<span style="font-weight: bold; color: #667eea;">Bold blue text</span>`
- Flexbox and Grid work - positions calculated from rendered layout
- Use hex colors with `#` prefix in CSS
- **Text alignment**: Use CSS `text-align` (`center`, `right`, etc.)

### Shape Styling (DIV elements only)

**IMPORTANT: Backgrounds, borders, and shadows only work on `<div>` elements, NOT on text elements (`<p>`, `<h1>`-`<h6>`, `<ul>`, `<ol>`)**

- **Backgrounds**: CSS `background` or `background-color` on `<div>` elements only
  - Example: `<div style="background: #f0f0f0;">` - Creates a shape with background
- **Borders**: CSS `border` on `<div>` elements converts to PowerPoint shape borders
  - Supports uniform borders: `border: 2px solid #333333`
  - Supports partial borders: `border-left`, `border-right`, `border-top`, `border-bottom` (rendered as line shapes)
  - Example: `<div style="border-left: 8pt solid #E76F51;">`
- **Border radius**: CSS `border-radius` on `<div>` elements for rounded corners
  - `border-radius: 50%` or higher creates circular shape
  - Percentages <50% calculated relative to shape's smaller dimension
  - Supports px and pt units (e.g., `border-radius: 8pt;`, `border-radius: 12px;`)
- **Box shadows**: CSS `box-shadow` on `<div>` elements converts to PowerPoint shadows
  - Supports outer shadows only (inset shadows are ignored to prevent corruption)
  - Example: `<div style="box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.3);">`

### Icons & Gradients

- **CRITICAL: Never use CSS gradients (`linear-gradient`, `radial-gradient`)** - They don't convert to PowerPoint
- **ALWAYS create gradient/icon PNGs FIRST using Sharp, then reference in HTML**
- For gradients: Rasterize SVG to PNG background images
- For icons: Rasterize react-icons SVG to PNG images
- All visual effects must be pre-rendered as raster images before HTML rendering

**Rasterizing Icons with Sharp:**

```javascript
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const { FaHome } = require('react-icons/fa');

async function rasterizeIconPng(IconComponent, color, size = "256", filename) {
  const svgString = ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color: `#${color}`, size: size })
  );

  // Convert SVG to PNG using Sharp
  await sharp(Buffer.from(svgString))
    .png()
    .toFile(filename);

  return filename;
}

// Usage: Rasterize icon before using in HTML
const iconPath = await rasterizeIconPng(FaHome, "4472c4", "256", "home-icon.png");
// Then reference in HTML: <img src="home-icon.png" style="width: 40pt; height: 40pt;">
```

**Rasterizing Gradients with Sharp:**

```javascript
const sharp = require('sharp');

async function createGradientBackground(filename) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="562.5">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#COLOR1"/>
        <stop offset="100%" style="stop-color:#COLOR2"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`;

  await sharp(Buffer.from(svg))
    .png()
    .toFile(filename);

  return filename;
}

// Usage: Create gradient background before HTML
const bgPath = await createGradientBackground("gradient-bg.png");
// Then in HTML: <body style="background-image: url('gradient-bg.png');">
```

### Example HTML Slide

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 720pt;
      height: 405pt;
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
      background: #f5f5f0;
      padding: 48pt;
      display: flex;
      flex-direction: column;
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
</body>
</html>
```

---

## Using the html2pptx Conversion System

### Basic Usage

Convert a directory of HTML slides to a single PPTX file:

```bash
npm run html2pptx -- --input output/slides/ --output output/presentation.pptx
```

### With Chart Data from Outline

Extract chart data from `slide-outline.md` and automatically insert charts:

```bash
npm run html2pptx -- --input output/slides/ --output output/presentation.pptx --outline output/slide-outline.md
```

### With Chart Data from JSON File

Use a separate JSON file for chart data:

```bash
npm run html2pptx -- --input output/slides/ --output output/presentation.pptx --charts output/charts.json
```

### Validation

Validate HTML slides before conversion:

```bash
npm run validate output/slides/
```

---

## Chart Integration

### Chart Placeholder System

Use placeholders in HTML slides to reserve space for charts:

```html
<div class="placeholder" id="chart-1" style="width: 500pt; height: 280pt; background: #f5f5f0; border: 1pt dashed #ccc; border-radius: 4pt;">
  <p style="font-size: 12pt; color: #999; text-align: center; margin-top: 120pt;">차트 영역</p>
</div>
```

**Important:**
- `class="placeholder"` is required
- `id` attribute is required (must match chart data key)
- Placeholder size determines chart size
- Chart data must be defined in `slide-outline.md` or JSON file

### Chart Data Format

Define chart data in `slide-outline.md` using JSON code blocks:

```markdown
## Chart Data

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
  },
  "chart-2": {
    "type": "line",
    "title": "트렌드 분석",
    "labels": ["Q1", "Q2", "Q3", "Q4"],
    "series": [
      {
        "name": "Product A",
        "values": [10, 20, 30, 40]
      },
      {
        "name": "Product B",
        "values": [15, 25, 20, 35]
      }
    ],
    "colors": ["0088CC", "ED7D31"],
    "showTitle": true,
    "showLegend": true
  }
}
```
```

### Supported Chart Types

- `bar` - Bar chart
- `line` - Line chart
- `pie` - Pie chart
- `area` - Area chart
- `scatter` - Scatter chart
- `bubble` - Bubble chart

### Chart Color Guidelines

**CRITICAL**: Use hex colors **without** the `#` prefix - including `#` causes file corruption.

```json
{
  "chart-1": {
    "type": "bar",
    "colors": ["0088CC", "ED7D31", "A5A5A5"]  // No # prefix
  }
}
```

Align chart colors with your chosen design palette from `design-skill`:
- Executive Minimal: `["1a1a1a", "666666", "999999"]`
- Modern Dark: `["ffffff", "b0b0b0", "00acc1"]`
- Corporate Blue: `["2563eb", "1e2a3a", "5a6b7d"]`

---

## Table Support

HTML tables are automatically converted to PPTX tables with full styling support.

### Basic Table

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

### Table Styling

Supported table styles:
- `background-color` / `background` - Cell background color
- `border`, `border-top`, `border-bottom`, `border-left`, `border-right` - Cell borders
- `color` - Text color
- `font-size`, `font-weight`, `font-family` - Text styling
- `text-align` - Text alignment (left, center, right)
- `padding` - Cell padding

### Table Structure

- `<table>` - Table container
- `<thead>` - Header section (automatically styled as bold)
- `<tbody>` - Body section
- `<tr>` - Table row
- `<th>` - Header cell (automatically bold)
- `<td>` - Data cell

---

## Advanced Features

### UTF-8 Safe Text Processing

The conversion system automatically handles UTF-8 characters (including Korean, Chinese, Japanese) safely:

- HTML tags are removed from text content
- Control characters are filtered
- Text is normalized to NFC format
- All text operations use Unicode-safe methods

### Validation System

The system includes 40+ validation checks:

- **Dimension Validation**: Ensures slides are exactly 720pt × 405pt
- **Overflow Detection**: Checks for content exceeding slide boundaries
- **Bottom Margin Check**: Ensures minimum 0.5" margin at bottom
- **Text Tag Validation**: Verifies all text is in proper tags
- **CSS Gradient Detection**: Warns about unsupported gradients
- **Font Validation**: Checks for web-safe fonts only
- **Placeholder Validation**: Ensures chart placeholders have IDs and dimensions

### Error Messages

Validation errors are UTF-8 safe and provide clear guidance:

```
✗ Error processing slide-01.html: 
  HTML content overflows body by 10.5pt vertically 
  (Remember: leave 0.5" margin at bottom of slide)
```

### Template Library

Use pre-designed templates from `design-skill/templates/`:

- `title-minimal.html` - Minimal title slide (light background)
- `title-dark.html` - Dark title slide
- `content-2col.html` - Two-column content layout
- `content-3col.html` - Three-column content layout
- `data-chart.html` - Chart-focused layout with placeholder
- `data-stats.html` - Statistics cards layout
- `table.html` - Table-focused layout

### Workflow Best Practices

1. **Design Phase**: Use `design-skill` to create HTML slides
2. **Validation**: Run `npm run validate` to check for issues
3. **Chart Data**: Define chart data in `slide-outline.md` or JSON file
4. **Conversion**: Run `npm run html2pptx` to generate PPTX
5. **Review**: Open PPTX file in PowerPoint to verify

### Troubleshooting

**Issue**: Text not appearing in PowerPoint
- **Solution**: Ensure all text is inside `<p>`, `<h1>`-`<h6>`, `<ul>`, or `<ol>` tags

**Issue**: Charts not appearing
- **Solution**: Check that placeholder `id` matches chart data key (e.g., `chart-1`)
- **Solution**: Verify chart data is in correct JSON format in `slide-outline.md`

**Issue**: Layout overflow errors
- **Solution**: Reduce content or adjust spacing (gap, margin, padding)
- **Solution**: Ensure bottom margin is at least 0.5" (36pt)

**Issue**: UTF-8 character errors
- **Solution**: The system handles UTF-8 automatically, but ensure HTML files are saved with UTF-8 encoding

---

## References

- **Design Skill**: `.claude/skills/design-skill/SKILL.md` - Primary design guide
- **Frontend Design Skill**: `.claude/skills/frontend-design/SKILL.md` - Reference guide
- **PPTX Skill**: `.claude/skills/pptx-skill/SKILL.md` - Conversion system documentation
- **PptxGenJS API**: `.claude/skills/pptx-skill/references/pptx-api.md` - Library reference

---

**Remember**: Always use `design-skill` as the primary skill for creating presentation slides. It provides comprehensive guidelines, templates, and best practices specifically tailored for professional presentations.

