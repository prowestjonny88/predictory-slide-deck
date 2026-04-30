import { LayoutD } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { UncertaintyBar } from "../components/UncertaintyBar";
import { forecastExample } from "./content";

export function Slide07ForecastUncertainty() {
  return (
    <Slide variant="technical">
      <LayoutD
        heading={<Title title="We forecast uncertainty, not just one number." />}
        left={
          <article className="card stack-md">
            <p>
              A single-point forecast hides operational risk. Predictory exposes low, expected, and high demand
              scenarios by outlet, SKU, and daypart.
            </p>
            <p>
              <strong>{forecastExample.sku}</strong> - {forecastExample.outlet} - {forecastExample.daypart}
            </p>
          </article>
        }
        right={
          <UncertaintyBar
            p10={forecastExample.p10}
            p50={forecastExample.p50}
            p90={forecastExample.p90}
            recommendation={105}
          />
        }
      />
    </Slide>
  );
}
