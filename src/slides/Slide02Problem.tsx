import { LayoutB } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { StatCard } from "../components/StatCard";
import { Title } from "../components/Title";
import { stats } from "./content";

export function Slide02Problem() {
  return (
    <Slide source="UNEP 2024; The Star citing SWCorp; DOSM MSME Performance 2024">
      <LayoutB
        heading={<Title title="Every evening, bakeries must bet on tomorrow's demand." />}
        body={
          <div className="stack-lg">
            <div className="problem-grid">
              <article className="card">
                <h3>Overprep</h3>
                <p>Leftover pastries, ingredient cost, and labor waste.</p>
              </article>
              <article className="card">
                <h3>Underprep</h3>
                <p>Peak-hour stockouts, lost margin, and missed customer demand.</p>
              </article>
              <article className="card">
                <h3>Manual planning risk</h3>
                <p>Spreadsheet averages and intuition hide uncertainty and no audit trail.</p>
              </article>
            </div>
            <div className="stats-grid">
              <StatCard {...stats.globalFoodWaste} />
              <StatCard {...stats.malaysiaFoodWaste} />
              <StatCard {...stats.msmeGdp} />
            </div>
          </div>
        }
      />
    </Slide>
  );
}
