import { useState } from 'react';
import {
  BarChart3, TrendingUp, TrendingDown, Truck, DollarSign, Clock,
  CheckCircle, AlertTriangle, Download, CalendarDays
} from 'lucide-react';

const indicadores = [
  { nombre: 'OTIF (On Time In Full)', valor: '94.2%', tendencia: '+2.1%', positiva: true, meta: '95%' },
  { nombre: 'Utilización Flota', valor: '82%', tendencia: '+5%', positiva: true, meta: '85%' },
  { nombre: 'Entregas a Tiempo', valor: '96.8%', tendencia: '+1.2%', positiva: true, meta: '97%' },
  { nombre: 'Rentabilidad por Viaje', valor: '15.3%', tendencia: '-0.8%', positiva: false, meta: '18%' },
  { nombre: 'Reclamos por Cada 100 Viajes', valor: '2.1', tendencia: '-0.5', positiva: true, meta: '< 3' },
  { nombre: 'Costos Operativos / Km', valor: '$ 4,850', tendencia: '+3.2%', positiva: false, meta: '$ 4,500' },
];

export default function IndicadoresDashboard() {
  const [periodo, setPeriodo] = useState('month');

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Indicadores de Gestión</h1>
          <p className="page-subtitle">KPIs operativos y financieros</p>
        </div>
        <div className="flex items-center gap-3">
          <select value={periodo} onChange={(e) => setPeriodo(e.target.value)} className="select w-40">
            <option value="week">Esta Semana</option>
            <option value="month">Este Mes</option>
            <option value="quarter">Este Trimestre</option>
            <option value="year">Este Año</option>
          </select>
          <button className="btn-secondary btn-sm"><Download className="h-4 w-4" /> Exportar</button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {indicadores.map((ind) => (
          <div key={ind.nombre} className="kpi-card">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-medium text-surface-600 dark:text-surface-400">{ind.nombre}</h3>
              <span className={`text-xs ${ind.positiva ? 'text-success-600' : 'text-danger-600'}`}>
                Meta: {ind.meta}
              </span>
            </div>
            <p className="kpi-value">{ind.valor}</p>
            <div className="mt-2 flex items-center gap-2">
              <span className={ind.positiva ? 'kpi-trend-up' : 'kpi-trend-down'}>
                {ind.positiva ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {ind.tendencia}
              </span>
              <span className="text-xs text-surface-500">vs periodo anterior</span>
            </div>
            {/* Mini progress bar */}
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-200 dark:bg-surface-700">
              <div
                className={`h-full rounded-full ${ind.positiva ? 'bg-success-500' : 'bg-danger-500'}`}
                style={{ width: ind.valor }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Charts placeholder */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 text-lg font-semibold">Viajes por Mes</h3>
          <div className="flex h-64 items-center justify-center rounded-lg bg-surface-50 dark:bg-surface-800">
            <BarChart3 className="h-12 w-12 text-surface-300 dark:text-surface-600" />
            <p className="ml-2 text-surface-500">(Gráfico de barras - Recharts)</p>
          </div>
        </div>
        <div className="card">
          <h3 className="mb-4 text-lg font-semibold">Rentabilidad por Cliente</h3>
          <div className="flex h-64 items-center justify-center rounded-lg bg-surface-50 dark:bg-surface-800">
            <DollarSign className="h-12 w-12 text-surface-300 dark:text-surface-600" />
            <p className="ml-2 text-surface-500">(Gráfico de donut - Recharts)</p>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="card border-l-4 border-l-warning-500">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 text-warning-500" />
          <div>
            <h4 className="font-medium text-warning-800 dark:text-warning-300">Alertas de Gestión</h4>
            <ul className="mt-2 space-y-1 text-sm text-surface-600 dark:text-surface-400">
              <li>• Rentabilidad por debajo de la meta mínima (15.3% vs 18%)</li>
              <li>• Costos operativos por km han aumentado 3.2% este mes</li>
              <li>• 2 clientes están cerca del límite de crédito</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
