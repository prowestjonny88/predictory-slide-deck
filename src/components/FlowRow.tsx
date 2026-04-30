type FlowStep = {
  title: string;
  detail?: string;
  tone?: "default" | "accent";
};

export function FlowRow({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="flow-row">
      {steps.map((step, index) => (
        <div key={step.title} className={`flow-step ${step.tone === "accent" ? "flow-step-accent" : ""}`}>
          <p className="flow-title">
            {index + 1}. {step.title}
          </p>
          {step.detail ? <p className="flow-detail">{step.detail}</p> : null}
        </div>
      ))}
    </div>
  );
}
