# Predictory Pitch Deck Content Draft

**Purpose:** Slide-by-slide pitch deck content for Predictory, based on the latest repo guideline and current strategic direction.

**Important positioning:** This deck should follow the latest `latest_guideline/predictory_final_execution_plan_4_person_team.md`, not the old README dashboard-first demo flow.

**Core one-liner:**  
**Predictory is the decision layer between yesterday’s sales and tomorrow’s bake.**

**Deck thesis:**  
Predictory helps bakery MSMEs turn historical sales, stock, waste, and recipe data into a next-day prep and replenishment plan that is forecast-aware, cost-aware, explainable, and approved by a human operator.

---

## Sources Used

### Repo / project sources

- `latest_guideline/predictory_final_execution_plan_4_person_team.md`
  - Locks the latest direction: MLOps-ready LightGBM prototype, French Bakery demand base + FreshRetailNet grounding, LightGBM `p50` + residual `p10/p90`, cost-based optimizer, Daily Planning Workspace-first UI, model evidence, Gemini explanation, approval/audit.
- `README.md`
  - Shows the older broad positioning and stack: Next.js, FastAPI, SQLAlchemy, Alembic, Gemini/LiteLLM, dashboard/forecast/prep/replenishment/risk/copilot/scenario flow.
  - Important caveat: the deck should not follow the old dashboard-first flow.

### External sources

- UNEP Food Waste Index Report 2024
  - 1.05 billion tonnes of food waste generated globally in 2022.
  - 19% of food available to consumers was wasted at retail, food service, and household levels.
  - Food service accounted for 290 million tonnes, or 28% of total food waste.
  - URL: https://wedocs.unep.org/handle/20.500.11822/45275
- The Star / SWCorp-cited Malaysia food waste statistics
  - Malaysians produce about 17,000 tonnes of food waste daily.
  - About 24% is still edible, around 4,080 tonnes daily.
  - URL: https://www.thestar.com.my/news/education/2024/02/04/when-good-food-goes-to-waste
- The Star / SWCorp-cited solid waste composition
  - Malaysians throw away about 39,078 tonnes of solid waste daily.
  - Food is the largest domestic waste component at 30.6%.
  - URL: https://www.thestar.com.my/news/nation/2024/01/02/39000-tonnes-of-solid-waste-daily
- DOSM MSME Performance 2024
  - Malaysian MSMEs contributed 39.5% of national GDP in 2024.
  - MSMEs employed 8.10 million people, representing 48.7% of total employment.
  - URL: https://www.dosm.gov.my/portal-main/release-content/micro-small--medium-enterprises-msmes-performance-2024
- DOSM Economic Census 2023: Profile of SMEs
  - Malaysia had 1,069,831 MSME establishments.
  - Services made up 87.6% of MSME establishments.
  - URL: https://www.dosm.gov.my/portal-main/release-content/economic-census-2023-profile-of-small-and-medium-enterprises
- Competitor references:
  - Apicbase: https://get.apicbase.com/production-planning/
  - MarketMan: https://www.marketman.com/
  - xtraCHEF by Toast: https://xtrachef.com/features/inventory-management/
  - Lightspeed Restaurant inventory: https://k-series-support.lightspeedhq.com/hc/en-us/articles/4407517428891-About-Inventory
  - FlexiBake: https://www.flexibake.com/make-to-stock/
  - BakeSmart: https://bakesmart.com/
  - Cybake ISB: https://www.bakemag.com/articles/16599-cybake-launches-cybake-isb-management-system

---

# Slide 1 — Title / One-Liner

## Slide title

**Predictory**

## Main line

**The decision layer between yesterday’s sales and tomorrow’s bake.**

## Subtitle

An AI-assisted daily planning copilot for bakery MSMEs that recommends what to prep, what to reorder, and why.

## On-slide bullets

- Built for multi-outlet bakery-cafe MSMEs
- Forecasts demand uncertainty by outlet, SKU, and daypart
- Converts forecast uncertainty into prep and replenishment decisions
- Uses Gemini to explain recommendations, not invent numbers

## Visual suggestion

A clean flow visual:

```text
Yesterday’s Sales → Tomorrow’s Bake Plan
```

with Predictory in the middle.

## Speaker notes

Most bakery systems show what happened yesterday. Predictory helps the operator decide what to do tomorrow. The product is not trying to replace POS or inventory systems. It sits above them as a planning and decision layer.

## Avoid saying

- “AI bakery dashboard”
- “Autonomous supply chain”
- “Generic inventory platform”

---

# Slide 2 — Problem: Daily Bakery Prep Uncertainty

## Slide title

**Every evening, bakeries must bet on tomorrow’s demand.**

## Main message

Bakery MSMEs face a daily tradeoff: prepare too much and waste fresh food, or prepare too little and lose peak-hour sales.

## Problem bullets

- Demand changes by outlet, SKU, daypart, weather, holidays, promotions, and local events.
- Fresh bakery products have short shelf lives, so mistakes become waste quickly.
- POS sales can hide true demand because stockouts cap observed sales.
- Manual prep planning is usually based on spreadsheets, intuition, or last week’s numbers.

## Statistics to include

### Global food waste context

- In 2022, the world generated **1.05 billion tonnes of food waste**.
- That represented **19% of food available to consumers** at retail, food service, and household levels.
- Food service contributed **290 million tonnes**, or **28%** of total food waste.

Source: UNEP Food Waste Index Report 2024.

### Malaysia context

- Malaysians produce about **17,000 tonnes of food waste daily**, according to SWCorp-cited reporting.
- About **24%** of that is still edible, equal to around **4,080 tonnes of edible food daily**.
- Malaysia produces around **39,078 tonnes of solid waste daily**, with food as the largest domestic waste component at **30.6%**.

Sources: The Star citing SWCorp.

### MSME relevance

- Malaysian MSMEs contributed **39.5% of national GDP** in 2024.
- MSMEs employed **8.10 million people**, or **48.7% of Malaysia’s total employment**.
- Malaysia had **1,069,831 MSME establishments** in the Economic Census 2023 profile.

Source: DOSM.

## Slide copy option

```text
Food waste is not just an environmental problem.
For bakery MSMEs, it is a daily planning problem.

Every evening, operators must decide:
How many croissants, breads, cakes, and pastries should we prepare tomorrow?

Too much → waste.
Too little → stockout.
The cost of being wrong is paid every day.
```

## Visual suggestion

Split-screen:

```text
Overprep
- leftover pastries
- ingredient cost
- labor waste

Underprep
- sold-out shelf
- lost margin
- disappointed customers
```

## Speaker notes

The key point is not just “food waste is huge.” The key point is that bakeries make production decisions before demand is fully known. This uncertainty creates both waste and stockout risk.

---

# Slide 3 — Why Existing Tools Fail + Competitor Analysis

## Slide title

**Existing tools track operations. They don’t decide tomorrow’s bake.**

## Main message

POS, inventory, and bakery ERP systems are useful, but many stop at tracking, ordering, or scheduling. Predictory focuses on the decision layer: uncertain demand → economically rational prep plan.

## Existing tool gap

| Tool type | What it does well | What it misses |
|---|---|---|
| POS | Captures transactions and revenue | Does not reveal lost demand when stockout happens |
| Inventory tracker | Shows current stock and reorder points | Does not optimize prep under demand uncertainty |
| Bakery ERP | Helps manage recipes, orders, production, compliance | Often heavier, less MSME-friendly, not focused on explainable next-day decision support |
| Spreadsheet | Flexible and familiar | Manual, inconsistent, no p10/p50/p90 uncertainty, no audit trail |
| Generic AI chatbot | Can explain text | Unsafe if it invents forecast or prep numbers |

## Competitor analysis

| Competitor / category | What they offer | Evidence from public positioning | Gap Predictory targets |
|---|---|---|---|
| **Apicbase** | Food production planning, inventory, BOM, purchasing, multi-site operations | Apicbase supports production plans, purchase suggestions, BOM-to-PO workflows, and multi-location foodservice operations. | Strong enterprise CRP/inventory platform, but Predictory positions narrower for MSME daily planning with uncertainty-aware prep and Gemini explanation. |
| **MarketMan** | Restaurant inventory, purchasing, recipe costing, COGS, AI ordering | MarketMan positions itself around inventory, invoicing, purchasing, recipe costing, COGS, and predictive AI for smarter ordering. | Strong inventory/procurement tool, but not bakery-specific daypart prep decision copilot. |
| **xtraCHEF by Toast** | Inventory counts, COGS, actual vs theoretical inventory, depletion analytics | xtraCHEF focuses on inventory counts, inventory valuation, reports, COGS, and theoretical vs actual usage. | Strong cost/inventory analytics, but not primarily a next-day bakery prep optimizer. |
| **Lightspeed Restaurant Inventory** | Stock management, recipes, ingredients, purchase orders, production batches | Lightspeed inventory covers stock levels, reorder points, recipes, ingredients, and production batches. | Useful operational module, but Predictory’s wedge is forecast uncertainty + cost-based prep decision. |
| **FlexiBake** | Bakery ERP, production scheduling, inventory, lot tracking, forecasting, purchase orders | FlexiBake supports production scheduling based on orders, inventory, forecasts, lot tracking, and purchase orders. | Powerful bakery ERP, but likely heavier for small bakery-cafe MSMEs; Predictory can be positioned as a lightweight decision layer above existing data. |
| **BakeSmart** | Bakery POS/order management, pricing, production planning, retail/eCommerce/wholesale operations | BakeSmart focuses on integrated POS, custom orders, pricing, order errors, and production chaos. | Good bakery operations platform; Predictory differentiates on p10/p50/p90 uncertainty, prep economics, and grounded AI explanation. |
| **Cybake ISB** | In-store bakery production planning using forecasts and live sales data | Cybake ISB tells in-store bakery colleagues what to bake/make at the right times using forecasts and live sales data, with reported sales/waste impact in retail bakery contexts. | Strong closest competitor. Predictory must differentiate by MSME accessibility, explainability, Gemini note parsing, and financial tradeoff transparency. |

## Competitive positioning statement

```text
Most tools help bakeries record, count, schedule, or order.
Predictory helps them decide the economically rational prep plan under uncertainty.
```

## Visual suggestion

2x2 positioning:

```text
X-axis: Tracking → Decision Support
Y-axis: Generic Restaurant → Bakery/Perishable Focus
```

Place:

- POS/inventory tools = tracking
- Bakery ERP = bakery operations
- Predictory = decision support + bakery/perishable focus

## Speaker notes

Do not claim there are no competitors. There are serious tools in restaurant inventory, bakery ERP, and production planning. Our wedge is not “we invented inventory.” Our wedge is daily, explainable, cost-aware prep decision support for small bakery chains.

---

# Slide 4 — Target User and Moment of Use

## Slide title

**Built for the operator making tomorrow’s prep call.**

## Target user

```text
3–10 outlet bakery-cafe MSME
Central kitchen + outlet-level prep
Malaysia beachhead, ASEAN scalability
```

## Primary persona

**Operations Manager / Owner-Operator**

Responsibilities:

- Reviews yesterday’s outlet sales
- Decides tomorrow’s production quantities
- Allocates prep across outlets and dayparts
- Checks ingredient availability
- Handles last-minute manager notes or events
- Approves or edits the final plan

## Moment of use

```text
Every evening after sales close:
1. Sales and stock data are available
2. Tomorrow’s prep decision must be made
3. Ingredient shortages must be identified before morning production
4. Operators need explanations they can trust
```

## User pain

```text
“I know what sold yesterday, but I still don’t know how much to bake tomorrow.”
```

## Visual suggestion

Daily operator timeline:

```text
8 PM Sales Close
→ 8:10 PM Predictory Generates Plan
→ 8:20 PM Manager Reviews/Edits
→ 8:30 PM Prep + Ingredient Plan Approved
→ Next Morning Production Starts
```

---

# Slide 5 — Product Overview

## Slide title

**Predictory turns operating data into next-day actions.**

## One-sentence product overview

Predictory converts sales, stock, waste, and recipe data into a next-day action plan by outlet, SKU, and daypart.

## Input data

- POS sales history
- Inventory snapshots
- Waste logs
- SKU catalog and prices
- Recipe BOM
- Weather / holiday / promotion signals
- Manager notes

## Output actions

- Prep quantity recommendation
- Ingredient replenishment recommendation
- Waste risk alert
- Stockout risk alert
- Financial exposure estimate
- Gemini explanation
- Human approval / audit log

## On-slide structure

```text
Inputs
sales · stock · waste · BOM · notes

Predictory
forecast uncertainty · prep optimizer · Gemini explanation

Outputs
prep plan · reorder list · risk alerts · approval trail
```

## Speaker notes

The product is not just forecasting. Forecasting is one layer. The real output is an approved daily plan.

---

# Slide 6 — Hero Workflow

## Slide title

**From yesterday’s sales to tomorrow’s bake plan.**

## Workflow

```text
1. Import sales + stock data
2. Forecast p10 / p50 / p90 demand
3. Optimize prep using waste vs stockout cost
4. Expand prep into ingredient needs using BOM
5. Explain recommendations with Gemini
6. Manager approves, edits, or rejects
7. Decision is saved in audit log
```

## Demo story

Use one scenario:

```text
KLCC Mall · Butter Croissant · Morning
```

Narrative:

```text
Yesterday, croissants sold out during morning rush.
Tomorrow has higher expected demand.
Predictory forecasts a demand range, recommends prep above median, checks butter shortage, explains the reason, and asks the manager to approve.
```

## Visual suggestion

One horizontal pipeline with icons:

```text
POS → Forecast → Optimize → Replenish → Explain → Approve
```

## Speaker notes

Keep the demo linear. Do not jump across dashboard, forecast, prep, risk, scenario planner, and copilot pages. The latest direction is Daily Planning Workspace-first.

---

# Slide 7 — Forecast Uncertainty: p10 / p50 / p90

## Slide title

**We forecast uncertainty, not just one number.**

## Main message

A single forecast hides risk. Predictory gives a demand range so the operator can see low, expected, and high-demand scenarios.

## Definitions

```text
p10 = low demand estimate
p50 = expected / median demand
p90 = high demand estimate
```

## Example

```text
Butter Croissant · KLCC · Morning

p10 = 82
p50 = 100
p90 = 125
```

Meaning:

- Low-demand scenario: around 82 units
- Expected demand: around 100 units
- High-demand scenario: around 125 units

## Forecast engine in current plan

```text
LightGBM p50 model
+ residual p10/p90 bands
+ category/daypart fallback
```

## Speaker notes

The p10/p50/p90 numbers are not the final suggestion. They are the uncertainty range. The decision engine decides where inside that range the prep quantity should land.

## Visual suggestion

Uncertainty bar:

```text
p10 ---------- p50 ---------- p90
82             100            125
                     ↑ recommended prep marker
```

---

# Slide 8 — Decision Engine: Waste vs Stockout Cost

## Slide title

**The right prep quantity depends on which mistake is more expensive.**

## Main message

Predictory does not always recommend p50. It chooses prep based on the financial tradeoff between waste and stockout.

## Core concept

```text
Overprep cost = waste cost
Underprep cost = lost margin / stockout cost
```

## Formula

```text
stockout_cost = selling_price - unit_cost
waste_cost = unit_cost - salvage_value

critical_ratio = stockout_cost / (stockout_cost + waste_cost)
```

Interpretation:

```text
High critical ratio → stockout is expensive → prep closer to p90
Low critical ratio → waste is expensive → prep closer to p10 or p50
```

## Example A — high-margin croissant

```text
p10 = 82
p50 = 100
p90 = 125

Selling price = RM 8.50
Unit cost = RM 3.40
Stockout cost = RM 5.10
Waste cost = RM 3.40

Recommendation: prep above p50
```

## Example B — lower-margin baguette

```text
p10 = 82
p50 = 100
p90 = 125

Selling price = RM 4.00
Unit cost = RM 2.80
Stockout cost = RM 1.20
Waste cost = RM 2.80

Recommendation: prep closer to p10/p50
```

## Magic demo point

```text
Same demand forecast.
Different prep recommendation.
Because SKU economics are different.
```

## Visual suggestion

Two cards side-by-side:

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

## Speaker notes

This is the slide that proves Predictory is a decision engine. It does not simply predict demand. It recommends the economically rational prep quantity under uncertainty.

---

# Slide 9 — AI Role: LightGBM + Gemini, Grounded Not Hallucinated

## Slide title

**Two AI layers, one grounded decision.**

## Main message

Predictory uses AI where it is useful and keeps business-critical numbers grounded in model outputs and deterministic optimization.

## AI stack

| Layer | Role | What it must not do |
|---|---|---|
| LightGBM prototype | Forecasts expected demand `p50` from structured features | Does not approve decisions |
| Residual uncertainty bands | Generates p10/p90 forecast range | Does not claim certainty |
| Cost optimizer | Converts p10/p50/p90 into prep quantity | Not an LLM hallucination |
| Gemini | Explains recommendations and parses manager notes | Does not invent forecast/prep numbers |
| Human approval | Confirms, edits, or rejects plan | Keeps operator accountable |

## Gemini roles

- Explain why prep is above or below expected demand
- Summarize daily top actions
- Parse manager notes into structured adjustments
- Explain scenario changes
- Translate technical outputs into operator-friendly language

## Example Gemini explanation

```text
Expected croissant demand at KLCC is around 100, with a high-demand scenario of 125.
Because the lost margin from selling out is higher than the cost of a few leftovers,
Predictory recommends preparing slightly above expected demand.
```

## Speaker notes

This is how we avoid hallucination risk. Gemini explains structured evidence. It does not create the numbers.

---

# Slide 11 — System Architecture

## Slide title

**A practical architecture for a real daily planning loop.**

## Architecture blocks

```text
Data Sources
POS / CSV sales · stock · waste · BOM · weather · manager notes

Forecasting Layer
LightGBM p50 · residual p10/p90 · model metrics

Decision Layer
Cost-aware prep optimizer · BOM replenishment · financial risk

AI Explanation Layer
Gemini explanation · manager-note parser · daily brief

Operator Layer
Daily Planning Workspace · approval drawer · audit log
```

## Tech stack

| Layer | Stack |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind |
| Backend | FastAPI, SQLAlchemy, Alembic, Pydantic |
| ML | LightGBM, Pandas, NumPy |
| AI/LLM | Gemini via LiteLLM |
| Database | PostgreSQL production, SQLite demo |
| Workflow concept | saved forecast runs + model artifacts + audit events |

## Repo-grounded note

The latest plan defines:

- LightGBM MLOps prototype
- saved forecast run architecture
- `/daily-plan/latest`
- `/daily-plan/regenerate`
- model badge
- approval/audit
- backend services for forecast runs, optimizer, replenishment, model loader, audit

## Visual suggestion

Simple 5-block left-to-right diagram. Do not show too many files.

---

# Slide 12 — Daily Planning Workspace UI

## Slide title

**One workspace. Tomorrow’s decisions first.**

## Main message

The UI is designed around the operator’s real workflow: see top actions, inspect evidence, adjust context, approve plan.

## UI sections to show

1. **Action Summary**
   - Top prep action
   - Top reorder action
   - Top waste/stockout risk
   - Estimated mismatch cost reduction

2. **Model Badge**
   - Engine: LightGBM MLOps prototype
   - Validation window
   - WAPE / bias / coverage
   - Fallback status if needed

3. **Top Actions**
   - Outlet
   - SKU
   - Daypart
   - p10/p50/p90 bar
   - recommended prep marker
   - financial exposure

4. **Recommendation Drawer**
   - Forecast evidence
   - Cost tradeoff
   - Ingredient impact
   - Gemini explanation

5. **Manager Note Parser**
   - Parse note
   - Show structured adjustment
   - Apply / edit / ignore

6. **Approval / Audit**
   - Approve
   - Edit with reason
   - Reject with reason
   - Audit event recorded

## Visual suggestion

Use a mock UI screenshot or wireframe with labels:

- “Action Summary”
- “Uncertainty Bar”
- “Recommended Prep”
- “Why this?”
- “Approve / Edit”

## Speaker notes

This slide should show the product’s actual workflow, not a generic analytics dashboard. The first screen should answer: “What should I do tomorrow?”

---

# Slide 13 — Business Impact Metrics

## Slide title

**Impact measured in waste, stockouts, cost, and time.**

## Main message

Predictory’s value is measured by reducing the cost of wrong prep decisions.

## Core metric

```text
total_mismatch_cost =
(waste_cost × waste_units)
+
(stockout_cost × stockout_units)
```

## Impact cards

Use these as deck cards:

```text
Estimated mismatch cost reduction
RM saved vs naive prep plan
```

```text
Food waste prevented
Estimated units/kg avoided from overprep
```

```text
Stockout exposure reduced
Lost-margin risk avoided during peak dayparts
```

```text
Ingredient shortage caught earlier
BOM-driven reorder recommendations
```

```text
Planning time saved
Daily manual spreadsheet planning reduced
```

## Example wording

```text
Instead of claiming guaranteed accuracy, we compare the optimized plan against a naive human prep baseline and estimate the reduction in mismatch cost.
```

## Metrics to show if available

- WAPE
- Bias
- p10-p90 coverage
- Estimated mismatch cost delta
- Number of top actions generated
- Number of ingredient shortages detected
- Approval/edit audit count

## Speaker notes

Do not overclaim production results from simulated data. Use “estimated” and “demo validation” language unless you have real operator/POS validation.

---

# Slide 14 — MLOps / POS-ERP Scalability + Roadmap

## Slide title

**From prototype to POS-connected learning loop.**

## Main message

Predictory is designed to improve once connected to real POS/ERP data.

## Current prototype

```text
Public bakery demand base
+ POS-style demo dataset
+ LightGBM p50 model
+ residual p10/p90 bands
+ saved forecast runs
+ cost optimizer
```

## Production loop

```text
POS / ERP sync
→ feature table generation
→ model training / backtesting
→ model registry
→ champion-challenger promotion
→ daily forecast run
→ prep optimizer
→ human approval
→ actual sales/waste feedback
```

## Roadmap stages

### Stage 1 — Finals prototype

- Daily Planning Workspace
- LightGBM MLOps prototype
- p10/p50/p90 uncertainty
- Newsvendor-style optimizer
- BOM replenishment
- Gemini explanation
- Approval/audit

### Stage 2 — POS/ERP integration

- Automated sales/stock sync
- Real forecast backtesting
- Real stockout recovery
- Model registry
- Role-based access

### Stage 3 — Scaling across MSMEs

- Multi-outlet calibration
- Supplier messaging
- More languages
- Marketplace/POS integrations
- Regional ASEAN bakery/F&B expansion

## Key Q&A answer

```text
We do not manually train one model per store.
The production design trains a global model across outlets, SKUs, and dayparts,
then calibrates as each outlet accumulates data.
```

## Speaker notes

The current model is an MLOps-ready prototype, not a production-validated model. That honesty makes the pitch more defensible.

---

# Slide 15 — Case Study 8 / MSME Inclusion Alignment

## Slide title

**Making decision intelligence accessible to MSMEs.**

## Main message

Predictory helps small operators access planning capability that usually requires analysts, ERP systems, or enterprise software.

## Alignment bullets

- Helps MSMEs turn existing sales and stock data into daily decisions.
- Improves productivity by reducing manual planning time.
- Supports cost control through waste and stockout reduction.
- Improves operational resilience for multi-outlet bakery-cafe businesses.
- Gives non-technical operators understandable explanations and human control.
- Aligns with SDG 12 through food waste reduction.

## Malaysia / MSME grounding

- MSMEs contributed **39.5% of Malaysia’s GDP** in 2024.
- MSMEs employed **8.10 million people**, or **48.7%** of Malaysia’s total employment.
- Malaysia had more than **1.06 million MSME establishments** in the Economic Census profile.

## Why this is inclusive

```text
Enterprise chains can afford operations analysts and ERP workflows.
Small bakery chains usually cannot.
Predictory packages forecasting, prep optimization, and explainability into a practical daily workflow.
```

## Speaker notes

Avoid making this sound like charity. The inclusion angle is productivity and decision capability for small businesses.

---

# Slide 18 — Closing Ask / Final Tagline

## Slide title

**Bake less blind. Waste less. Sell more.**

## Closing line

```text
Predictory does not just predict tomorrow’s demand.
It recommends the economically rational prep plan under uncertainty — and explains it before the operator approves.
```

## Final tagline options

Choose one:

1. **The decision layer between yesterday’s sales and tomorrow’s bake.**
2. **Forecast uncertainty. Optimize prep. Explain every decision.**
3. **Helping bakery MSMEs bake smarter, waste less, and prevent stockouts.**
4. **From spreadsheet guesswork to explainable daily planning.**

## Closing ask options

For hackathon judges:

```text
We are seeking validation, pilot partners, and support to connect Predictory to real bakery POS/ERP data after the finals.
```

For product/pilot audience:

```text
We want to pilot Predictory with 3–10 outlet bakery-cafe operators and measure waste reduction, stockout reduction, and planning time saved.
```

## Final speaker line

```text
Yesterday’s data should not just sit in a dashboard.
It should help tomorrow’s bakery team make a better decision.
That is Predictory.
```

---

# Appendix A — Shorter 10-Slide Version

If the deck must be shorter, use this:

1. Title / one-liner
2. Problem + statistics
3. Existing tools and competitive gap
4. Target user + moment of use
5. Product overview + hero workflow
6. Forecast uncertainty p10/p50/p90
7. Decision engine: waste vs stockout cost
8. AI role: LightGBM + Gemini
9. Architecture + UI
10. Impact + roadmap + closing

---

# Appendix B — Must-Say / Must-Avoid

## Must say

- Predictory is a decision layer, not a POS replacement.
- We forecast uncertainty, not certainty.
- Prep recommendations are cost-aware.
- Gemini explains structured evidence; it does not invent numbers.
- Simulated data validates the pipeline, not production accuracy.
- POS/ERP integration replaces the synthetic layer in production.

## Must avoid

- “Gemini predicts demand.”
- “We guarantee waste reduction.”
- “Our simulated WAPE proves real-world accuracy.”
- “Autonomous supply chain.”
- “We use AI for everything.”
- “No competitors.”
- “This is just inventory management.”

---

# Appendix C — Judge Q&A Preparation

## Q: Is this just inventory software?

**Answer:**  
No. Inventory software tells you what you have. Predictory tells you what to prep tomorrow, how much ingredient stock that plan requires, and why the recommendation is economically rational under uncertainty.

## Q: Why not just use a spreadsheet average?

**Answer:**  
A spreadsheet average gives one number. Predictory estimates a range of possible demand, then chooses a prep quantity based on the cost of waste versus the cost of stockout.

## Q: Does Gemini generate the forecast?

**Answer:**  
No. Gemini explains the forecast and optimizer output. The numbers come from the forecasting and decision layers.

## Q: Is your data real?

**Answer:**  
The prototype uses public bakery transaction data and a controlled POS-style simulator for missing operational fields such as prep, stock, waste, BOM, and cost. We do not claim simulated performance as production accuracy. In production, POS/ERP data replaces the simulator.

## Q: Why LightGBM?

**Answer:**  
It is practical for structured POS-style tabular data with outlet, SKU, daypart, calendar, promo, weather, lag, and price features. It is lightweight enough for an MSME-focused prototype and fits future MLOps retraining.

## Q: How does it scale to new outlets?

**Answer:**  
The production design uses a global model across outlets, SKUs, and dayparts. New outlets begin with shared patterns and become more calibrated as their own data accumulates.

## Q: What is the strongest technical contribution?

**Answer:**  
The key contribution is not just forecasting. It is converting uncertain demand into a cost-aware prep and replenishment decision, with grounded AI explanation and human approval.

---

# Appendix D — Slide Data Source Notes

Use source labels in small text at the bottom of relevant slides.

## Problem slide sources

- UNEP Food Waste Index Report 2024
- SWCorp-cited Malaysia food waste statistics via The Star
- DOSM MSME Performance 2024
- DOSM Economic Census 2023: Profile of SMEs

## Competitor slide sources

- Apicbase official product pages
- MarketMan official product page
- xtraCHEF by Toast product/support pages
- Lightspeed Restaurant inventory support pages
- FlexiBake official product pages
- BakeSmart official product pages
- Cybake ISB article in Bake Magazine

## Technical slide sources

- Predictory latest guideline
- Predictory README
- LightGBM documentation / project reference if needed

---

# Appendix E — Recommended Visual Style

Use a clean, serious finals style:

- Dark or white background, not too flashy
- One strong flow per slide
- Avoid cluttered dashboard screenshots
- Use operator cards and decision flow visuals
- Show only 1–2 numbers per slide
- Use “evidence drawer” and “uncertainty bar” as signature UI motifs

Core visual motif:

```text
Uncertainty bar + recommended prep marker
```

This should appear repeatedly because it is the product’s strongest differentiator.
