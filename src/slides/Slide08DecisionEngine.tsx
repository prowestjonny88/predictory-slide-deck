import { DecisionCard } from "../components/DecisionCard";
import { LayoutD } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { decisionExamples } from "./content";

export function Slide08DecisionEngine() {
  return (
    <Slide variant="technical">
      <LayoutD
        heading={<Title title="The right prep quantity depends on which mistake is more expensive." />}
        left={
          <article className="card stack-md">
            <p>stockout_cost = selling_price - unit_cost</p>
            <p>waste_cost = unit_cost - salvage_value</p>
            <p>critical_ratio = stockout_cost / (stockout_cost + waste_cost)</p>
            <p>
              Recommendation shifts toward p90 when stockout cost dominates, and toward p10/p50 when waste cost
              dominates.
            </p>
          </article>
        }
        right={
          <div className="stack-md">
            <DecisionCard {...decisionExamples.croissant} tone="positive" />
            <DecisionCard {...decisionExamples.baguette} tone="warning" />
          </div>
        }
      />
    </Slide>
  );
}
