import { ImageSlot } from "../components/ImageSlot";
import { LayoutB } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";

export function Slide04TargetUser() {
  return (
    <Slide>
      <LayoutB
        heading={<Title title="Built for the operator making tomorrow's prep call." />}
        body={
          <div className="target-layout">
            <div className="card stack-md">
              <h3>Target user</h3>
              <p>3-10 outlet bakery-cafe MSMEs with central kitchen and outlet-level prep decisions.</p>
              <h3>Moment of use</h3>
              <p>
                8 PM sales close &rarr; plan generated &rarr; manager review &rarr; approved prep and replenishment
                before morning production.
              </p>
            </div>
            <ImageSlot label="Operator reviewing daily prep plan" />
          </div>
        }
      />
    </Slide>
  );
}
