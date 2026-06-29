import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, Save, User, Edit2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { conductorApi } from '../../../api/modules/conductor.api';

export default function ConductoresForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const pathEnd = location.pathname.split('/').pop();
  const mode = !id ? 'create' : (pathEnd === 'ver' ? 'view' : 'edit');
  const isEditing = mode === 'edit';
  const isViewing = mode === 'view';
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    tipo_documento_id: '',
    numero_documento: '',
    nombres: '',
    apellidos: '',
    fecha_nacimiento: '',
    telefono: '',
    celular: '',
    email: '',
    direccion: '',
    licencia_conduccion: '',
    categoria_licencia: 'C1',
    fecha_vencimiento_licencia: '',
    fecha_examen_medico: '',
    fecha_vencimiento_curso: '',
    numero_interno: '',
    observaciones: '',
  });

  useEffect(() => {
    if (id) {
      (async () => {
        try {
          const res = await conductorApi.getById(id);
          const cond = res.data;
          setForm({
            tipo_documento_id: cond.tercero?.tipo_documento_id || '',
            numero_documento: cond.tercero?.numero_documento || '',
            nombres: cond.tercero?.nombre_completo?.split(' ').slice(0, -1).join(' ') || '',
            apellidos: cond.tercero?.nombre_completo?.split(' ').slice(-1).join(' ') || '',
            fecha_nacimiento: '',
            telefono: cond.tercero?.telefono || '',
            celular: cond.tercero?.celular || '',
            email: cond.tercero?.email || '',
            direccion: cond.tercero?.direccion || '',
            licencia_conduccion: cond.licencia_conduccion || '',
            categoria_licencia: cond.categoria_licencia || 'C1',
            fecha_vencimiento_licencia: cond.fecha_vencimiento_licencia || '',
            fecha_examen_medico: cond.fecha_examen_medico || '',
            fecha_vencimiento_curso: cond.fecha_vencimiento_curso || '',
            numero_interno: cond.numero_interno || '',
            observaciones: cond.observaciones || '',
          });
        } catch (err) {
          toast.error('Error al cargar datos del conductor');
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
        await conductorApi.update(id, form);
        toast.success('Conductor actualizado exitosamente');
      } else {
        await conductorApi.create(form);
        toast.success('Conductor creado exitosamente');
      }
      navigate('/recursos/conductores');
    } catch (err) {
      toast.error(err?.message || 'Error al guardar conductor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/recursos/conductores')} className="btn-ghost btn-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="page-title">{isViewing ? 'Ver Conductor' : isEditing ? 'Editar Conductor' : 'Nuevo Conductor'}</h1>
            <p className="page-subtitle">Registro de conductor</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isViewing ? (
            <button className="btn-primary" onClick={() => navigate(`/recursos/conductores/${id}/editar`)}>
              <Edit2 className="h-4 w-4" /> Editar
            </button>
          ) : (
            <>
              <button className="btn-secondary" onClick={() => navigate('/recursos/conductores')}>Cancelar</button>
              <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
                <Save className="h-4 w-4" /> {isEditing ? 'Actualizar' : 'Guardar Conductor'}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <User className="h-5 w-5 text-primary-500" /> Información Personal
          </h3>
          <div className="space-y-4">
            <div><label className="label">Nombres *</label><input className="input" name="nombres" value={form.nombres} onChange={handleChange} required disabled={isViewing} /></div>
            <div><label className="label">Apellidos *</label><input className="input" name="apellidos" value={form.apellidos} onChange={handleChange} required disabled={isViewing} /></div>
            <div><label className="label">Tipo Documento</label>
              <select className="select" name="tipo_documento_id" value={form.tipo_documento_id} onChange={handleChange} disabled={isViewing}>
                <option value="">Seleccione...</option>
                <option value="cedula_ciudadania">Cédula Ciudadanía</option>
                <option value="cedula_extranjeria">Cédula Extranjería</option>
                <option value="pasaporte">Pasaporte</option>
              </select>
            </div>
            <div><label className="label">No. Documento *</label><input className="input" name="numero_documento" value={form.numero_documento} onChange={handleChange} required disabled={isViewing} /></div>
            <div><label className="label">Fecha Nacimiento</label><input className="input" type="date" name="fecha_nacimiento" value={form.fecha_nacimiento} onChange={handleChange} disabled={isViewing} /></div>
            <div><label className="label">Teléfono</label><input className="input" type="tel" name="telefono" value={form.telefono} onChange={handleChange} disabled={isViewing} /></div>
            <div><label className="label">Celular</label><input className="input" type="tel" name="celular" value={form.celular} onChange={handleChange} disabled={isViewing} /></div>
            <div><label className="label">Email</label><input className="input" type="email" name="email" value={form.email} onChange={handleChange} disabled={isViewing} /></div>
            <div><label className="label">Dirección</label><input className="input" name="direccion" value={form.direccion} onChange={handleChange} disabled={isViewing} /></div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold">Licencia de Conducción</h3>
            <div className="space-y-4">
              <div><label className="label">Categoría</label><select className="select" name="categoria_licencia" value={form.categoria_licencia} onChange={handleChange} disabled={isViewing}><option>C1</option><option>C2</option><option>C3</option></select></div>
              <div><label className="label">No. Licencia</label><input className="input" name="licencia_conduccion" value={form.licencia_conduccion} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">Fecha Vencimiento *</label><input className="input" type="date" name="fecha_vencimiento_licencia" value={form.fecha_vencimiento_licencia} onChange={handleChange} required disabled={isViewing} /></div>
              <div><label className="label">Fecha Examen Médico</label><input className="input" type="date" name="fecha_examen_medico" value={form.fecha_examen_medico} onChange={handleChange} disabled={isViewing} /></div>
            </div>
          </div>
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold">Documentación</h3>
            <div className="space-y-4">
              <div><label className="label">Vencimiento Curso</label><input className="input" type="date" name="fecha_vencimiento_curso" value={form.fecha_vencimiento_curso} onChange={handleChange} disabled={isViewing} /></div>
              <div><label className="label">No. Interno</label><input className="input" name="numero_interno" value={form.numero_interno} onChange={handleChange} disabled={isViewing} /></div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4 text-lg font-semibold">Observaciones</h3>
        <textarea className="textarea" rows={3} name="observaciones" value={form.observaciones} onChange={handleChange} placeholder="Notas, restricciones médicas, observaciones..." disabled={isViewing} />
      </div>
    </div>
  );
}
