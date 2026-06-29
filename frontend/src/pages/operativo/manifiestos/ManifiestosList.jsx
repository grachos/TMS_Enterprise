import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, Download, Eye, Send, Printer, MoreVertical, ChevronLeft, ChevronRight, FileText } from 'lucide-react';

const mockManifiestos = Array.from({ length: 12 }, (_, i) => ({
  id: `MF-${String(2025 + Math.floor(i / 6))}-${String(i + 1).padStart(4, '0')}`,
  fecha: new Date(2026, 4 + Math.floor(i / 3), (i % 28) + 1).toLocaleDateString('es-CO'),
  origen: ['Bogotá', 'Cali', 'Medellín', 'Barranquilla'][i % 4],
  destino: ['Medellín', 'Barranquilla', 'Cali', 'Santa Marta'][(i + 2) % 4],
  remesas: Math.floor(Math.random() * 5) + 1,
  vehiculo: ['XYZ-123', 'ABC-456', 'DEF-789', 'GHI-012'][i % 4],
  conductor: ['Carlos Pérez', 'Juan Gómez', 'Pedro Martínez', 'Luis Rodríguez'][i % 4],
  estado: ['generado', 'despachado', 'en_ruta', 'entregado', 'cancelado'][i % 5],
}));

const estadoConfig = {
  generado: { label: 'Generado', class: 'badge-neutral' },
  despachado: { label: 'Despachado', class: 'badge-info' },
  en_ruta: { label: 'En Ruta', class: 'badge-warning' },
  entregado: { label: 'Entregado', class: 'badge-success' },
  cancelado: { label: 'Cancelado', class: 'badge-danger' },
};

export default function ManifiestosList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockManifiestos.filter((m) =>
    m.id.toLowerCase().includes(search.toLowerCase()) ||
    m.origen.toLowerCase().includes(search.toLowerCase()) ||
    m.destino.toLowerCase().includes(search.toLowerCase()) ||
    m.vehiculo.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manifiestos de Carga</h1>
          <p className="page-subtitle">Documentos de despacho y consolidación de carga</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><Download className="h-4 w-4" /> Exportar</button>
          <button onClick={() => navigate('/operativo/manifiestos/nuevo')} className="btn-primary btn-sm">
            <Plus className="h-4 w-4" /> Nuevo Manifiesto
          </button>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <input type="text" placeholder="Buscar manifiesto, origen, vehículo..." value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
          </div>
          <button className="btn-secondary btn-sm"><Filter className="h-4 w-4" /> Filtros</button>
          <select className="select w-auto"><option>Todos los estados</option><option>Generado</option><option>Despachado</option><option>En Ruta</option><option>Entregado</option><option>Cancelado</option></select>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Manifiesto</th><th>Fecha</th><th>Origen</th><th>Destino</th><th>Remesas</th><th>Vehículo</th><th>Conductor</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((mf) => {
              const estado = estadoConfig[mf.estado] || { label: mf.estado, class: 'badge-neutral' };
              return (
                <tr key={mf.id} className="cursor-pointer" onClick={() => navigate(`/operativo/manifiestos/${mf.id}`)}>
                  <td className="font-medium text-primary-600">{mf.id}</td>
                  <td className="text-surface-500">{mf.fecha}</td>
                  <td>{mf.origen}</td><td>{mf.destino}</td>
                  <td className="text-center font-medium">{mf.remesas}</td>
                  <td>{mf.vehiculo}</td>
                  <td>{mf.conductor}</td>
                  <td><span className={estado.class}>{estado.label}</span></td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-1">
                      <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                      <button className="btn-ghost btn-sm p-1.5"><Printer className="h-4 w-4" /></button>
                      <button className="btn-ghost btn-sm p-1.5"><MoreVertical className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {currentPage.length === 0 && (
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron manifiestos</p></div></td></tr>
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
