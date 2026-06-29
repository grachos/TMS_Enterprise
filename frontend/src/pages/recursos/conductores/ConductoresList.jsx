import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Eye, Edit2, Trash2, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { conductorApi } from '../../../api/modules/conductor.api';

export default function ConductoresList() {
  const navigate = useNavigate();
  const [conductores, setConductores] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await conductorApi.list({ page, limit: 10, search });
      setConductores(res.data || []);
      setMeta(res.meta || null);
    } catch (err) {
      toast.error('Error al cargar conductores');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [page, search]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('¿Está seguro de eliminar este conductor?')) return;
    try {
      await conductorApi.delete(id);
      toast.success('Conductor eliminado');
      loadData();
    } catch (err) {
      toast.error(err?.message || 'Error al eliminar conductor');
    }
  };

  const handleToggleActivo = async (id, activoActual, e) => {
    e.stopPropagation();
    try {
      await conductorApi.trabajar(id, !activoActual);
      toast.success(activoActual ? 'Conductor deshabilitado' : 'Conductor habilitado');
      loadData();
    } catch (err) {
      toast.error(err?.message || 'Error al cambiar estado');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('es-CO');
  };

  if (loading && conductores.length === 0) {
    return <div className="card p-6 text-center text-surface-500">Cargando conductores...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Conductores</h1>
          <p className="page-subtitle">Gestión de conductores y licencias</p>
        </div>
        <button onClick={() => navigate('/recursos/conductores/nuevo')} className="btn-primary btn-sm">
          <Plus className="h-4 w-4" /> Nuevo Conductor
        </button>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar por nombre, documento, teléfono..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th><th>Documento</th><th>Licencia</th><th>Vencimiento Lic.</th><th>Teléfono</th><th>Email</th><th>Estado</th><th className="w-36">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {conductores.map((cond) => (
              <tr key={cond.id} className="cursor-pointer" onClick={() => navigate(`/recursos/conductores/${cond.id}/ver`)}>
                <td className="font-medium">{cond.tercero?.nombre_completo || 'Sin nombre'}</td>
                <td className="text-sm text-surface-500">{cond.tercero?.numero_documento || '-'}</td>
                <td>{cond.categoria_licencia || '-'}</td>
                <td className={cond.fecha_vencimiento_licencia && new Date(cond.fecha_vencimiento_licencia) < new Date() ? 'text-danger-600' : 'text-surface-500'}>
                  {formatDate(cond.fecha_vencimiento_licencia)}
                </td>
                <td>{cond.tercero?.telefono || cond.tercero?.celular || '-'}</td>
                <td className="text-surface-500">{cond.tercero?.email || '-'}</td>
                <td>
                  <span className={cond.activo ? 'badge-success' : 'badge-danger'}>
                    {cond.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="flex gap-1">
                    <button className="btn-ghost btn-sm p-1.5" title="Ver" onClick={() => navigate(`/recursos/conductores/${cond.id}/ver`)}><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5" title="Editar" onClick={() => navigate(`/recursos/conductores/${cond.id}/editar`)}><Edit2 className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5" title={cond.activo ? 'Deshabilitar' : 'Habilitar'} onClick={(e) => handleToggleActivo(cond.id, cond.activo, e)}>
                      <span className={`inline-block h-4 w-4 rounded-full ${cond.activo ? 'bg-green-500' : 'bg-gray-300'}`} />
                    </button>
                    <button className="btn-ghost btn-sm p-1.5 text-danger-500" title="Eliminar" onClick={(e) => handleDelete(cond.id, e)}><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && conductores.length === 0 && (
              <tr><td colSpan={8}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron conductores</p></div></td></tr>
            )}
          </tbody>
        </table>
      </div>

      {meta && meta.pages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-surface-500">Mostrando {((page - 1) * meta.limit) + 1} a {Math.min(page * meta.limit, meta.total)} de {meta.total}</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="btn-secondary btn-sm"><ChevronLeft className="h-4 w-4" /></button>
            {Array.from({ length: meta.pages }, (_, i) => (
              <button key={i + 1} onClick={() => setPage(i + 1)} className={`btn-sm ${page === i + 1 ? 'btn-primary' : 'btn-secondary'}`}>{i + 1}</button>
            ))}
            <button onClick={() => setPage(Math.min(meta.pages, page + 1))} disabled={page >= meta.pages} className="btn-secondary btn-sm"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
