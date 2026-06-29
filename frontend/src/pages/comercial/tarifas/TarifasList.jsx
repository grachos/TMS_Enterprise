import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, Download, Eye, Edit2, Trash2, ChevronLeft, ChevronRight, FileText } from 'lucide-react';

const mockTarifas = Array.from({ length: 10 }, (_, i) => ({
  id: `TAR-${String(i + 1).padStart(3, '0')}`,
  nombre: ['Flete Nacional', 'Flete Urbano', 'Carga Peligrosa', 'Refrigerado', 'Express'][i % 5],
  origen: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Bogotá'][i % 5],
  destino: ['Medellín', 'Bogotá', 'Barranquilla', 'Santa Marta', 'Cali'][(i + 2) % 5],
  tipoCarga: ['General', 'Peligrosa', 'Refrigerada', 'General', 'Express'][i % 5],
  tarifaMinima: Math.floor(Math.random() * 200000) + 50000,
  tarifaKg: Math.floor(Math.random() * 500) + 200,
  estado: i % 3 === 0 ? 'inactivo' : 'activo',
}));

export default function TarifasList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockTarifas.filter((t) =>
    t.nombre.toLowerCase().includes(search.toLowerCase()) ||
    t.origen.toLowerCase().includes(search.toLowerCase()) ||
    t.destino.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tarifas</h1>
          <p className="page-subtitle">Gestión de tarifas de transporte</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><Download className="h-4 w-4" /> Exportar</button>
          <button onClick={() => navigate('/comercial/tarifas/nuevo')} className="btn-primary btn-sm">
            <Plus className="h-4 w-4" /> Nueva Tarifa
          </button>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <input type="text" placeholder="Buscar tarifa, origen, destino..." value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
          </div>
          <button className="btn-secondary btn-sm"><Filter className="h-4 w-4" /> Filtros</button>
          <select className="select w-auto"><option>Todos los estados</option><option>Activo</option><option>Inactivo</option></select>
          <select className="select w-auto"><option>Tipo de carga</option><option>General</option><option>Peligrosa</option><option>Refrigerada</option></select>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Tarifa</th><th>Nombre</th><th>Origen</th><th>Destino</th><th>Tipo Carga</th>
              <th>Tarifa Mín.</th><th>$/Kg</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((tarifa) => (
              <tr key={tarifa.id} className="cursor-pointer" onClick={() => navigate(`/comercial/tarifas/${tarifa.id}`)}>
                <td className="font-medium text-primary-600">{tarifa.id}</td>
                <td>{tarifa.nombre}</td>
                <td>{tarifa.origen}</td>
                <td>{tarifa.destino}</td>
                <td>{tarifa.tipoCarga}</td>
                <td className="font-medium">{formatCurrency(tarifa.tarifaMinima)}</td>
                <td>{formatCurrency(tarifa.tarifaKg)}</td>
                <td><span className={tarifa.estado === 'activo' ? 'badge-success' : 'badge-danger'}>{tarifa.estado}</span></td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center gap-1">
                    <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5"><Edit2 className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5 text-danger-500"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {currentPage.length === 0 && (
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron tarifas</p></div></td></tr>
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
