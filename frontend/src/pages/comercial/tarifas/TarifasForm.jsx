import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function TarifasForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    nombre: '',
    origen: '',
    destino: '',
    tipoCarga: '',
    tarifaMinima: '',
    tarifaKg: '',
    tarifaTonelada: '',
    tiempoTransito: '',
    observaciones: '',
    estado: 'activo',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(isEditing ? 'Tarifa actualizada' : 'Tarifa creada exitosamente');
    navigate('/comercial/tarifas');
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/comercial/tarifas')} className="btn-ghost btn-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="page-title">{isEditing ? 'Editar Tarifa' : 'Nueva Tarifa'}</h1>
            <p className="page-subtitle">Configuración de tarifas de transporte</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary" onClick={() => navigate('/comercial/tarifas')}>Cancelar</button>
          <button className="btn-primary" onClick={handleSubmit}>
            <Save className="h-4 w-4" /> {isEditing ? 'Actualizar' : 'Guardar Tarifa'}
          </button>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4 text-lg font-semibold">Información General</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div><label className="label">Nombre de la Tarifa *</label><input className="input" placeholder="Ej: Flete Nacional" /></div>
          <div><label className="label">Ciudad Origen *</label><select className="select"><option>Bogotá</option><option>Medellín</option><option>Cali</option></select></div>
          <div><label className="label">Ciudad Destino *</label><select className="select"><option>Medellín</option><option>Bogotá</option><option>Barranquilla</option></select></div>
          <div><label className="label">Tipo de Carga</label><select className="select"><option>General</option><option>Peligrosa</option><option>Refrigerada</option></select></div>
          <div><label className="label">Tarifa Mínima *</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500">$</span><input className="input pl-7" type="number" placeholder="50000" /></div></div>
          <div><label className="label">Tarifa por Kg</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500">$</span><input className="input pl-7" type="number" placeholder="200" /></div></div>
          <div><label className="label">Tarifa por Tonelada</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500">$</span><input className="input pl-7" type="number" /></div></div>
          <div><label className="label">Tiempo de Tránsito</label><input className="input" placeholder="Ej: 24 horas" /></div>
          <div><label className="label">Estado</label><select className="select"><option value="activo">Activo</option><option value="inactivo">Inactivo</option></select></div>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4 text-lg font-semibold">Observaciones</h3>
        <textarea className="textarea" rows={3} placeholder="Condiciones especiales, restricciones, notas..." />
      </div>
    </div>
  );
}
