# Predictory HTML Slide Deck Workflow

**Goal:** Build a consistent, accurate, designer-quality pitch deck for Predictory by coding every slide in HTML/React, exporting each slide as an image/PDF, then placing those exports into Canva or PowerPoint.

**Context:** You uploaded a beige/brown bakery pitch deck template as a ZIP containing 10 SVG slides. The safest workflow is to use that template as a visual reference and asset library, but make your final slides from a controlled HTML/React slide system so every slide has the same spacing, colors, typography, layout rules, and export quality.

---

## 0. Final Recommendation

Yes, include the SVG ZIP file in your project workspace.

Use it for:

- visual style reference
- color extraction
- background motifs
- decorative bakery shapes
- placeholder proportions
- possible full-slide background references

Do **not** rely on manually editing the Canva/SVG template slide by slide.

Recommended production workflow:

```text
Upload SVG template zip
→ extract SVGs into assets/template-svg/
→ inspect colors/layouts
→ define one central theme file
→ build reusable React slide components
→ code all slides using strict layout templates
→ export slides as 1920×1080 PNG/PDF using Playwright
→ assemble final deck in Canva/PPT
→ only make emergency edits in Canva
```

This gives the best balance of:

```text
visual consistency
fast iteration
accurate content
repeatable exports
less designer dependency
low Canva drag-and-drop chaos
```

---

## 1. Why Code the Deck Instead of Designing Directly in Canva?

### Problem with manual Canva editing

If your team has no designer, manual Canva editing can quickly become inconsistent:

```text
different font sizes
misaligned cards
inconsistent spacing
random icon styles
slide-by-slide color drift
charts with different proportions
last-minute edits breaking layout
```

### Why coded slides are better

Coded slides let you define design rules once:

```text
same slide size
same margins
same title position
same card radius
same color palette
same image placeholder ratio
same typography scale
same chart style
same footer/source style
```

Then every slide follows the system.

### Best final workflow

```text
HTML/React = source of truth
Canva/PPT = final assembly/export platform
```

You should not treat Canva as the source of truth unless you have a dedicated designer.

---

## 2. Should You Include the SVG ZIP File?

### Short answer

Yes. Include it.

### Why include it?

The uploaded ZIP contains 10 SVG slides. These are valuable because they already define a bakery-themed visual identity:

```text
warm beige background
brown typography
rounded image placeholders
bakery imagery style
simple presentation mood
soft approachable tone
```

This is useful for Predictory because your product is for bakery MSMEs. However, Predictory is also an AI/decision-intelligence product, so the final deck should not become too cute or cafe-menu-like.

### How to use the SVG ZIP correctly

Use it as:

```text
design inspiration
background texture source
shape/placeholder reference
color palette reference
visual consistency anchor
```

Do not use it as:

```text
the only editable source
manual Canva drag-and-drop base
a place to rewrite all text manually
an excuse to make every slide look different
```

### Recommended folder location

```text
predictory-slide-deck/
  assets/
    template-svg/
      1.svg
      2.svg
      ...
      10.svg
```

Keep the original ZIP too:

```text
assets/original-template/Beige and Brown Simple Bakery Pitch Deck Presentation.zip
```

---

## 3. Recommended Tooling

Since you plan to use **Gemini Code Assist**, the most practical build setup is:

```text
Vite + React + TypeScript
Playwright for exporting slides
CSS variables / Tailwind-style utility classes
SVG/PNG assets
Canva or PowerPoint for final assembly
```

### Why Vite + React?

- Fast local preview
- Component-based slide system
- Easy to reuse layouts
- Easy to keep consistent
- Easy for Gemini Code Assist to modify

### Why Playwright?

- Can screenshot exact 1920×1080 slides
- Reproducible exports
- Works with local HTML pages
- Avoids manual screenshot inconsistency

### Why not pure Canva?

Because your deck has technical diagrams, p10/p50/p90 bars, architecture visuals, and repeated decision cards. Those are easier to keep consistent in code.

---

## 4. Project Folder Structure

Create a separate deck project, not inside the main app unless you intentionally want it in the repo.

Recommended:

```text
predictory-slide-deck/
  package.json
  index.html
  vite.config.ts
  playwright.config.ts
  tsconfig.json

  assets/
    original-template/
      Beige and Brown Simple Bakery Pitch Deck Presentation.zip
    template-svg/
      1.svg
      2.svg
      ...
      10.svg
    screenshots/
      daily-planning.png
      model-evidence.png
      approval-drawer.png
    diagrams/
      architecture.png
    logos/
      predictory-logo.svg
    icons/

  src/
    main.tsx
    deck.tsx
    theme.ts
    slides.ts

    components/
      Slide.tsx
      Title.tsx
      Subtitle.tsx
      SectionLabel.tsx
      StatCard.tsx
      ProblemCard.tsx
      ComparisonTable.tsx
      FlowRow.tsx
      ArchitectureBlock.tsx
      ImageSlot.tsx
      UncertaintyBar.tsx
      DecisionCard.tsx
      MetricPill.tsx
      Footer.tsx
      SourceNote.tsx

    slides/
      Slide01Title.tsx
      Slide02Problem.tsx
      Slide03ExistingTools.tsx
      Slide04TargetUser.tsx
      Slide05ProductOverview.tsx
      Slide06HeroWorkflow.tsx
      Slide07ForecastUncertainty.tsx
      Slide08DecisionEngine.tsx
      Slide09AIRole.tsx
      Slide11Architecture.tsx
      Slide12WorkspaceUI.tsx
      Slide13BusinessImpact.tsx
      Slide14MLOpsRoadmap.tsx
      Slide15MSMEAlignment.tsx
      Slide18Closing.tsx

  export/
    png/
    pdf/
```

---

## 5. Installation Commands

From the deck folder:

```bash
npm create vite@latest predictory-slide-deck -- --template react-ts
cd predictory-slide-deck
npm install
npm install -D playwright
npx playwright install chromium
```

Optional but useful:

```bash
npm install lucide-react
```

If using Tailwind:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

However, for slide consistency, plain CSS variables are enough.

---

## 6. Slide Size and Export Standard

Use full HD widescreen:

```text
1920 × 1080 px
16:9 ratio
```

Why 1920×1080?

- clean export quality
- works well in Canva/PPT
- good for projector screens
- easy to downscale
- avoids blurry text

### Global slide CSS

```css
:root {
  --slide-w: 1920px;
  --slide-h: 1080px;
}

.slide {
  width: var(--slide-w);
  height: var(--slide-h);
  position: relative;
  overflow: hidden;
}
```

Never use browser-responsive slide dimensions for the final export. Slides must be fixed-size.

---

## 7. Visual Identity System

Use the uploaded beige/brown bakery template as the base mood, then add a small AI/data accent color.

### Recommended palette

```ts
export const colors = {
  bg: '#F6E8DB',          // warm beige
  cream: '#F0DECA',       // card cream
  brown: '#634636',       // primary text / bakery brown
  darkBrown: '#3D2A20',   // headings
  softBrown: '#9C7962',   // secondary text
  white: '#FFFFFF',
  teal: '#2D8C7F',        // AI/data/decision accent
  green: '#4E8F5B',       // sustainability/positive impact
  red: '#B75B4A',         // risk/waste/stockout warning
  gold: '#C8984A',        // highlight
  muted: '#D8C1AD',       // borders
};
```

### Style ratio

Use:

```text
80% beige/brown bakery warmth
20% teal/green AI-data accent
```

This prevents the deck from looking like a bakery menu while still feeling relevant to bakery MSMEs.

---

## 8. Typography Rules

Use only 2 font families.

### Recommended fonts

Use Canva-like web-safe / Google font options:

```text
Heading: Playfair Display / Fraunces / DM Serif Display
Body: Inter / Manrope / Sora
```

If you want a softer bakery feel:

```text
Heading: Fraunces
Body: Inter
```

If you want a more SaaS/AI feel:

```text
Heading: Sora
Body: Inter
```

### Recommended hierarchy

```css
.h1 {
  font-size: 92px;
  line-height: 0.95;
  font-weight: 800;
}

.h2 {
  font-size: 64px;
  line-height: 1.05;
  font-weight: 800;
}

.h3 {
  font-size: 40px;
  line-height: 1.1;
  font-weight: 700;
}

.body-lg {
  font-size: 30px;
  line-height: 1.35;
}

.body {
  font-size: 24px;
  line-height: 1.4;
}

.caption {
  font-size: 18px;
  line-height: 1.3;
}
```

### Typography rules

Do:

```text
use one title size per layout
use one body size per layout
keep line length short
use bold only for emphasis
```

Do not:

```text
manually resize text slide by slide
use more than 2 fonts
use tiny text below 18px
put paragraphs on slides
```

---

## 9. Layout Rules

### Master margins

```ts
const layout = {
  marginX: 120,
  marginTop: 80,
  marginBottom: 70,
  gutter: 40,
  cardRadius: 32,
};
```

### Standard slide grid

Use a 12-column grid concept:

```text
left margin: 120px
right margin: 120px
content width: 1680px
columns: 12
column gutter: 32px
```

### Never compromise these

- Title position must be consistent.
- Footer/source position must be consistent.
- Cards must share radius and border styles.
- Images must use the same placeholder ratio.
- Diagram arrows must use the same stroke width.
- Every slide must have a clear focal point.

---

## 10. Reusable Slide Layouts

Use only 5–6 layout templates.

### Layout A — Cover / Closing

Use for:

- Slide 1 Title
- Slide 18 Closing

Structure:

```text
large title left
short tagline
large image/shape right
small footer
```

### Layout B — Problem / Insight

Use for:

- Problem slide
- Existing tools fail slide
- Target user slide

Structure:

```text
title top
2–3 large cards
one statistic or quote
source note bottom
```

### Layout C — Process Flow

Use for:

- Product overview
- Hero workflow
- MLOps roadmap

Structure:

```text
title top
horizontal flow in center
short explanation below
```

### Layout D — Technical Explanation

Use for:

- p10/p50/p90
- Decision engine
- AI role
- System architecture

Structure:

```text
title top
left explanation
right diagram / formula / card
```

### Layout E — Product UI

Use for:

- Daily Planning Workspace UI

Structure:

```text
title top
large screenshot center/right
callout labels around screenshot
```

### Layout F — Metrics / Impact

Use for:

- Business impact
- Case Study alignment

Structure:

```text
title top
metric cards grid
small explanation or formula
```

---

## 11. Core Components to Build

### 11.1 Slide Component

```tsx
export function Slide({ children, variant = 'default' }) {
  return (
    <section className={`slide slide-${variant}`}>
      <div className="slide-bg" />
      {children}
    </section>
  );
}
```

### 11.2 Title Component

```tsx
export function Title({ eyebrow, title, subtitle }) {
  return (
    <div className="title-block">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
```

### 11.3 ImageSlot Component

```tsx
export function ImageSlot({ src, alt, label }) {
  return (
    <div className="image-slot">
      {src ? <img src={src} alt={alt} /> : <div className="placeholder">{label}</div>}
    </div>
  );
}
```

CSS:

```css
.image-slot {
  width: 760px;
  height: 460px;
  border-radius: 34px;
  overflow: hidden;
  background: var(--cream);
  border: 2px solid rgba(99,70,54,0.18);
}

.image-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

### 11.4 StatCard Component

```tsx
export function StatCard({ value, label, source }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {source && <div className="stat-source">{source}</div>}
    </div>
  );
}
```

### 11.5 UncertaintyBar Component

This should become your deck’s signature visual.

```tsx
export function UncertaintyBar({ p10, p50, p90, recommendation }) {
  const min = p10;
  const max = p90;
  const pos = ((recommendation - min) / (max - min)) * 100;

  return (
    <div className="uncertainty-card">
      <div className="range-labels">
        <span>p10 {p10}</span>
        <span>p50 {p50}</span>
        <span>p90 {p90}</span>
      </div>
      <div className="uncertainty-bar">
        <div className="marker p10" />
        <div className="marker p50" />
        <div className="marker p90" />
        <div className="recommendation-marker" style={{ left: `${pos}%` }}>
          <span>{recommendation}</span>
        </div>
      </div>
      <div className="range-caption">Recommended prep marker inside demand uncertainty range</div>
    </div>
  );
}
```

### 11.6 DecisionCard Component

```tsx
export function DecisionCard({ sku, forecast, prep, reason, tone }) {
  return (
    <div className={`decision-card ${tone}`}>
      <div className="sku-name">{sku}</div>
      <div className="forecast-line">Expected demand: {forecast}</div>
      <div className="prep-line">Recommended prep: {prep}</div>
      <p>{reason}</p>
    </div>
  );
}
```

### 11.7 SourceNote Component

```tsx
export function SourceNote({ children }) {
  return <div className="source-note">Source: {children}</div>;
}
```

Use this on statistics and competitor slides.

---

## 12. Slide Content Mapping

Use your approved deck outline:

```text
1. Title / one-liner
2. Problem: daily bakery prep uncertainty
3. Why existing tools fail + competitor analysis
4. Target user and moment of use
5. Product overview
6. Hero workflow
7. Forecast uncertainty: p10/p50/p90
8. Decision engine: waste vs stockout cost
9. AI role: LightGBM + Gemini, grounded not hallucinated
11. System architecture
12. Daily Planning Workspace UI
13. Business impact metrics
14. MLOps / POS-ERP scalability + roadmap
15. Case Study 8 / MSME inclusion alignment
18. Closing ask / final tagline
```

You can preserve numbering to match your outline, or renumber sequentially in the final deck.

Recommended final count:

```text
15 slides total
```

This is a good length for a hackathon pitch deck.

---

## 13. Detailed Slide Design Instructions

## Slide 1 — Title / One-Liner

### Layout

Use Layout A.

### Content

```text
Predictory
The decision layer between yesterday’s sales and tomorrow’s bake.

AI-assisted daily planning for bakery MSMEs.
```

### Visual

Use a warm bakery background or SVG decorative crop from the template.

Add one small line diagram:

```text
Yesterday’s Sales → Predictory → Tomorrow’s Bake Plan
```

### Design

- Big serif title
- Brown text
- Teal arrow/accent
- Minimal text

---

## Slide 2 — Problem: Daily Bakery Prep Uncertainty

### Layout

Use Layout B.

### Content blocks

```text
Overprep
End-of-day waste, ingredient cost, labor waste

Underprep
Peak-hour stockouts, lost margin, unhappy customers

Manual planning
Spreadsheet averages, intuition, no uncertainty, no audit trail
```

### Statistics

Use these stat cards:

```text
1.05B tonnes
Global food waste generated in 2022
UNEP Food Waste Index 2024

17,000 tonnes/day
Malaysia food waste, SWCorp-cited reporting

39.5%
MSME contribution to Malaysia GDP in 2024
DOSM MSME Performance 2024
```

### Design

Use 3 stat cards at the bottom or right side.

### Accuracy note

Do not say “2026 Malaysia food waste statistics” unless you verify a newer source. Use:

```text
Latest authoritative/publicly cited figures available.
```

---

## Slide 3 — Existing Tools Fail + Competitor Analysis

### Layout

Use Layout B or table layout.

### Main line

```text
POS tells you what sold. Inventory tells you what remains.
Neither tells you the economically rational prep plan for tomorrow.
```

### Competitor table

Keep the table short. Use 4 categories only on-slide:

```text
POS / Restaurant systems
Inventory / purchasing tools
Bakery ERP
Predictory
```

Detailed speaker notes can mention Apicbase, MarketMan, xtraCHEF, Lightspeed, FlexiBake, BakeSmart, Cybake.

### On-slide comparison

| Category | Strength | Gap |
|---|---|---|
| POS | records transactions | does not reveal lost demand from stockouts |
| Inventory tools | tracks stock and purchasing | does not optimize prep under uncertainty |
| Bakery ERP | manages production/orders | heavier, less focused on explainable MSME decision support |
| Predictory | forecasts uncertainty and optimizes prep | built for daily planning decisions |

### Design

Use four vertical cards instead of a huge table if possible.

---

## Slide 4 — Target User and Moment of Use

### Layout

Use Layout B.

### Content

```text
Target user:
3–10 outlet bakery-cafe MSMEs
Central kitchen + outlet-level prep
Operations manager / owner-operator

Moment of use:
Every evening after sales close, before tomorrow’s production starts.
```

### Visual

Timeline:

```text
8 PM Sales Close
→ Predictory Generates Plan
→ Manager Reviews
→ Prep + Reorder Plan Approved
→ Morning Production
```

### Image placeholder

Use a placeholder for:

```text
operator checking daily plan / bakery kitchen / prep table
```

---

## Slide 5 — Product Overview

### Layout

Use Layout C.

### Flow

```text
Inputs → Intelligence → Actions
```

Inputs:

```text
sales · stock · waste · BOM · weather · manager notes
```

Intelligence:

```text
p10/p50/p90 forecast · cost optimizer · Gemini explanation
```

Actions:

```text
prep plan · reorder list · risk alerts · approval trail
```

### Design

Use 3 large rounded cards connected by arrows.

---

## Slide 6 — Hero Workflow

### Layout

Use Layout C.

### Workflow

```text
1. Import sales + stock data
2. Forecast demand range
3. Optimize prep quantity
4. Convert prep to ingredient needs
5. Explain with Gemini
6. Approve / edit / audit
```

### Visual

Horizontal process with 6 steps.

Use teal for forecast/AI steps and brown for operator steps.

---

## Slide 7 — Forecast Uncertainty: p10/p50/p90

### Layout

Use Layout D.

### Content

```text
A single forecast hides risk.
Predictory forecasts a demand range:

p10 = low-demand scenario
p50 = expected demand
p90 = high-demand scenario
```

### Example

```text
Butter Croissant · KLCC · Morning
p10 = 82
p50 = 100
p90 = 125
```

### Visual

Use `UncertaintyBar` component.

### Design

Make this slide very visual. Do not overload it with explanation.

---

## Slide 8 — Decision Engine: Waste vs Stockout Cost

### Layout

Use Layout D.

### Content

```text
The recommendation is not automatically p50.
It depends on which mistake is more expensive.
```

Formula:

```text
stockout_cost = selling_price - unit_cost
waste_cost = unit_cost - salvage_value
critical_ratio = stockout_cost / (stockout_cost + waste_cost)
```

### Visual

Two cards:

```text
Butter Croissant
Expected demand: 100
Recommended prep: 105
Reason: stockout cost is higher

Plain Baguette
Expected demand: 100
Recommended prep: 90
Reason: waste cost is higher
```

### Speaker emphasis

This slide proves Predictory is a decision engine, not just a forecast dashboard.

---

## Slide 9 — AI Role: LightGBM + Gemini

### Layout

Use Layout D.

### Main line

```text
AI predicts and explains, but does not hallucinate business-critical numbers.
```

### Layer table

| Layer | Role |
|---|---|
| LightGBM prototype | forecasts p50 expected demand |
| Residual bands | produce p10/p90 uncertainty |
| Optimizer | decides prep using cost tradeoff |
| Gemini | explains and parses notes |
| Human | approves or edits |

### Callout

```text
Gemini explains the decision.
It does not invent the forecast or prep quantity.
```

---

## Slide 11 — System Architecture

### Layout

Use Layout C or technical diagram.

### Blocks

```text
Data Sources
POS / CSV / inventory / waste / BOM / manager notes

Forecasting Layer
LightGBM p50 + residual p10/p90

Decision Layer
Cost-aware prep optimizer + BOM replenishment

AI Explanation Layer
Gemini explanation + manager-note parser

Operator Layer
Daily Planning Workspace + approval/audit
```

### Tech stack labels

Small footer:

```text
Next.js · FastAPI · SQLAlchemy · LightGBM · Gemini via LiteLLM · PostgreSQL/SQLite
```

### Design

Use 5 blocks, not a complex microservice diagram.

---

## Slide 12 — Daily Planning Workspace UI

### Layout

Use Layout E.

### Content

Show a large UI screenshot or wireframe.

Callouts:

```text
Action Summary
Model Badge
Top Actions
Uncertainty Bar
Recommended Prep
Ingredient Shortage
Gemini Explanation
Approval Drawer
Audit Preview
```

### Image placeholder

Use a consistent screenshot frame:

```text
1200px × 680px
rounded corners
subtle shadow
cream/white background
```

---

## Slide 13 — Business Impact Metrics

### Layout

Use Layout F.

### Main metric

```text
Mismatch cost = waste cost × waste units + stockout cost × stockout units
```

### Metric cards

```text
Estimated mismatch cost reduction
RM saved vs naive prep

Food waste prevented
Units/kg avoided from overprep

Stockout exposure reduced
Lost-margin risk avoided

Planning time saved
Less spreadsheet/manual planning
```

### Accuracy note

Use “estimated” and “demo validation” language unless you have real customer data.

---

## Slide 14 — MLOps / POS-ERP Scalability + Roadmap

### Layout

Use Layout C.

### Production loop

```text
POS/ERP sync
→ feature table
→ train/backtest model
→ model registry
→ champion/challenger promotion
→ daily forecast run
→ prep optimizer
→ approval
→ feedback loop
```

### Roadmap columns

```text
Now
Daily Planning Workspace, LightGBM prototype, p10/p50/p90, optimizer, Gemini explanation

Next
POS/ERP integration, real backtesting, model registry, role-based access

Later
supplier messaging, multi-language workflows, multi-outlet calibration
```

### Important line

```text
We do not manually retrain one model per store.
The production design trains a global model across outlets, SKUs, and dayparts.
```

---

## Slide 15 — Case Study 8 / MSME Inclusion Alignment

### Layout

Use Layout F.

### Content

```text
MSMEs often have POS data but not data science teams.
Predictory turns existing operational data into daily decisions.
```

### Impact bullets

```text
Improves productivity
Reduces manual planning effort
Supports cost control
Reduces food waste exposure
Makes decision intelligence accessible to small operators
```

### Stats

```text
39.5% Malaysia GDP contribution by MSMEs in 2024
8.10M MSME employment in Malaysia
1.06M+ MSME establishments
```

### Speaker note

Position inclusion as business capability, not charity.

---

## Slide 18 — Closing

### Layout

Use Layout A.

### Closing tagline

```text
Forecast uncertainty.
Optimize prep.
Explain every decision.
```

### Final line

```text
Yesterday’s data should not sit in a dashboard.
It should help tomorrow’s bakery team make a better decision.
```

### Ask

```text
We are seeking validation, pilot partners, and support to connect Predictory to real bakery POS/ERP data after finals.
```

---

## 14. Export Workflow

## 14.1 Preview locally

```bash
npm run dev
```

Create routes like:

```text
/slide/1
/slide/2
...
/deck
```

Or use one page that renders all slides vertically.

## 14.2 Export each slide with Playwright

Create:

```text
scripts/export-slides.ts
```

Example:

```ts
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const slideCount = 15;
const outDir = path.resolve('export/png');
fs.mkdirSync(outDir, { recursive: true });

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });

  for (let i = 1; i <= slideCount; i++) {
    const num = String(i).padStart(2, '0');
    await page.goto(`http://localhost:5173/slide/${i}`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `${outDir}/slide-${num}.png`, fullPage: false });
  }

  await browser.close();
}

main();
```

Run:

```bash
npm run dev
node scripts/export-slides.ts
```

Better: use `tsx`.

```bash
npm install -D tsx
npx tsx scripts/export-slides.ts
```

## 14.3 Import into Canva

In Canva:

```text
Create blank 16:9 presentation
Upload exported PNG slides
Set each PNG as full-slide background
Do not manually resize inconsistently
Export final PDF/PPT
```

## 14.4 Import into PowerPoint

In PowerPoint:

```text
Design → Slide Size → Widescreen 16:9
Insert → Pictures → each slide PNG
Set position: x=0, y=0, width=13.333in, height=7.5in
```

---

## 15. Accuracy Workflow

Since pitch deck accuracy matters, maintain a separate content file.

```text
src/slides/content.ts
```

Example:

```ts
export const stats = {
  globalFoodWaste: {
    value: '1.05B tonnes',
    label: 'global food waste generated in 2022',
    source: 'UNEP Food Waste Index Report 2024',
  },
  malaysiaFoodWaste: {
    value: '17,000 tonnes/day',
    label: 'Malaysia food waste, SWCorp-cited reporting',
    source: 'The Star / SWCorp-cited figure',
  },
};
```

Never hardcode statistics separately in multiple slide files.

If a statistic changes, update it in one place.

---

## 16. Consistency QA Checklist

Before final export, check every slide:

### Layout

```text
[ ] Slide is 1920×1080
[ ] Title is aligned consistently
[ ] Margins follow the same system
[ ] Cards use the same radius
[ ] Image placeholders use consistent aspect ratio
[ ] Footer/source note is in the same position
```

### Typography

```text
[ ] No more than 2 fonts
[ ] No tiny text below 18px
[ ] Headings use consistent size
[ ] Body copy is not paragraph-heavy
[ ] Bold text is used sparingly
```

### Colors

```text
[ ] Background matches theme
[ ] Brown used for main text
[ ] Teal used only for AI/data/decision highlights
[ ] Red used only for risk/warning
[ ] Green used only for sustainability/positive impact
```

### Content accuracy

```text
[ ] Statistics have source notes
[ ] Simulated data is disclosed honestly
[ ] Gemini is not described as forecasting demand
[ ] LightGBM is not described as production-validated unless true
[ ] Competitor claims are fair and not exaggerated
```

### Deck story

```text
[ ] Problem is clear
[ ] Target user is specific
[ ] Product workflow is linear
[ ] p10/p50/p90 is understandable
[ ] Decision engine is clearly explained
[ ] AI role is grounded
[ ] Business impact is measurable
[ ] Closing tagline is memorable
```

---

## 17. Gemini Code Assist Prompt

Use this prompt with Gemini Code Assist.

```text
You are helping me build a coded HTML/React pitch deck for a hackathon product called Predictory.

Predictory is the decision layer between yesterday’s sales and tomorrow’s bake. It is an AI-assisted daily planning copilot for bakery MSMEs. It forecasts demand uncertainty by outlet/SKU/daypart, converts p10/p50/p90 into cost-aware prep recommendations, expands prep into ingredient replenishment through BOM, and uses Gemini to explain the recommendation without hallucinating numbers.

I want a highly consistent 16:9 pitch deck generated in React + TypeScript using a fixed 1920×1080 slide size.

Design requirements:
- Use the uploaded beige/brown bakery SVG template as the visual style reference.
- Warm bakery palette: beige background, brown text, cream cards.
- Add teal accent only for AI/data/decision intelligence elements.
- Use only 2 fonts.
- Use reusable layout components, not custom CSS per slide.
- Every slide must use the same spacing, typography scale, card radius, and footer/source style.
- Build reusable components: Slide, Title, StatCard, ImageSlot, FlowRow, UncertaintyBar, DecisionCard, SourceNote, Footer.
- Export-ready at 1920×1080 using Playwright screenshots.

Deck slides:
1. Title / one-liner
2. Problem: daily bakery prep uncertainty with statistics
3. Why existing tools fail + competitor analysis
4. Target user and moment of use
5. Product overview
6. Hero workflow
7. Forecast uncertainty: p10/p50/p90
8. Decision engine: waste vs stockout cost
9. AI role: LightGBM + Gemini, grounded not hallucinated
10. System architecture
11. Daily Planning Workspace UI
12. Business impact metrics
13. MLOps / POS-ERP scalability + roadmap
14. Case Study 8 / MSME inclusion alignment
15. Closing ask / final tagline

Important accuracy rules:
- Do not claim Gemini predicts demand.
- Do not claim production accuracy from simulated data.
- Do not overclaim competitor weaknesses.
- Use source notes for statistics.
- Keep every slide concise and visual.

Please generate the project structure, theme file, reusable components, CSS, sample slide implementations, and a Playwright export script.
```

---

## 18. Recommended Division of Work

Since you are lead designer, you should own:

```text
theme.ts
layout rules
component system
slide visual consistency
export workflow
Canva/PPT final assembly
```

Let teammates provide:

```text
final statistics
competitor source links
architecture diagram content
UI screenshots
model metrics
business impact numbers
```

Do not let everyone edit slide visuals. They can edit the content file or comment on copy.

Recommended team workflow:

```text
Designer lead owns React slide files.
Team edits content in Markdown/Google Docs.
Designer transfers approved copy into coded deck.
```

This prevents design inconsistency.

---

## 19. Version Control Rules

Use Git even for the deck.

Branch:

```text
design/html-pitch-deck
```

Commit structure:

```text
feat(theme): add Predictory deck visual system
feat(components): add slide layout components
feat(slides): add first pass slide content
feat(export): add Playwright PNG export
fix(copy): update problem statistics source notes
fix(layout): align architecture slide spacing
```

Do not name commits:

```text
final
final2
realfinal
lastone
```

---

## 20. Final Assembly Workflow

### Step 1 — Freeze content

Use the deck content MD as source.

### Step 2 — Build coded slides

Implement all slides in React.

### Step 3 — Review in browser

Check each slide at full screen.

### Step 4 — Export PNG

Use Playwright.

### Step 5 — Assemble in Canva

One PNG per slide.

### Step 6 — Add speaker notes separately

Canva/PPT speaker notes can be separate from the image slide.

### Step 7 — Export PDF

Use PDF for submission.

### Step 8 — Backup export

Also export PPTX if required.

---

## 21. Main Warning

Do not manually redesign each slide in Canva after exporting.

If you need changes:

```text
change source code
re-export PNG
replace slide in Canva/PPT
```

This preserves consistency.

Manual edits should only be emergency fixes.

---

## 22. Final Design Principle

Every slide should feel like it belongs to the same system.

Use the same repeated visual language:

```text
warm bakery background
brown primary text
cream rounded cards
teal AI/data accents
uncertainty bar motif
clean decision cards
small source footer
```

The deck should feel like:

```text
a serious AI operations product for bakery MSMEs
```

not:

```text
a cafe menu
an academic report
an overdesigned startup template
random Canva slides
```

---

## 23. Best Final Output

Final deliverables:

```text
predictory-slide-deck/
  source React project

export/png/
  slide-01.png
  slide-02.png
  ...

Predictory_Pitch_Deck.pdf
Predictory_Pitch_Deck.pptx or Canva link
```

Also keep:

```text
assets/original-template/Beige and Brown Simple Bakery Pitch Deck Presentation.zip
```

Yes, keep the SVG ZIP file. It is part of your visual source material.

