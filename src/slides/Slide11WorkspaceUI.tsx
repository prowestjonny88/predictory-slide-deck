import { ImageSlot } from "../components/ImageSlot";
import { LayoutE } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { MetricPill } from "../components/MetricPill";
import { Title } from "../components/Title";

export function Slide11WorkspaceUI() {
  return (
    <Slide>
      <LayoutE
        heading={<Title title="One workspace. Tomorrow's decisions first." />}
        body={
          <div className="workspace-layout">
            <ImageSlot label="Daily Planning Workspace mock (1200 x 680)" />
            <div className="workspace-callouts">
              <MetricPill label="Action Summary" value="Top prep + reorder + risk" />
              <MetricPill label="Model Badge" value="WAPE / bias / coverage" />
              <MetricPill label="Top Actions" value="Uncertainty bar + prep marker" />
              <MetricPill label="Why this?" value="Forecast + cost + ingredient impact" />
              <MetricPill label="Approval Drawer" value="Approve / edit / reject + audit" />
            </div>
          </div>
        }
      />
    </Slide>
  );
}
