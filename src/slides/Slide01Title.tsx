import { LayoutA } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { coreCopy } from "./content";

export function Slide01Title() {
  return (
    <Slide variant="cover">
      <LayoutA
        heading={<Title title={coreCopy.productName} subtitle={coreCopy.oneLiner} />}
        body={
          <div className="cover-visual">
            <p className="flow-big">Yesterday's Sales</p>
            <p className="flow-arrow">Predictory</p>
            <p className="flow-big">Tomorrow's Bake Plan</p>
            <p className="cover-note">{coreCopy.subtitle}</p>
          </div>
        }
      />
    </Slide>
  );
}
