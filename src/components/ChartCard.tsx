import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function ChartCard({ title, subtitle, actions, children, className }: Props) {
  return (
    <section className={`card flex flex-col ${className ?? ""}`}>
      <div className="card-header">
        <div>
          <h3 className="text-base font-semibold text-brand-textPrimary">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-brand-textSecondary">{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      <div className="card-body flex-1">{children}</div>
    </section>
  );
}
