import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Search, Filter, Download, Eye, FileText, CheckCircle, XCircle, Printer,
  ChevronLeft, ChevronRight, DollarSign
} from 'lucide-react';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import { StatsCard } from '../../../components/ui/StatsCard';
import { Modal } from '../../../components/ui/Modal';
import toast from 'react-hot-toast';

const mockFacturas = Array.from({ length: 12 }, (_, i) => ({
  id: `FAC-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2026, 4, i + 1).toLocaleDateString('es-CO'),
  cliente: ['Distribuidora ABC', 'Comercial XYZ', 'Industrias 123', 'Almacenes SAS'][i % 4],
  nit: ['900.123.456-7', '800.789.012-3', '700.345.678-9'][i % 3],
  valor: Math.floor(Math.random() * 15000000) + 2000000,
  saldo: Math.floor(Math.random() * 5000000),
  vencimiento: new Date(2026, 5, i * 5).toLocaleDateString('es-CO'),
  estado: ['emitida', 'aprobada', 'enviada', 'pagada', 'vencida', 'cancelada'][i % 6],
}));

const formatCurrency = (value) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

export default function FacturacionList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedFactura, setSelectedFactura] = useState(null);

  const filtered = mockFacturas.filter((f) =>
    f.id.toLowerCase().includes(search.toLowerCase()) ||
    f.cliente.toLowerCase().includes(search.toLowerCase())
  );
  const perPage = 10;
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  const handleAprobar = async (id) => {
    await new Promise((r) => setTimeout(r, 500));
    toast.success(`Factura ${id} aprobada exitosamente`);
  };

  const handleAnular = async (id) => {
    await new Promise((r) => setTimeout(r, 500));
    toast.success(`Factura ${id} anulada`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Facturación</h1>
          <p className="page-subtitle">Gestión de facturación a clientes</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><Download className="h-4 w-4" /> Exportar</button>
          <button className="btn-primary btn-sm" onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4" /> Nueva Factura
          </button>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          icon={DollarSign} label="Facturación del Mes" value="$ 458,000,000"
          trend="+12.5%" trendUp color="text-success-600 bg-success-100"
        />
        <StatsCard
          icon={FileText} label="Facturas Pendientes" value="8"
          trend="-3" trendUp={false} color="text-warning-600 bg-warning-100"
        />
        <StatsCard
          icon={CheckCircle} label="Cartera al Día" value="$ 320,000,000"
          trend="70%" trendUp color="text-info-600 bg-info-100"
        />
        <StatsCard
          icon={XCircle} label="Vencidas" value="$ 45,000,000"
          trend="+5%" trendUp={false} color="text-danger-600 bg-danger-100"
        />
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <input type="text" placeholder="Buscar factura, cliente, NIT..." value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
          </div>
          <select className="select w-auto">
            <option>Todos los estados</option>
            <option>Emitida</option><option>Aprobada</option><option>Enviada</option>
            <option>Pagada</option><option>Vencida</option><option>Cancelada</option>
          </select>
          <select className="select w-auto">
            <option>Último mes</option><option>Este mes</option><option>Este trimestre</option>
          </select>
          <button className="btn-primary btn-sm">Generar Reporte</button>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Factura</th><th>Fecha</th><th>Cliente</th><th>NIT</th>
              <th>Valor</th><th>Saldo</th><th>Vencimiento</th><th>Estado</th><th className="w-24">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((fac) => (
              <tr key={fac.id} className="cursor-pointer" onClick={() => setSelectedFactura(fac)}>
                <td className="font-medium text-primary-600">{fac.id}</td>
                <td className="text-surface-500">{fac.fecha}</td>
                <td>{fac.cliente}</td>
                <td className="text-xs text-surface-500">{fac.nit}</td>
                <td className="font-medium">{formatCurrency(fac.valor)}</td>
                <td className={fac.saldo > 0 ? 'text-warning-600 font-medium' : 'text-success-600'}>
                  {formatCurrency(fac.saldo)}
                </td>
                <td className="text-surface-500">{fac.vencimiento}</td>
                <td><StatusBadge status={fac.estado} /></td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center gap-1">
                    <button className="btn-ghost btn-sm p-1.5" title="Ver detalle"><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5" title="Imprimir"><Printer className="h-4 w-4" /></button>
                    {fac.estado === 'emitida' && (
                      <button className="btn-ghost btn-sm p-1.5 text-success-600" title="Aprobar"
                        onClick={() => handleAprobar(fac.id)}><CheckCircle className="h-4 w-4" /></button>
                    )}
                    {(fac.estado === 'emitida' || fac.estado === 'aprobada') && (
                      <button className="btn-ghost btn-sm p-1.5 text-danger-600" title="Anular"
                        onClick={() => handleAnular(fac.id)}><XCircle className="h-4 w-4" /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-500">Mostrando {page * perPage + 1} a {Math.min((page + 1) * perPage, filtered.length)} de {filtered.length}</p>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="btn-secondary btn-sm">
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} onClick={() => setPage(i)} className={`btn-sm ${page === i ? 'btn-primary' : 'btn-secondary'}`}>
              {i + 1}
            </button>
          ))}
          <button onClick={() => setPage(Math.min(pages - 1, page + 1))} disabled={page >= pages - 1} className="btn-secondary btn-sm">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Create Invoice Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)}
        title="Nueva Factura" size="lg"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setShowCreateModal(false)}>Cancelar</button>
            <button className="btn-primary" onClick={() => { toast.success('Factura creada'); setShowCreateModal(false); }}>
              Crear Factura
            </button>
          </>
        }>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div><label className="label">Cliente *</label><select className="select"><option>Distribuidora ABC</option></select></div>
            <div><label className="label">Fecha de Emisión</label><input className="input" type="date" defaultValue={new Date().toISOString().split('T')[0]} /></div>
            <div><label className="label">Días de Crédito</label><input className="input" type="number" defaultValue={30} /></div>
            <div><label className="label">Período de Facturación</label><select className="select"><option>Semanal</option><option>Quincenal</option><option selected>Mensual</option></select></div>
          </div>
          <div className="divider" />
          <h4 className="font-medium">Liquidaciones a incluir</h4>
          <div className="rounded-lg border border-surface-200 p-4 dark:border-surface-700">
            <p className="text-sm text-surface-500">Selecciona las liquidaciones aprobadas pendientes de facturación</p>
            <p className="mt-2 text-xs text-surface-400">(Integración con módulo de liquidaciones)</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
