type DecisionCardProps = {
  sku: string;
  expectedDemand: number;
  recommendedPrep: number;
  reason: string;
  tone?: "neutral" | "positive" | "warning";
};

export function DecisionCard({
  sku,
  expectedDemand,
  recommendedPrep,
  reason,
  tone = "neutral",
}: DecisionCardProps) {
  return (
    <article className={`card decision-card decision-${tone}`}>
      <p className="decision-sku">{sku}</p>
      <p className="decision-line">Expected demand: {expectedDemand}</p>
      <p className="decision-line">Recommended prep: {recommendedPrep}</p>
      <p className="decision-reason">{reason}</p>
    </article>
  );
}
