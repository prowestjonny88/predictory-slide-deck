import { ComponentType } from "react";
import { Slide01Title } from "./slides/Slide01Title";
import { Slide02Problem } from "./slides/Slide02Problem";
import { Slide03ExistingTools } from "./slides/Slide03ExistingTools";
import { Slide04TargetUser } from "./slides/Slide04TargetUser";
import { Slide05ProductOverview } from "./slides/Slide05ProductOverview";
import { Slide06HeroWorkflow } from "./slides/Slide06HeroWorkflow";
import { Slide07ForecastUncertainty } from "./slides/Slide07ForecastUncertainty";
import { Slide08DecisionEngine } from "./slides/Slide08DecisionEngine";
import { Slide09AIRole } from "./slides/Slide09AIRole";
import { Slide10Architecture } from "./slides/Slide10Architecture";
import { Slide11WorkspaceUI } from "./slides/Slide11WorkspaceUI";
import { Slide12BusinessImpact } from "./slides/Slide12BusinessImpact";
import { Slide13Roadmap } from "./slides/Slide13Roadmap";
import { Slide14MSMEAlignment } from "./slides/Slide14MSMEAlignment";
import { Slide15Closing } from "./slides/Slide15Closing";

export type SlideEntry = {
  id: number;
  key: string;
  title: string;
  Component: ComponentType;
};

export const slides: SlideEntry[] = [
  { id: 1, key: "title", title: "Title / One-liner", Component: Slide01Title },
  { id: 2, key: "problem", title: "Problem", Component: Slide02Problem },
  { id: 3, key: "existing-tools", title: "Existing tools + competitors", Component: Slide03ExistingTools },
  { id: 4, key: "target-user", title: "Target user and moment of use", Component: Slide04TargetUser },
  { id: 5, key: "product-overview", title: "Product overview", Component: Slide05ProductOverview },
  { id: 6, key: "hero-workflow", title: "Hero workflow", Component: Slide06HeroWorkflow },
  { id: 7, key: "forecast-uncertainty", title: "Forecast uncertainty", Component: Slide07ForecastUncertainty },
  { id: 8, key: "decision-engine", title: "Decision engine", Component: Slide08DecisionEngine },
  { id: 9, key: "ai-role", title: "AI role", Component: Slide09AIRole },
  { id: 10, key: "architecture", title: "System architecture", Component: Slide10Architecture },
  { id: 11, key: "workspace", title: "Daily Planning Workspace", Component: Slide11WorkspaceUI },
  { id: 12, key: "business-impact", title: "Business impact", Component: Slide12BusinessImpact },
  { id: 13, key: "roadmap", title: "Roadmap", Component: Slide13Roadmap },
  { id: 14, key: "msme-alignment", title: "MSME alignment", Component: Slide14MSMEAlignment },
  { id: 15, key: "closing", title: "Closing", Component: Slide15Closing },
];
