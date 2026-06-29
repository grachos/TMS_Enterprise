import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, Save, Truck, Edit2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { vehiculoApi } from '../../../api/modules/vehiculo.api';
import axiosInstance from '../../../api/axiosInstance';

export default function VehiculosForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const pathEnd = location.pathname.split('/').pop();
  const mode = !id ? 'create' : (pathEnd === 'ver' ? 'view' : 'edit');
  const isEditing = mode === 'edit';
  const isViewing = mode === 'view';
  const [loading, setLoading] = useState(false);
  const [tiposVehiculo, setTiposVehiculo] = useState([]);

  const [form, setForm] = useState({
    placa: '',
    marca: '',
    linea: '',
    modelo: '',
    color: '',
    numero_interno: '',
    tipo_vehiculo_id: '',
    propietario_id: '',
    capacidad_carga_kg: '',
    capacidad_volumen_m3: '',
    numero_ejes: '',
    numero_pasajeros: '',
    soat_vigencia: '',
    rtm_vigencia: '',
    seguro_contractual: '',
    seguro_contractual_vigencia: '',
    seguro_extracontractual: '',
    seguro_extracontractual_vigencia: '',
    observaciones: '',
  });

  useEffect(() => {
    (async () => {
      try {
        const res = await axiosInstance.get('/tipos-vehiculo');
        setTiposVehiculo(res.data);
      } catch { /* ignore */ }
    })();
  }, []);

  useEffect(() => {
    if (id) {
      (async () => {
        try {
          const res = await vehiculoApi.getById(id);
          const veh = res.data;
          setForm({
            placa: veh.placa || '',
            marca: veh.marca || '',
            linea: veh.linea || '',
            modelo: veh.modelo || '',
            color: veh.color || '',
            numero_interno: veh.numero_interno || '',
            tipo_vehiculo_id: veh.tipo_vehiculo_id || '',
            propietario_id: veh.propietario_id || '',
            capacidad_carga_kg: veh.capacidad_carga_kg || '',
            capacidad_volumen_m3: veh.capacidad_volumen_m3 || '',
            numero_ejes: veh.numero_ejes || '',
            numero_pasajeros: veh.numero_pasajeros || '',
            soat_vigencia: veh.soat_vigencia || '',
            rtm_vigencia: veh.rtm_vigencia || '',
            seguro_contractual: veh.seguro_contractual || '',
            seguro_contractual_vigencia: veh.seguro_contractual_vigencia || '',
            seguro_extracontractual: veh.seguro_extracontractual || '',
            seguro_extracontractual_vigencia: veh.seguro_extracontractual_vigencia || '',
            observaciones: veh.observaciones || '',
          });
        } catch (err) {
          toast.error('Error al cargar datos del vehículo');
        }
      })();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEditing) {
        await vehiculoApi.update(id, form);
        toast.success('Vehículo actualizado exitosamente');
      } else {
        await vehiculoApi.create(form);
        toast.success('Vehículo creado exitosamente');
      }
      navigate('/recursos/vehiculos');
    } catch (err) {
      toast.error(err?.message || 'Error al guardar vehículo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/recursos/vehiculos')} className="btn-ghost btn-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="page-title">{isViewing ? 'Ver Vehículo' : isEditing ? 'Editar Vehículo' : 'Nuevo Vehículo'}</h1>
            <p className="page-subtitle">Registro de vehículo de la flota</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isViewing ? (
            <button className="btn-primary" onClick={() => navigate(`/recursos/vehiculos/${id}/editar`)}>
              <Edit2 className="h-4 w-4" /> Editar
            </button>
          ) : (
            <>
              <button className="btn-secondary" onClick={() => navigate('/recursos/vehiculos')}>Cancelar</button>
              <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
                <Save className="h-4 w-4" /> {isEditing ? 'Actualizar' : 'Guardar Vehículo'}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <Truck className="h-5 w-5 text-primary-500" /> Información del Vehículo
          </h3>
          <div className="space-y-4">
            <div><label className="label">Placa *</label><input className="input" name="placa" value={form.placa} onChange={handleChange} required disabled={isViewing} placeholder="ABC-123" /></div>
            <div><label className="label">Tipo Vehículo</label>
              <select className="select" name="tipo_vehiculo_id" value={form.tipo_vehiculo_id} onChange={handleChange} disabled={isViewing}>
                <option value="">Seleccione...</option>
                {tiposVehiculo.map(t => <option key={t.id} value={t.id}>{t.nombre}</option>)}
              </select>
            </div>
            <div><label className="label">Marca</label><input className="input" name="marca" value={form.marca} onChange={handleChange} disabled={isViewing} /></div>
            <div><label className="label">Línea</label><input className="input" name="linea" value={form.linea} onChange={handleChange} disabled={isViewing} /></div>
            <div><label className="label">Modelo</label><input className="input" name="modelo" value={form.modelo} onChange={handleChange} disabled={isViewing} /></div>
            <div><label className="label">Color</label><input className="input" name="color" value={form.color} onChange={handleChange} disabled={isViewing} /></div>
            <div><label className="label">No. Interno</label><input className="input" name="numero_interno" value={form.numero_interno} onChange={handleChange} disabled={isViewing} /></div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold">Capacidad</h3>
            <div className="space-y-4">
              <div><label className="label">Carga (kg)</label><input className="input" type="number" name="capacidad_carga_kg" value={form.capacidad_carga_kg} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">Volumen (m³)</label><input className="input" type="number" step="0.01" name="capacidad_volumen_m3" value={form.capacidad_volumen_m3} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">No. Ejes</label><input className="input" type="number" name="numero_ejes" value={form.numero_ejes} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">Pasajeros</label><input className="input" type="number" name="numero_pasajeros" value={form.numero_pasajeros} onChange={handleChange} disabled={isViewing} /></div>
            </div>
          </div>
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold">Documentos</h3>
            <div className="space-y-4">
              <div><label className="label">Vencimiento SOAT</label><input className="input" type="date" name="soat_vigencia" value={form.soat_vigencia} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">Vencimiento RTM</label><input className="input" type="date" name="rtm_vigencia" value={form.rtm_vigencia} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">Seguro Contractual</label><input className="input" name="seguro_contractual" value={form.seguro_contractual} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">Venc. Seg. Contractual</label><input className="input" type="date" name="seguro_contractual_vigencia" value={form.seguro_contractual_vigencia} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">Seguro Extracontractual</label><input className="input" name="seguro_extracontractual" value={form.seguro_extracontractual} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">Venc. Seg. Extracontractual</label><input className="input" type="date" name="seguro_extracontractual_vigencia" value={form.seguro_extracontractual_vigencia} onChange={handleChange} disabled={isViewing} /></div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4 text-lg font-semibold">Observaciones</h3>
        <textarea className="textarea" rows={3} name="observaciones" value={form.observaciones} onChange={handleChange} placeholder="Historial de mantenimiento, observaciones..." disabled={isViewing} />
      </div>
    </div>
  );
}
