type StatCardProps = {
  value: string;
  label: string;
  source?: string;
};

export function StatCard({ value, label, source }: StatCardProps) {
  return (
    <article className="card stat-card">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
      {source ? <p className="stat-source">{source}</p> : null}
    </article>
  );
}
