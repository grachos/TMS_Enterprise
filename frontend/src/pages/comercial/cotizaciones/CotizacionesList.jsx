import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, Download, Eye, Printer, ChevronLeft, ChevronRight, FileText } from 'lucide-react';

const mockCotizaciones = Array.from({ length: 12 }, (_, i) => ({
  id: `COT-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2026, 5, i + 1).toLocaleDateString('es-CO'),
  cliente: ['Distribuidora ABC', 'Comercial XYZ', 'Industrias 123', 'Almacenes SAS'][i % 4],
  origen: ['Bogotá', 'Cali', 'Medellín', 'Barranquilla'][i % 4],
  destino: ['Medellín', 'Bogotá', 'Barranquilla', 'Santa Marta'][(i + 2) % 4],
  valor: Math.floor(Math.random() * 5000000) + 500000,
  estado: ['vigente', 'aprobada', 'vencida', 'rechazada'][i % 4],
  vigencia: new Date(2026, 5 + (i % 3), 15).toLocaleDateString('es-CO'),
}));

const estadoConfig = {
  vigente: { label: 'Vigente', class: 'badge-info' },
  aprobada: { label: 'Aprobada', class: 'badge-success' },
  vencida: { label: 'Vencida', class: 'badge-danger' },
  rechazada: { label: 'Rechazada', class: 'badge-neutral' },
};

export default function CotizacionesList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockCotizaciones.filter((c) =>
    c.id.toLowerCase().includes(search.toLowerCase()) ||
    c.cliente.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Cotizaciones</h1>
          <p className="page-subtitle">Gestión de cotizaciones de transporte</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><Download className="h-4 w-4" /> Exportar</button>
          <button onClick={() => navigate('/comercial/cotizaciones/nuevo')} className="btn-primary btn-sm">
            <Plus className="h-4 w-4" /> Nueva Cotización
          </button>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <input type="text" placeholder="Buscar cotización, cliente..." value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
          </div>
          <button className="btn-secondary btn-sm"><Filter className="h-4 w-4" /> Filtros</button>
          <select className="select w-auto"><option>Todos los estados</option><option>Vigente</option><option>Aprobada</option><option>Vencida</option><option>Rechazada</option></select>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Cotización</th><th>Fecha</th><th>Cliente</th><th>Origen</th><th>Destino</th><th>Valor</th><th>Vigencia</th><th>Estado</th><th className="w-24">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((cot) => {
              const estado = estadoConfig[cot.estado];
              return (
                <tr key={cot.id} className="cursor-pointer" onClick={() => navigate(`/comercial/cotizaciones/${cot.id}`)}>
                  <td className="font-medium text-primary-600">{cot.id}</td>
                  <td className="text-surface-500">{cot.fecha}</td>
                  <td>{cot.cliente}</td><td>{cot.origen}</td><td>{cot.destino}</td>
                  <td className="font-medium">{formatCurrency(cot.valor)}</td>
                  <td className="text-surface-500">{cot.vigencia}</td>
                  <td><span className={estado.class}>{estado.label}</span></td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-1">
                      <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                      <button className="btn-ghost btn-sm p-1.5"><Printer className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {currentPage.length === 0 && (
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron cotizaciones</p></div></td></tr>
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
