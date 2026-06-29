import { useState } from 'react';
import { Plus, Search, Eye, Printer, Download, ChevronLeft, ChevronRight, FileText, DollarSign } from 'lucide-react';

const mockLiquidaciones = Array.from({ length: 10 }, (_, i) => ({
  id: `LIQ-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2026, 5, i + 1).toLocaleDateString('es-CO'),
  conductor: ['Carlos Pérez', 'Juan Gómez', 'Pedro Martínez', 'Luis Rodríguez'][i % 4],
  viaje: `MF-2026-${String(i + 1).padStart(3, '0')}`,
  totalIngresos: Math.floor(Math.random() * 5000000) + 1000000,
  totalEgresos: Math.floor(Math.random() * 2000000) + 500000,
  estado: ['pendiente', 'aprobada', 'pagada', 'rechazada'][i % 4],
}));

const estadoConfig = {
  pendiente: { label: 'Pendiente', class: 'badge-warning' },
  aprobada: { label: 'Aprobada', class: 'badge-info' },
  pagada: { label: 'Pagada', class: 'badge-success' },
  rechazada: { label: 'Rechazada', class: 'badge-danger' },
};

export default function LiquidacionesList() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockLiquidaciones.filter((l) =>
    l.id.toLowerCase().includes(search.toLowerCase()) ||
    l.conductor.toLowerCase().includes(search.toLowerCase()) ||
    l.viaje.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Liquidaciones</h1>
          <p className="page-subtitle">Liquidación de viajes y conductores</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><Download className="h-4 w-4" /> Exportar</button>
          <button className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Nueva Liquidación</button>
        </div>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar liquidación, conductor, viaje..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Liquidación</th><th>Fecha</th><th>Conductor</th><th>Viaje</th><th>Ingresos</th><th>Egresos</th><th>Neto</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((l) => {
              const estado = estadoConfig[l.estado] || { label: l.estado, class: 'badge-neutral' };
              const neto = l.totalIngresos - l.totalEgresos;
              return (
                <tr key={l.id}>
                  <td className="font-medium text-primary-600">{l.id}</td>
                  <td className="text-surface-500">{l.fecha}</td>
                  <td>{l.conductor}</td>
                  <td className="text-surface-500">{l.viaje}</td>
                  <td className="font-medium text-success-600">{formatCurrency(l.totalIngresos)}</td>
                  <td className="text-danger-600">{formatCurrency(l.totalEgresos)}</td>
                  <td className={`font-medium ${neto >= 0 ? 'text-success-600' : 'text-danger-600'}`}>{formatCurrency(neto)}</td>
                  <td><span className={estado.class}>{estado.label}</span></td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                      <button className="btn-ghost btn-sm p-1.5"><Printer className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {currentPage.length === 0 && (
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron liquidaciones</p></div></td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-500">Mostrando {(page * perPage) + 1} a {Math.min((page + 1) * perPage, filtered.length)} de {filtered.length}</p>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="btn-secondary btn-sm"><ChevronLeft className="h-4 w-4" /></button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} onClick={() => setPage(i)} className={`btn-sm ${page === i ? 'btn-primary' : 'btn-secondary'}`}>{i + 1}</button>
          ))}
          <button onClick={() => setPage(Math.min(pages - 1, page + 1))} disabled={page >= pages - 1} className="btn-secondary btn-sm"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}
