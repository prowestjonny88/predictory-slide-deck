export const coreCopy = {
  productName: "Predictory",
  oneLiner: "The decision layer between yesterday's sales and tomorrow's bake.",
  subtitle:
    "An AI-assisted daily planning copilot for bakery MSMEs that recommends what to prep, what to reorder, and why.",
  caution:
    "Gemini explains structured model and optimizer outputs. It does not invent demand forecasts or prep quantities.",
} as const;

export const stats = {
  globalFoodWaste: {
    value: "1.05B tonnes",
    label: "Global food waste generated in 2022",
    source: "UNEP Food Waste Index Report 2024",
  },
  malaysiaFoodWaste: {
    value: "17,000 tonnes/day",
    label: "Malaysia food waste (SWCorp-cited reporting)",
    source: "The Star citing SWCorp",
  },
  msmeGdp: {
    value: "39.5%",
    label: "Malaysia GDP contribution by MSMEs (2024)",
    source: "DOSM MSME Performance 2024",
  },
  msmeEmployment: {
    value: "8.10M",
    label: "MSME employment in Malaysia",
    source: "DOSM MSME Performance 2024",
  },
  msmeEstablishments: {
    value: "1.06M+",
    label: "MSME establishments in Malaysia",
    source: "DOSM Economic Census 2023 profile",
  },
} as const;

export const flow = {
  hero: [
    "Import sales + stock",
    "Forecast p10/p50/p90",
    "Optimize prep with cost tradeoff",
    "Expand to ingredient needs",
    "Explain with Gemini",
    "Approve/edit and audit",
  ],
  productionLoop: [
    "POS/ERP sync",
    "Feature table generation",
    "Train and backtest",
    "Model registry and promotion",
    "Daily forecast run",
    "Optimizer + approval + feedback",
  ],
} as const;

export const forecastExample = {
  outlet: "KLCC Mall",
  sku: "Butter Croissant",
  daypart: "Morning",
  p10: 82,
  p50: 100,
  p90: 125,
} as const;

export const decisionExamples = {
  croissant: {
    sku: "Butter Croissant",
    expectedDemand: 100,
    recommendedPrep: 105,
    reason: "Stockout cost is higher than waste cost.",
  },
  baguette: {
    sku: "Plain Baguette",
    expectedDemand: 100,
    recommendedPrep: 90,
    reason: "Waste cost is higher than stockout cost.",
  },
} as const;

export const competitorRows = [
  {
    category: "POS systems",
    strength: "Captures transactions and sales history",
    gap: "Cannot infer lost demand from stockouts",
  },
  {
    category: "Inventory tools",
    strength: "Tracks stock and purchasing workflows",
    gap: "Does not optimize prep under uncertainty",
  },
  {
    category: "Bakery ERP",
    strength: "Supports recipes, production, and compliance",
    gap: "Can be heavy for MSME decision-centric daily planning",
  },
  {
    category: "Predictory",
    strength: "Forecast + cost-aware prep decision + explanation",
    gap: "Prototype stage; needs POS/ERP production integrations",
  },
] as const;

export const impactBullets = [
  "Estimated mismatch cost reduction vs naive prep baseline",
  "Food waste exposure reduced by better overprep control",
  "Stockout exposure reduced in high-risk dayparts",
  "Planning time saved from manual spreadsheet workflow",
] as const;
