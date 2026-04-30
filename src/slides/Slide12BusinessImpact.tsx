import { LayoutF } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { impactBullets } from "./content";

export function Slide12BusinessImpact() {
  return (
    <Slide variant="impact">
      <LayoutF
        heading={<Title title="Impact measured in waste, stockouts, cost, and time." />}
        body={
          <div className="impact-grid">
            <article className="card card-accent">
              <h3>Core metric</h3>
              <p>Mismatch cost = waste cost x waste units + stockout cost x stockout units.</p>
            </article>
            {impactBullets.map((item) => (
              <article key={item} className="card">
                <p>{item}</p>
              </article>
            ))}
          </div>
        }
      />
    </Slide>
  );
}
