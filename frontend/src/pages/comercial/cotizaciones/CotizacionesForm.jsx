import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CotizacionesForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [items, setItems] = useState([{ origen: '', destino: '', tipoCarga: '', peso: '', valorUnitario: '' }]);

  const addItem = () => {
    setItems([...items, { origen: '', destino: '', tipoCarga: '', peso: '', valorUnitario: '' }]);
  };

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const removeItem = (index) => {
    if (items.length > 1) setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(isEditing ? 'Cotización actualizada' : 'Cotización creada exitosamente');
    navigate('/comercial/cotizaciones');
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/comercial/cotizaciones')} className="btn-ghost btn-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="page-title">{isEditing ? 'Editar Cotización' : 'Nueva Cotización'}</h1>
            <p className="page-subtitle">Cotización de servicios de transporte</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary" onClick={() => navigate('/comercial/cotizaciones')}>Cancelar</button>
          <button className="btn-primary" onClick={handleSubmit}>
            <Save className="h-4 w-4" /> {isEditing ? 'Actualizar' : 'Guardar Cotización'}
          </button>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4 text-lg font-semibold">Información del Cliente</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div><label className="label">Cliente *</label><select className="select"><option>Distribuidora ABC</option><option>Comercial XYZ</option><option>Industrias 123</option></select></div>
          <div><label className="label">Contacto</label><input className="input" placeholder="Nombre del contacto" /></div>
          <div><label className="label">Email</label><input className="input" type="email" placeholder="correo@ejemplo.com" /></div>
          <div><label className="label">Teléfono</label><input className="input" type="tel" /></div>
          <div><label className="label">Vigencia (días)</label><input className="input" type="number" defaultValue={15} /></div>
          <div><label className="label">Moneda</label><select className="select"><option>COP</option><option>USD</option></select></div>
        </div>
      </div>

      <div className="card">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Servicios Cotizados</h3>
          <button onClick={addItem} className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Agregar Servicio</button>
        </div>
        {items.map((item, idx) => (
          <div key={idx} className="mb-4 rounded-lg border border-surface-200 p-4 dark:border-surface-700">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Servicio #{idx + 1}</span>
              {items.length > 1 && (
                <button onClick={() => removeItem(idx)} className="btn-ghost btn-sm p-1 text-danger-500"><Trash2 className="h-4 w-4" /></button>
              )}
            </div>
            <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-5">
              <div><label className="label">Origen</label><input className="input" value={item.origen} onChange={(e) => updateItem(idx, 'origen', e.target.value)} /></div>
              <div><label className="label">Destino</label><input className="input" value={item.destino} onChange={(e) => updateItem(idx, 'destino', e.target.value)} /></div>
              <div><label className="label">Tipo Carga</label><select className="select" value={item.tipoCarga} onChange={(e) => updateItem(idx, 'tipoCarga', e.target.value)}><option>General</option><option>Peligrosa</option><option>Refrigerada</option></select></div>
              <div><label className="label">Peso (kg)</label><input className="input" type="number" value={item.peso} onChange={(e) => updateItem(idx, 'peso', e.target.value)} /></div>
              <div><label className="label">Valor Unitario</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500">$</span><input className="input pl-7" type="number" value={item.valorUnitario} onChange={(e) => updateItem(idx, 'valorUnitario', e.target.value)} /></div></div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="mb-4 text-lg font-semibold">Observaciones y Términos</h3>
        <textarea className="textarea" rows={3} placeholder="Condiciones comerciales, forma de pago, notas..." />
      </div>
    </div>
  );
}
