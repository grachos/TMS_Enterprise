import { useState } from 'react';
import { Plus, Search, Eye, Printer, Download, ChevronLeft, ChevronRight, FileText, CheckCircle, XCircle } from 'lucide-react';

const mockCumplidos = Array.from({ length: 10 }, (_, i) => ({
  id: `CUM-${String(i + 1).padStart(4, '0')}`,
  remesa: `REM-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2026, 5, (i * 2) + 1).toLocaleDateString('es-CO'),
  cliente: ['Distribuidora ABC', 'Comercial XYZ', 'Industrias 123'][i % 3],
  conductor: ['Carlos Pérez', 'Juan Gómez', 'Pedro Martínez'][i % 3],
  origen: ['Bogotá', 'Cali', 'Medellín'][i % 3],
  destino: ['Medellín', 'Barranquilla', 'Cali'][(i + 1) % 3],
  recibidoConforme: i % 3 !== 0,
  novedades: i % 3 === 1 ? 'Mercancía con empaque dañado' : null,
}));

export default function CumplidosList() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockCumplidos.filter((c) =>
    c.id.toLowerCase().includes(search.toLowerCase()) ||
    c.remesa.toLowerCase().includes(search.toLowerCase()) ||
    c.cliente.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Cumplidos de Entrega</h1>
          <p className="page-subtitle">Registro de entregas y conformidad del cliente</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><Download className="h-4 w-4" /> Exportar</button>
          <button className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Nuevo Cumplido</button>
        </div>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar cumplido, remesa, cliente..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Cumplido</th><th>Remesa</th><th>Fecha</th><th>Cliente</th><th>Conductor</th><th>Ruta</th><th>Conforme</th><th>Novedades</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((c) => (
              <tr key={c.id}>
                <td className="font-medium text-primary-600">{c.id}</td>
                <td className="text-surface-500">{c.remesa}</td>
                <td className="text-surface-500">{c.fecha}</td>
                <td>{c.cliente}</td><td>{c.conductor}</td>
                <td>{c.origen} → {c.destino}</td>
                <td>{c.recibidoConforme
                  ? <span className="badge-success"><CheckCircle className="mr-1 inline h-3 w-3" />Sí</span>
                  : <span className="badge-danger"><XCircle className="mr-1 inline h-3 w-3" />No</span>
                }</td>
                <td className="max-w-[200px] truncate text-xs text-surface-500">{c.novedades || '-'}</td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5"><Printer className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {currentPage.length === 0 && (
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron cumplidos</p></div></td></tr>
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
