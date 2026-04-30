import { LayoutC } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";

export function Slide05ProductOverview() {
  return (
    <Slide>
      <LayoutC
        heading={<Title title="Predictory turns operating data into next-day actions." />}
        body={
          <div className="three-col-flow">
            <article className="card">
              <h3>Inputs</h3>
              <p>Sales, stock, waste, BOM, weather, promotions, manager notes.</p>
            </article>
            <article className="card card-accent">
              <h3>Intelligence</h3>
              <p>p10/p50/p90 uncertainty, cost-aware prep optimization, grounded Gemini explanation.</p>
            </article>
            <article className="card">
              <h3>Outputs</h3>
              <p>Prep plan, reorder list, risk alerts, approval trail.</p>
            </article>
          </div>
        }
      />
    </Slide>
  );
}
