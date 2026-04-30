import { FlowRow } from "../components/FlowRow";
import { LayoutC } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Subtitle } from "../components/Subtitle";
import { Title } from "../components/Title";

export function Slide10Architecture() {
  return (
    <Slide>
      <LayoutC
        heading={
          <>
            <Title title="A practical architecture for a real daily planning loop." />
            <Subtitle>
              Data sources &rarr; forecasting layer &rarr; decision layer &rarr; AI explanation layer &rarr; operator
              approval layer
            </Subtitle>
          </>
        }
        body={
          <FlowRow
            steps={[
              { title: "Data sources", detail: "POS/CSV sales, stock, waste, BOM, weather, notes" },
              { title: "Forecasting", detail: "LightGBM p50 + residual p10/p90" },
              { title: "Decision", detail: "Cost-aware prep and BOM replenishment" },
              { title: "AI explanation", detail: "Gemini explanation + note parser", tone: "accent" },
              { title: "Operator", detail: "Workspace, approval drawer, and audit trail" },
            ]}
          />
        }
      />
    </Slide>
  );
}
