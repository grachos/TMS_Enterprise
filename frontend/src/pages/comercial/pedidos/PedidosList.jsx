import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Search, Filter, Download, Eye, Printer, ChevronLeft, ChevronRight, FileText, Trash2, X, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { fetchAll, remove, clearError } from '../../../store/slices/pedidoSlice';

const estadoConfig = {
  borrador: { label: 'Borrador', class: 'badge-neutral' },
  pendiente_aprobacion: { label: 'Pendiente', class: 'badge-warning' },
  aprobado: { label: 'Aprobado', class: 'badge-success' },
  en_ejecucion: { label: 'En Ejecución', class: 'badge-info' },
  completado: { label: 'Completado', class: 'badge-primary' },
  cerrado: { label: 'Cerrado', class: 'badge-neutral' },
  anulado: { label: 'Anulado', class: 'badge-danger' },
};

export default function PedidosList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { data: pedidos, loading, error, meta } = useSelector((state) => state.pedidos);

  const [search, setSearch] = useState('');
  const [estadoFilter, setEstadoFilter] = useState('');
  const [page, setPage] = useState(1);
  const [showConfirmDelete, setShowConfirmDelete] = useState(null);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    const params = { page, limit: 10 };
    if (search) params.search = search;
    if (estadoFilter) params.estado = estadoFilter;
    dispatch(fetchAll(params));
  }, [dispatch, page, search, estadoFilter]);

  useEffect(() => {
    if (error) {
      toast.error(error?.message || 'Error al cargar pedidos');
    }
  }, [error]);

  const handleDelete = useCallback(async (id) => {
    try {
      await dispatch(remove(id)).unwrap();
      toast.success('Pedido eliminado');
      setShowConfirmDelete(null);
    } catch (e) {
      toast.error(e?.message || 'Error al eliminar pedido');
    }
  }, [dispatch]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('es-CO');
  };

  return (
    <div className="space-y-6">
      {/* Confirm Delete Modal */}
      {showConfirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowConfirmDelete(null)}>
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-surface-800">Confirmar Eliminación</h3>
              <button onClick={() => setShowConfirmDelete(null)} className="btn-ghost btn-sm p-1"><X className="h-4 w-4" /></button>
            </div>
            <p className="text-surface-600 text-sm mb-6">¿Está seguro de eliminar el pedido <strong>{showConfirmDelete.consecutivo || showConfirmDelete.id}</strong>?</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowConfirmDelete(null)} className="btn-secondary btn-sm">Cancelar</button>
              <button onClick={() => handleDelete(showConfirmDelete.id)} className="btn-danger btn-sm">
                <Trash2 className="h-4 w-4" /> Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Pedidos</h1>
          <p className="page-subtitle">Gestión de pedidos y solicitudes de servicio</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><Download className="h-4 w-4" /> Exportar</button>
          <button onClick={() => navigate('/comercial/pedidos/nuevo')} className="btn-primary btn-sm">
            <Plus className="h-4 w-4" /> Nuevo Pedido
          </button>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <input type="text" placeholder="Buscar pedido, cliente..." value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="input pl-10" />
          </div>
          <Filter className="h-4 w-4 text-surface-400" />
          <select value={estadoFilter} onChange={(e) => { setEstadoFilter(e.target.value); setPage(1); }} className="select w-auto">
            <option value="">Todos los estados</option>
            {Object.entries(estadoConfig).map(([key, cfg]) => (
              <option key={key} value={key}>{cfg.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-container">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
          </div>
        )}
        {!loading && (
          <table className="table">
            <thead>
              <tr>
                <th>Pedido</th><th>Fecha</th><th>Cliente</th><th>Origen</th><th>Destino</th><th>Total</th><th>Estado</th><th className="w-28">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((ped) => {
                const estado = estadoConfig[ped.estado] || { label: ped.estado, class: 'badge-neutral' };
                return (
                  <tr key={ped.id}>
                    <td className="font-medium text-primary-600 cursor-pointer" onClick={() => navigate(`/comercial/pedidos/${ped.id}`)}>
                      {ped.consecutivo || ped.id.slice(0, 8)}
                    </td>
                    <td className="text-surface-500 text-sm">{formatDate(ped.fecha_pedido)}</td>
                    <td className="text-sm">{ped.cliente?.tercero?.nombre || ped.cliente?.id || '-'}</td>
                    <td className="text-sm text-surface-600">{ped.origen_id ? ped.origen_id.slice(0, 8) : '-'}</td>
                    <td className="text-sm text-surface-600">{ped.destino_id ? ped.destino_id.slice(0, 8) : '-'}</td>
                    <td className="text-sm font-medium">${parseFloat(ped.total || 0).toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                    <td><span className={estado.class}>{estado.label}</span></td>
                    <td>
                      <div className="flex gap-1">
                        <button onClick={() => navigate(`/comercial/pedidos/${ped.id}`)} className="btn-ghost btn-sm p-1.5" title="Ver"><Eye className="h-4 w-4" /></button>
                        <button className="btn-ghost btn-sm p-1.5" title="Imprimir"><Printer className="h-4 w-4" /></button>
                        <button onClick={() => setShowConfirmDelete(ped)} className="btn-ghost btn-sm p-1.5 text-danger-500" title="Eliminar"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {pedidos.length === 0 && (
                <tr><td colSpan={8}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron pedidos</p></div></td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {meta && meta.pages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-surface-500">
            Mostrando {((meta.page - 1) * meta.limit) + 1} a {Math.min(meta.page * meta.limit, meta.total)} de {meta.total}
          </p>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page <= 1} className="btn-secondary btn-sm">
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: Math.min(meta.pages, 5) }, (_, i) => {
              const start = Math.max(1, Math.min(page - 2, meta.pages - 4));
              const p = start + i;
              if (p > meta.pages) return null;
              return (
                <button key={p} onClick={() => setPage(p)} className={`btn-sm ${page === p ? 'btn-primary' : 'btn-secondary'}`}>
                  {p}
                </button>
              );
            })}
            <button onClick={() => setPage(Math.min(meta.pages, page + 1))} disabled={page >= meta.pages} className="btn-secondary btn-sm">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
