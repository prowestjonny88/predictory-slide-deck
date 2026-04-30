import { LayoutF } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { StatCard } from "../components/StatCard";
import { Title } from "../components/Title";
import { stats } from "./content";

export function Slide14MSMEAlignment() {
  return (
    <Slide source="DOSM MSME Performance 2024; DOSM Economic Census 2023 profile">
      <LayoutF
        heading={<Title title="Making decision intelligence accessible to MSMEs." />}
        body={
          <div className="impact-grid">
            <article className="card card-accent">
              <h3>Inclusion through capability</h3>
              <p>
                Predictory helps small operators use existing operational data to run explainable, cost-aware daily
                planning without enterprise analyst teams.
              </p>
            </article>
            <StatCard {...stats.msmeGdp} />
            <StatCard {...stats.msmeEmployment} />
            <StatCard {...stats.msmeEstablishments} />
          </div>
        }
      />
    </Slide>
  );
}
