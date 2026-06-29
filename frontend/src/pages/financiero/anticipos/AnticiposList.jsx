import { useState } from 'react';
import { Plus, Search, Eye, Edit2, ChevronLeft, ChevronRight, FileText, DollarSign } from 'lucide-react';

const mockAnticipos = Array.from({ length: 10 }, (_, i) => ({
  id: `ANT-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2026, 5, i + 1).toLocaleDateString('es-CO'),
  conductor: ['Carlos Pérez', 'Juan Gómez', 'Pedro Martínez', 'Luis Rodríguez'][i % 4],
  viaje: `MF-2026-${String(i + 1).padStart(3, '0')}`,
  valor: Math.floor(Math.random() * 1000000) + 200000,
  tipo: ['viaticos', 'combustible', 'peajes', 'otros'][i % 4],
  estado: ['solicitado', 'aprobado', 'entregado', 'liquidado', 'rechazado'][i % 5],
}));

const estadoConfig = {
  solicitado: { label: 'Solicitado', class: 'badge-warning' },
  aprobado: { label: 'Aprobado', class: 'badge-info' },
  entregado: { label: 'Entregado', class: 'badge-primary' },
  liquidado: { label: 'Liquidado', class: 'badge-success' },
  rechazado: { label: 'Rechazado', class: 'badge-danger' },
};

export default function AnticiposList() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockAnticipos.filter((a) =>
    a.id.toLowerCase().includes(search.toLowerCase()) ||
    a.conductor.toLowerCase().includes(search.toLowerCase()) ||
    a.viaje.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Anticipos</h1>
          <p className="page-subtitle">Gestión de anticipos a conductores</p>
        </div>
        <button className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Nuevo Anticipo</button>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar anticipo, conductor, viaje..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Anticipo</th><th>Fecha</th><th>Conductor</th><th>Viaje</th><th>Valor</th><th>Tipo</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((a) => {
              const estado = estadoConfig[a.estado] || { label: a.estado, class: 'badge-neutral' };
              return (
                <tr key={a.id}>
                  <td className="font-medium text-primary-600">{a.id}</td>
                  <td className="text-surface-500">{a.fecha}</td>
                  <td>{a.conductor}</td>
                  <td className="text-surface-500">{a.viaje}</td>
                  <td className="font-medium">{formatCurrency(a.valor)}</td>
                  <td>{a.tipo}</td>
                  <td><span className={estado.class}>{estado.label}</span></td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                      <button className="btn-ghost btn-sm p-1.5"><Edit2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {currentPage.length === 0 && (
              <tr><td colSpan={8}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron anticipos</p></div></td></tr>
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
