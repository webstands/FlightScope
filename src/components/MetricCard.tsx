import type { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  hint: string;
  icon: ReactNode;
}

export function MetricCard({ title, value, hint, icon }: MetricCardProps) {
  return (
    <article className="metric-card card">
      <div className="metric-card__header">
        <div>
          <p className="muted small">{title}</p>
          <strong>{value}</strong>
        </div>
        <div className="metric-card__icon">{icon}</div>
      </div>
      <p className="metric-card__hint">{hint}</p>
    </article>
  );
}
