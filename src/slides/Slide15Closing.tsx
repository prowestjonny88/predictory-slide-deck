import { LayoutA } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { coreCopy } from "./content";

export function Slide15Closing() {
  return (
    <Slide variant="cover">
      <LayoutA
        heading={<Title title="Bake less blind. Waste less. Sell more." subtitle={coreCopy.oneLiner} />}
        body={
          <div className="cover-visual">
            <p className="flow-big">Forecast uncertainty.</p>
            <p className="flow-big">Optimize prep.</p>
            <p className="flow-big">Explain every decision.</p>
            <p className="cover-note">
              We are seeking validation, pilot partners, and support to connect Predictory to real bakery POS/ERP
              data after finals.
            </p>
          </div>
        }
      />
    </Slide>
  );
}
