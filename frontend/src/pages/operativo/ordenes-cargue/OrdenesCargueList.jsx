import { useState } from 'react';
import { Plus, Search, Eye, Edit2, ChevronLeft, ChevronRight, FileText, Clock } from 'lucide-react';

const mockOrdenes = Array.from({ length: 10 }, (_, i) => ({
  id: `OC-${String(i + 1).padStart(4, '0')}`,
  remesa: `REM-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2026, 5, i + 1).toLocaleDateString('es-CO'),
  cliente: ['Distribuidora ABC', 'Comercial XYZ', 'Industrias 123'][i % 3],
  origen: ['Bogotá', 'Cali', 'Medellín'][i % 3],
  destino: ['Medellín', 'Barranquilla', 'Cali'][(i + 1) % 3],
  estado: ['pendiente', 'en_curso', 'completada', 'anulada'][i % 4],
  horaProgramada: '08:00',
}));

const estadoConfig = {
  pendiente: { label: 'Pendiente', class: 'badge-warning' },
  en_curso: { label: 'En Curso', class: 'badge-info' },
  completada: { label: 'Completada', class: 'badge-success' },
  anulada: { label: 'Anulada', class: 'badge-danger' },
};

export default function OrdenesCargueList() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockOrdenes.filter((o) =>
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.remesa.toLowerCase().includes(search.toLowerCase()) ||
    o.cliente.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Órdenes de Cargue</h1>
          <p className="page-subtitle">Programación y control de cargue de mercancía</p>
        </div>
        <button className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Nueva Orden</button>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar orden, remesa, cliente..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Orden</th><th>Remesa</th><th>Fecha</th><th>Cliente</th><th>Origen</th><th>Destino</th><th>Hora</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((o) => {
              const estado = estadoConfig[o.estado] || { label: o.estado, class: 'badge-neutral' };
              return (
                <tr key={o.id}>
                  <td className="font-medium text-primary-600">{o.id}</td>
                  <td className="text-surface-500">{o.remesa}</td>
                  <td className="text-surface-500">{o.fecha}</td>
                  <td>{o.cliente}</td><td>{o.origen}</td><td>{o.destino}</td>
                  <td><span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{o.horaProgramada}</span></td>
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
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron órdenes de cargue</p></div></td></tr>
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
