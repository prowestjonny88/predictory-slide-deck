type UncertaintyBarProps = {
  p10: number;
  p50: number;
  p90: number;
  recommendation: number;
};

export function UncertaintyBar({ p10, p50, p90, recommendation }: UncertaintyBarProps) {
  const min = p10;
  const max = p90;
  const position = ((recommendation - min) / (max - min)) * 100;

  return (
    <article className="card uncertainty-card">
      <div className="range-labels">
        <span>p10 {p10}</span>
        <span>p50 {p50}</span>
        <span>p90 {p90}</span>
      </div>
      <div className="uncertainty-bar">
        <div className="marker marker-p10" />
        <div className="marker marker-p50" />
        <div className="marker marker-p90" />
        <div className="recommendation-marker" style={{ left: `${position}%` }}>
          <span>{recommendation}</span>
        </div>
      </div>
      <p className="range-caption">Recommended prep marker within demand uncertainty.</p>
    </article>
  );
}
