import { useState } from 'react';
import { Plus, Search, Eye, Printer, Download, ChevronLeft, ChevronRight, FileText, DollarSign, CheckCircle } from 'lucide-react';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import { StatsCard } from '../../../components/ui/StatsCard';

const mockPagos = Array.from({ length: 12 }, (_, i) => ({
  id: `PAG-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2026, 5, i + 1).toLocaleDateString('es-CO'),
  proveedor: ['Transportadora 1 SAS', 'Combustibles XYZ', 'Talleres ABC', 'Seguros del Estado'][i % 4],
  concepto: ['Servicio transporte', 'Combustible', 'Mantenimiento', 'Póliza seguro'][i % 4],
  valor: Math.floor(Math.random() * 5000000) + 500000,
  formaPago: ['transferencia', 'cheque', 'efectivo'][i % 3],
  estado: ['pendiente', 'aprobado', 'pagado', 'rechazado'][i % 4],
  facturaRef: `FAC-${String(i + 1).padStart(4, '0')}`,
}));

const estadoConfig = {
  pendiente: { label: 'Pendiente', class: 'badge-warning' },
  aprobado: { label: 'Aprobado', class: 'badge-info' },
  pagado: { label: 'Pagado', class: 'badge-success' },
  rechazado: { label: 'Rechazado', class: 'badge-danger' },
};

export default function PagosList() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockPagos.filter((p) =>
    p.id.toLowerCase().includes(search.toLowerCase()) ||
    p.proveedor.toLowerCase().includes(search.toLowerCase()) ||
    p.concepto.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Pagos</h1>
          <p className="page-subtitle">Gestión de pagos a proveedores</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><Download className="h-4 w-4" /> Exportar</button>
          <button className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Nuevo Pago</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard icon={DollarSign} label="Total Pendiente" value="$ 12,500,000" color="text-warning-600 bg-warning-100" />
        <StatsCard icon={DollarSign} label="Pagado este Mes" value="$ 18,200,000" trend="+8%" trendUp color="text-success-600 bg-success-100" />
        <StatsCard icon={FileText} label="Por Aprobar" value="4" color="text-info-600 bg-info-100" />
        <StatsCard icon={CheckCircle} label="Total Proveedores" value="12" color="text-primary-600 bg-primary-100" />
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar pago, proveedor, concepto..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Pago</th><th>Fecha</th><th>Proveedor</th><th>Concepto</th><th>Factura Ref.</th><th>Valor</th><th>Forma Pago</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((p) => {
              const estado = estadoConfig[p.estado] || { label: p.estado, class: 'badge-neutral' };
              return (
                <tr key={p.id}>
                  <td className="font-medium text-primary-600">{p.id}</td>
                  <td className="text-surface-500">{p.fecha}</td>
                  <td>{p.proveedor}</td>
                  <td>{p.concepto}</td>
                  <td className="text-surface-500">{p.facturaRef}</td>
                  <td className="font-medium">{formatCurrency(p.valor)}</td>
                  <td>{p.formaPago}</td>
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
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron pagos</p></div></td></tr>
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
