import { useState } from 'react';
import { Plus, Search, Eye, Edit2, ChevronLeft, ChevronRight, FileText } from 'lucide-react';

const mockNotas = Array.from({ length: 8 }, (_, i) => ({
  id: `NC-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2026, 5, i + 1).toLocaleDateString('es-CO'),
  concepto: ['Ajuste contable', 'Diferencia cambiaria', 'Reclasificación', 'Corrección error'][i % 4],
  tipo: i % 2 === 0 ? 'crédito' : 'débito',
  valor: Math.floor(Math.random() * 2000000) + 100000,
  cuentaContable: `1${i + 2}${i % 3 + 1}0${i + 1}`,
  usuario: ['Admin', 'Ana Facturación', 'Juan Tesorería'][i % 3],
  estado: ['registrada', 'aprobada', 'contabilizada', 'anulada'][i % 4],
}));

const estadoConfig = {
  registrada: { label: 'Registrada', class: 'badge-neutral' },
  aprobada: { label: 'Aprobada', class: 'badge-info' },
  contabilizada: { label: 'Contabilizada', class: 'badge-success' },
  anulada: { label: 'Anulada', class: 'badge-danger' },
};

export default function NotasContablesList() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockNotas.filter((n) =>
    n.id.toLowerCase().includes(search.toLowerCase()) ||
    n.concepto.toLowerCase().includes(search.toLowerCase()) ||
    n.cuentaContable.includes(search)
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Notas Contables</h1>
          <p className="page-subtitle">Ajustes y registros contables</p>
        </div>
        <button className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Nueva Nota</button>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar nota, concepto, cuenta..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Nota</th><th>Fecha</th><th>Concepto</th><th>Tipo</th><th>Valor</th><th>Cuenta Contable</th><th>Usuario</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((n) => {
              const estado = estadoConfig[n.estado] || { label: n.estado, class: 'badge-neutral' };
              return (
                <tr key={n.id}>
                  <td className="font-medium text-primary-600">{n.id}</td>
                  <td className="text-surface-500">{n.fecha}</td>
                  <td className="max-w-[200px] truncate">{n.concepto}</td>
                  <td><span className={n.tipo === 'crédito' ? 'badge-success' : 'badge-danger'}>{n.tipo}</span></td>
                  <td className="font-medium">{formatCurrency(n.valor)}</td>
                  <td className="text-xs text-surface-500">{n.cuentaContable}</td>
                  <td>{n.usuario}</td>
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
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron notas contables</p></div></td></tr>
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
