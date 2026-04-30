# Predictory Slide Deck (HTML/React)

Code-first pitch deck source for Predictory, designed for consistent 1920x1080 exports.

## Routes

- `/` index
- `/deck` stacked preview
- `/slide/1` ... `/slide/15` export-ready single slides

## Setup

```bash
npm install
npm run dev
```

## Export PNG slides

Run dev server in one terminal, then run export in another:

```bash
npm run dev
npm run export:slides
```

Outputs are written to:

```text
export/png/slide-01.png ... slide-15.png
```

## Template SVG assets

Copy the source SVG template files into:

```text
assets/template-svg/
```

Recommended source path in this workspace:

```text
..\Beige and Brown Simple Bakery Pitch Deck Presentation\*.svg
```
