import { useState } from 'react';
import { Plus, Search, Eye, Edit2, ChevronLeft, ChevronRight, FileText, Shield } from 'lucide-react';

const mockSeguros = Array.from({ length: 10 }, (_, i) => ({
  id: `POL-${String(i + 1).padStart(5, '0')}`,
  tipo: ['SOAT', 'Contractual', 'Extracontractual', 'Todo Riesgo'][i % 4],
  aseguradora: ['Seguros del Estado', 'Colpatria', 'Suramericana', 'Liberty'][i % 4],
  tomador: 'Transportes TMS SAS',
  vehiculo: ['XYZ-123', 'ABC-456', 'DEF-789', 'GHI-012'][i % 4],
  fechaInicio: new Date(2026, 4 + i, 1).toLocaleDateString('es-CO'),
  fechaVencimiento: new Date(2026, 10 + i, 1).toLocaleDateString('es-CO'),
  valorPrima: Math.floor(Math.random() * 2000000) + 500000,
  estado: i % 4 === 0 ? 'vencido' : 'vigente',
}));

export default function SegurosList() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockSeguros.filter((s) =>
    s.id.toLowerCase().includes(search.toLowerCase()) ||
    s.aseguradora.toLowerCase().includes(search.toLowerCase()) ||
    s.vehiculo.toLowerCase().includes(search.toLowerCase()) ||
    s.tipo.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Seguros</h1>
          <p className="page-subtitle">Gestión de pólizas y seguros de la flota</p>
        </div>
        <button className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Nueva Póliza</button>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar por póliza, aseguradora, vehículo..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Póliza</th><th>Tipo</th><th>Aseguradora</th><th>Tomador</th><th>Vehículo</th><th>Inicio</th><th>Vencimiento</th><th>Prima</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((s) => (
              <tr key={s.id}>
                <td className="font-medium text-primary-600">{s.id}</td>
                <td>{s.tipo}</td>
                <td>{s.aseguradora}</td>
                <td className="text-xs text-surface-500">{s.tomador}</td>
                <td>{s.vehiculo}</td>
                <td className="text-surface-500">{s.fechaInicio}</td>
                <td className={s.estado === 'vencido' ? 'text-danger-600' : 'text-surface-500'}>{s.fechaVencimiento}</td>
                <td className="font-medium">{formatCurrency(s.valorPrima)}</td>
                <td><span className={s.estado === 'vigente' ? 'badge-success' : 'badge-danger'}>{s.estado}</span></td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5"><Edit2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {currentPage.length === 0 && (
              <tr><td colSpan={10}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron pólizas</p></div></td></tr>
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
