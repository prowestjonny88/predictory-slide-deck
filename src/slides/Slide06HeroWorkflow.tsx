import { FlowRow } from "../components/FlowRow";
import { LayoutC } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { flow } from "./content";

export function Slide06HeroWorkflow() {
  return (
    <Slide>
      <LayoutC
        heading={<Title title="From yesterday's sales to tomorrow's bake plan." />}
        body={<FlowRow steps={flow.hero.map((item) => ({ title: item, tone: item.includes("Gemini") ? "accent" : "default" }))} />}
      />
    </Slide>
  );
}
