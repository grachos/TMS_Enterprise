import { TrendingUp, TrendingDown } from 'lucide-react';

export function StatsCard({ label, value, trend, trendUp, icon: Icon, color, onClick }) {
  return (
    <div
      className={`kpi-card ${onClick ? 'cursor-pointer hover:shadow-card-hover' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className={`rounded-lg p-2 ${color || 'bg-primary-100 text-primary-600 dark:bg-primary-900/30'}`}>
          {Icon && <Icon className="h-5 w-5" />}
        </div>
        {trend !== undefined && (
          <span className={trendUp ? 'kpi-trend-up' : 'kpi-trend-down'}>
            {trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {trend}
          </span>
        )}
      </div>
      <p className="kpi-value">{value}</p>
      <p className="kpi-label">{label}</p>
    </div>
  );
}
