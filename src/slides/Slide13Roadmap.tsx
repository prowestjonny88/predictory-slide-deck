import { FlowRow } from "../components/FlowRow";
import { LayoutC } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { flow } from "./content";

export function Slide13Roadmap() {
  return (
    <Slide>
      <LayoutC
        heading={<Title title="From prototype to POS-connected learning loop." />}
        body={
          <div className="stack-lg">
            <FlowRow steps={flow.productionLoop.map((title) => ({ title }))} />
            <div className="three-col-flow">
              <article className="card">
                <h3>Now</h3>
                <p>Workspace-first prototype, p10/p50/p90, optimizer, explanation, approval audit.</p>
              </article>
              <article className="card">
                <h3>Next</h3>
                <p>POS/ERP sync, real backtesting, model registry, role-based access.</p>
              </article>
              <article className="card">
                <h3>Later</h3>
                <p>Multi-outlet calibration, supplier messaging, multilingual support, ASEAN expansion.</p>
              </article>
            </div>
          </div>
        }
      />
    </Slide>
  );
}
