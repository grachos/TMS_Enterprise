import { useState } from 'react';
import { Download, FileText, BarChart3, PieChart, TrendingUp, CalendarDays, Filter, ChevronRight, Eye } from 'lucide-react';

const reportes = [
  { id: 1, nombre: 'Viajes por Mes', descripcion: 'Cantidad de viajes realizados por mes', icon: BarChart3, categoria: 'Operativo' },
  { id: 2, nombre: 'Rentabilidad por Ruta', descripcion: 'Análisis de rentabilidad por ruta y cliente', icon: TrendingUp, categoria: 'Financiero' },
  { id: 3, nombre: 'Cumplimiento OTIF', descripcion: 'Indicador de entregas a tiempo y completas', icon: PieChart, categoria: 'Operativo' },
  { id: 4, nombre: 'Facturación por Cliente', descripcion: 'Resumen de facturación agrupado por cliente', icon: FileText, categoria: 'Financiero' },
  { id: 5, nombre: 'Utilización de Flota', descripcion: 'Porcentaje de uso de vehículos en el período', icon: BarChart3, categoria: 'Operativo' },
  { id: 6, nombre: 'Anticipos por Conductor', descripcion: 'Detalle de anticipos entregados por conductor', icon: FileText, categoria: 'Financiero' },
  { id: 7, nombre: 'Liquidaciones Período', descripcion: 'Resumen de liquidaciones de viajes', icon: FileText, categoria: 'Financiero' },
  { id: 8, nombre: 'Cumplidos de Entrega', descripcion: 'Reporte de cumplidos y novedades de entrega', icon: FileText, categoria: 'Operativo' },
];

export default function InformesList() {
  const [categoria, setCategoria] = useState('todas');

  const filtered = categoria === 'todas' ? reportes : reportes.filter((r) => r.categoria === categoria);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Informes</h1>
          <p className="page-subtitle">Reportes operativos y financieros</p>
        </div>
        <div className="flex items-center gap-3">
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="select w-auto">
            <option value="todas">Todas las categorías</option>
            <option value="Operativo">Operativo</option>
            <option value="Financiero">Financiero</option>
          </select>
          <button className="btn-secondary btn-sm"><Filter className="h-4 w-4" /> Más Filtros</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((reporte) => (
          <div key={reporte.id} className="card-hover flex cursor-pointer items-start gap-4 p-5">
            <div className="rounded-lg bg-primary-100 p-3 text-primary-600 dark:bg-primary-900/30">
              <reporte.icon className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{reporte.nombre}</h3>
              <p className="mt-1 text-sm text-surface-500">{reporte.descripcion}</p>
              <div className="mt-3 flex items-center gap-2">
                <span className="badge-neutral">{reporte.categoria}</span>
                <button className="btn-ghost btn-sm ml-auto"><Eye className="h-4 w-4" /> Ver</button>
                <button className="btn-ghost btn-sm"><Download className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
