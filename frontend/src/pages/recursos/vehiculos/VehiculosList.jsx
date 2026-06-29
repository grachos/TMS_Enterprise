import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Eye, Edit2, Trash2, ChevronLeft, ChevronRight, FileText, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import { vehiculoApi } from '../../../api/modules/vehiculo.api';

export default function VehiculosList() {
  const navigate = useNavigate();
  const [vehiculos, setVehiculos] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await vehiculoApi.list({ page, limit: 10, search });
      setVehiculos(res.data);
      setMeta(res.meta);
    } catch (err) {
      toast.error(err?.message || 'Error al cargar vehículos');
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!confirm('¿Está seguro de eliminar este vehículo?')) return;
    try {
      await vehiculoApi.delete(id);
      toast.success('Vehículo eliminado');
      loadData();
    } catch (err) {
      toast.error(err?.message || 'Error al eliminar vehículo');
    }
  };

  const handleToggleActivo = async (id, activoActual, e) => {
    e.stopPropagation();
    try {
      await vehiculoApi.toggleActivo(id, !activoActual);
      toast.success(activoActual ? 'Vehículo deshabilitado' : 'Vehículo habilitado');
      loadData();
    } catch (err) {
      toast.error(err?.message || 'Error al cambiar estado');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('es-CO');
  };

  if (loading && vehiculos.length === 0) {
    return <div className="card p-6 text-center text-surface-500">Cargando vehículos...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Vehículos</h1>
          <p className="page-subtitle">Gestión de la flota de transporte</p>
        </div>
        <button onClick={() => navigate('/recursos/vehiculos/nuevo')} className="btn-primary btn-sm">
          <Plus className="h-4 w-4" /> Nuevo Vehículo
        </button>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar por placa, marca, modelo..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Placa</th><th>Marca</th><th>Modelo</th><th>Tipo</th><th>Capacidad</th><th>SOAT</th><th>RTM</th><th>Estado</th><th className="w-36">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {vehiculos.map((veh) => (
              <tr key={veh.id} className="cursor-pointer" onClick={() => navigate(`/recursos/vehiculos/${veh.id}/ver`)}>
                <td className="font-medium text-primary-600">{veh.placa}</td>
                <td>{veh.marca || '-'}</td>
                <td>{veh.modelo || '-'}</td>
                <td>{veh.tipoVehiculo?.nombre || '-'}</td>
                <td>{veh.capacidad_carga_kg ? `${(veh.capacidad_carga_kg / 1000).toFixed(0)} ton` : '-'}</td>
                <td className={`text-xs ${veh.soat_vigencia && new Date(veh.soat_vigencia) < new Date() ? 'text-danger-600' : 'text-surface-500'}`}>{formatDate(veh.soat_vigencia)}</td>
                <td className={`text-xs ${veh.rtm_vigencia && new Date(veh.rtm_vigencia) < new Date() ? 'text-danger-600' : 'text-surface-500'}`}>{formatDate(veh.rtm_vigencia)}</td>
                <td>
                  <span className={veh.activo ? 'badge-success' : 'badge-danger'}>
                    {veh.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="flex gap-1">
                    <button className="btn-ghost btn-sm p-1.5" title="Ver" onClick={() => navigate(`/recursos/vehiculos/${veh.id}/ver`)}><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5" title="Editar" onClick={() => navigate(`/recursos/vehiculos/${veh.id}/editar`)}><Edit2 className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5" title={veh.activo ? 'Deshabilitar' : 'Habilitar'} onClick={(e) => handleToggleActivo(veh.id, veh.activo, e)}>
                      <span className={`inline-block h-4 w-4 rounded-full ${veh.activo ? 'bg-green-500' : 'bg-gray-300'}`} />
                    </button>
                    <button className="btn-ghost btn-sm p-1.5 text-danger-500" title="Eliminar" onClick={(e) => handleDelete(veh.id, e)}><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && vehiculos.length === 0 && (
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron vehículos</p></div></td></tr>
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
