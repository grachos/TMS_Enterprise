import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Printer,
  MoreVertical,
  CheckCircle,
  XCircle,
  FileText,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const mockRemesas = Array.from({ length: 15 }, (_, i) => ({
  id: `REM-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2024, 0, i + 1).toLocaleDateString('es-CO'),
  cliente: ['Distribuidora ABC', 'Comercial XYZ', 'Industrias 123', 'Almacenes SAS', 'Logística Integral'][i % 5],
  origen: ['Bogotá', 'Cali', 'Medellín', 'Barranquilla', 'Santa Marta'][i % 5],
  destino: ['Medellín', 'Bogotá', 'Cali', 'Santa Marta', 'Barranquilla'][(i + 2) % 5],
  estado: ['activo', 'en_transito', 'entregado', 'anulado', 'programado'][i % 5],
  valor: Math.floor(Math.random() * 5000000) + 500000,
  transportador: `Transportadora ${i % 3 + 1}`,
}));

const estadoConfig = {
  activo: { label: 'Activo', class: 'badge-info' },
  en_transito: { label: 'En Tránsito', class: 'badge-warning' },
  entregado: { label: 'Entregado', class: 'badge-success' },
  anulado: { label: 'Anulado', class: 'badge-danger' },
  programado: { label: 'Programado', class: 'badge-neutral' },
};

export default function RemesasList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState([]);
  const perPage = 10;
  const pages = Math.ceil(mockRemesas.length / perPage);

  const filtered = mockRemesas.filter((r) =>
    r.id.toLowerCase().includes(search.toLowerCase()) ||
    r.cliente.toLowerCase().includes(search.toLowerCase()) ||
    r.origen.toLowerCase().includes(search.toLowerCase()),
  );

  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    if (selected.length === currentPage.length) {
      setSelected([]);
    } else {
      setSelected(currentPage.map((r) => r.id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Remesas</h1>
          <p className="page-subtitle">Gestión de envíos y guías de transporte</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm">
            <Download className="h-4 w-4" />
            Exportar
          </button>
          <button
            onClick={() => navigate('/operativo/remesas/nuevo')}
            className="btn-primary btn-sm"
          >
            <Plus className="h-4 w-4" />
            Nueva Remesa
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <input
              type="text"
              placeholder="Buscar por remesa, cliente, origen..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }}
              className="input pl-10"
            />
          </div>
          <button className="btn-secondary btn-sm">
            <Filter className="h-4 w-4" />
            Filtros
          </button>
          <select className="select w-auto">
            <option value="">Todos los estados</option>
            <option value="activo">Activo</option>
            <option value="en_transito">En Tránsito</option>
            <option value="entregado">Entregado</option>
            <option value="anulado">Anulado</option>
            <option value="programado">Programado</option>
          </select>
          <select className="select w-auto">
            <option value="">Todas las fechas</option>
            <option value="today">Hoy</option>
            <option value="week">Esta semana</option>
            <option value="month">Este mes</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th className="w-10">
                <input
                  type="checkbox"
                  checked={selected.length === currentPage.length && currentPage.length > 0}
                  onChange={toggleAll}
                  className="rounded border-surface-300"
                />
              </th>
              <th>Remesa</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Origen</th>
              <th>Destino</th>
              <th>Transportador</th>
              <th>Valor</th>
              <th>Estado</th>
              <th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((remesa) => {
              const estado = estadoConfig[remesa.estado] || { label: remesa.estado, class: 'badge-neutral' };
              return (
                <tr
                  key={remesa.id}
                  className={`cursor-pointer ${selected.includes(remesa.id) ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''}`}
                  onClick={() => navigate(`/operativo/remesas/${remesa.id}`)}
                >
                  <td onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selected.includes(remesa.id)}
                      onChange={() => toggleSelect(remesa.id)}
                      className="rounded border-surface-300"
                    />
                  </td>
                  <td className="font-medium text-primary-600">{remesa.id}</td>
                  <td className="text-surface-500">{remesa.fecha}</td>
                  <td>{remesa.cliente}</td>
                  <td>{remesa.origen}</td>
                  <td>{remesa.destino}</td>
                  <td>{remesa.transportador}</td>
                  <td className="font-medium">{formatCurrency(remesa.valor)}</td>
                  <td>
                    <span className={estado.class}>{estado.label}</span>
                  </td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-1">
                      <button className="btn-ghost btn-sm p-1.5" title="Ver detalle">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="btn-ghost btn-sm p-1.5" title="Imprimir">
                        <Printer className="h-4 w-4" />
                      </button>
                      <button className="btn-ghost btn-sm p-1.5" title="Más opciones">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {currentPage.length === 0 && (
              <tr>
                <td colSpan={10}>
                  <div className="empty-state py-12">
                    <FileText className="mb-3 h-12 w-12 text-surface-300 dark:text-surface-600" />
                    <p className="text-surface-500">No se encontraron remesas</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-500">
          Mostrando {(page * perPage) + 1} a {Math.min((page + 1) * perPage, filtered.length)} de {filtered.length} remesas
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(Math.max(0, page - 1))}
            disabled={page === 0}
            className="btn-secondary btn-sm"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`btn-sm ${page === i ? 'btn-primary' : 'btn-secondary'}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage(Math.min(pages - 1, page + 1))}
            disabled={page >= pages - 1}
            className="btn-secondary btn-sm"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
