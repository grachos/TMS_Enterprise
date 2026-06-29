import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import { Tabs } from '../../../components/ui/Tabs';

export default function RemesasForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [remisiones, setRemisiones] = useState([]);
  const [formData, setFormData] = useState({
    cliente: '',
    sede: '',
    tipoOperacion: '',
    tipoServicio: '',
    codigoEmpaque: '',
    // Origin
    remitenteNombre: '',
    remitenteDireccion: '',
    remitenteDocumento: '',
    remitenteTelefono: '',
    remitenteCelular: '',
    remitenteLat: '',
    remitenteLng: '',
    citaCargue: '',
    horasCargue: '',
    // Destination
    destinatarioNombre: '',
    destinatarioDireccion: '',
    destinatarioDocumento: '',
    destinatarioTelefono: '',
    destinatarioCelular: '',
    destinatarioLat: '',
    destinatarioLng: '',
    citaDescargue: '',
    horasDescargue: '',
    // Cargo
    naturalezaCarga: '',
    tipoCarga: '',
    pesoBruto: '',
    pesoNeto: '',
    volumen: '',
    valorDeclarado: '',
    // Insurance
    tomadorSeguro: '',
    aseguradora: '',
    polizaNumero: '',
    polizaVencimiento: '',
    // Assignment
    vehiculo: '',
    conductor: '',
    remolque: '',
    observaciones: '',
  });

  const addRemision = () => {
    setRemisiones([...remisiones, { id: Date.now(), numero: '', cantidad: 1, empaque: '', mercancia: '', pesoBruto: '', pesoNeto: '', volumen: '' }]);
  };

  const updateRemision = (id, field, value) => {
    setRemisiones(remisiones.map((r) => r.id === id ? { ...r, [field]: value } : r));
  };

  const removeRemision = (id) => {
    setRemisiones(remisiones.filter((r) => r.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(isEditing ? 'Remesa actualizada' : 'Remesa creada exitosamente');
    navigate('/operativo/remesas');
  };

  const formSection = (title, cols = 2) => (
    <div className="card">
      <h3 className="mb-4 text-lg font-semibold">{title}</h3>
      <div className={`grid gap-4 md:grid-cols-${cols}`}>
        {children}
      </div>
    </div>
  );

  const inputField = (label, field, type = 'text', placeholder = '', required = false) => (
    <div>
      <label className="label">{label} {required && <span className="text-danger-500">*</span>}</label>
      {type === 'select' ? (
        <select
          value={formData[field]}
          onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
          className="select"
        >
          <option value="">Seleccionar...</option>
          {placeholder}
        </select>
      ) : (
        <input
          type={type}
          value={formData[field]}
          onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
          className="input"
          placeholder={placeholder}
        />
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/operativo/remesas')} className="btn-ghost btn-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="page-title">{isEditing ? 'Editar Remesa' : 'Nueva Remesa'}</h1>
            <p className="page-subtitle">Registro de guía de transporte</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary" onClick={() => navigate('/operativo/remesas')}>Cancelar</button>
          <button className="btn-primary" onClick={handleSubmit}>
            <Save className="h-4 w-4" /> {isEditing ? 'Actualizar' : 'Guardar Remesa'}
          </button>
        </div>
      </div>

      <Tabs
        variant="pills"
        tabs={[
          {
            id: 'general',
            label: 'Datos Generales',
            content: (
              <div className="space-y-6">
                {/* Client & Service */}
                <div className="card">
                  <h3 className="mb-4 text-lg font-semibold">Información General</h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <label className="label">Cliente *</label>
                      <select className="select">
                        <option>Distribuidora ABC</option>
                        <option>Comercial XYZ</option>
                        <option>Industrias 123</option>
                      </select>
                    </div>
                    <div>
                      <label className="label">Sede Origen</label>
                      <select className="select"><option>Bodega Principal - Bogotá</option></select>
                    </div>
                    <div>
                      <label className="label">Sede Destino</label>
                      <select className="select"><option>Bodega Medellín</option></select>
                    </div>
                    <div>
                      <label className="label">Tipo Operación</label>
                      <select className="select"><option>Carga Completa</option><option>Carga Suelta</option></select>
                    </div>
                    <div>
                      <label className="label">Tipo Servicio</label>
                      <select className="select"><option>Nacional</option><option>Urbano</option></select>
                    </div>
                    <div>
                      <label className="label">Código Empaque</label>
                      <select className="select"><option>Estiba</option><option>Caja</option><option>Contenedor</option></select>
                    </div>
                  </div>
                </div>

                {/* Origin */}
                <div className="card">
                  <div className="mb-4 flex items-center gap-2 text-lg font-semibold">
                    <MapPin className="h-5 w-5 text-success-500" />
                    <h3>Sitio de Cargue (Origen)</h3>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                      <label className="label">Remitente *</label>
                      <input className="input" placeholder="Nombre del remitente" />
                    </div>
                    <div className="lg:col-span-2">
                      <label className="label">Dirección</label>
                      <input className="input" placeholder="Dirección de recogida" />
                    </div>
                    <div>
                      <label className="label">Tipo Documento</label>
                      <select className="select"><option>CC</option><option>NIT</option></select>
                    </div>
                    <div>
                      <label className="label">No. Documento</label>
                      <input className="input" />
                    </div>
                    <div>
                      <label className="label">Teléfono</label>
                      <input className="input" type="tel" />
                    </div>
                    <div>
                      <label className="label">Celular</label>
                      <input className="input" type="tel" />
                    </div>
                    <div>
                      <label className="label">Latitud</label>
                      <input className="input" placeholder="4.7110" />
                    </div>
                    <div>
                      <label className="label">Longitud</label>
                      <input className="input" placeholder="-74.0721" />
                    </div>
                    <div>
                      <label className="label">Cita de Cargue</label>
                      <input className="input" type="datetime-local" />
                    </div>
                    <div>
                      <label className="label">Horas Acordadas</label>
                      <input className="input" type="number" placeholder="2" />
                    </div>
                  </div>
                </div>

                {/* Destination */}
                <div className="card">
                  <div className="mb-4 flex items-center gap-2 text-lg font-semibold">
                    <MapPin className="h-5 w-5 text-danger-500" />
                    <h3>Sitio de Descargue (Destino)</h3>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                      <label className="label">Destinatario *</label>
                      <input className="input" placeholder="Nombre del destinatario" />
                    </div>
                    <div className="lg:col-span-2">
                      <label className="label">Dirección</label>
                      <input className="input" placeholder="Dirección de entrega" />
                    </div>
                    <div><label className="label">Tipo Doc</label><select className="select"><option>CC</option><option>NIT</option></select></div>
                    <div><label className="label">No. Documento</label><input className="input" /></div>
                    <div><label className="label">Teléfono</label><input className="input" type="tel" /></div>
                    <div><label className="label">Celular</label><input className="input" type="tel" /></div>
                    <div><label className="label">Latitud</label><input className="input" placeholder="6.2476" /></div>
                    <div><label className="label">Longitud</label><input className="input" placeholder="-75.5658" /></div>
                    <div><label className="label">Cita Descargue</label><input className="input" type="datetime-local" /></div>
                    <div><label className="label">Horas Acordadas</label><input className="input" type="number" placeholder="3" /></div>
                  </div>
                </div>
              </div>
            ),
          },
          {
            id: 'carga',
            label: 'Producto / Carga',
            content: (
              <div className="space-y-6">
                <div className="card">
                  <h3 className="mb-4 text-lg font-semibold">Detalle de la Carga</h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div><label className="label">Naturaleza de la Carga</label><input className="input" placeholder="Ej: Alimentos, Electrodomésticos..." /></div>
                    <div><label className="label">Tipo de Carga</label><select className="select"><option>General</option><option>Peligrosa</option><option>Refrigerada</option></select></div>
                    <div><label className="label">Unidad de Medida</label><select className="select"><option>KG</option><option>TON</option></select></div>
                    <div><label className="label">Peso Bruto (kg)</label><input className="input" type="number" /></div>
                    <div><label className="label">Peso Neto (kg)</label><input className="input" type="number" /></div>
                    <div><label className="label">Volumen (m³)</label><input className="input" type="number" step="0.01" /></div>
                  </div>
                </div>

                {/* Remisiones */}
                <div className="card">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Remisiones / Items de Carga</h3>
                    <button onClick={addRemision} className="btn-primary btn-sm">
                      <Plus className="h-4 w-4" /> Agregar Remisión
                    </button>
                  </div>
                  {remisiones.length === 0 ? (
                    <div className="empty-state py-8">
                      <p className="text-sm text-surface-500">No hay remisiones agregadas</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {remisiones.map((rem) => (
                        <div key={rem.id} className="rounded-lg border border-surface-200 p-4 dark:border-surface-700">
                          <div className="mb-3 grid gap-3 md:grid-cols-4">
                            <div><label className="label">No. Remisión</label><input className="input" value={rem.numero} onChange={(e) => updateRemision(rem.id, 'numero', e.target.value)} /></div>
                            <div><label className="label">Cantidad</label><input className="input" type="number" value={rem.cantidad} onChange={(e) => updateRemision(rem.id, 'cantidad', e.target.value)} /></div>
                            <div><label className="label">Clase Empaque</label><select className="select" value={rem.empaque} onChange={(e) => updateRemision(rem.id, 'empaque', e.target.value)}><option>Caja</option><option>Estiba</option><option>Tambor</option></select></div>
                            <div><label className="label">Mercancía</label><input className="input" value={rem.mercancia} onChange={(e) => updateRemision(rem.id, 'mercancia', e.target.value)} /></div>
                            <div><label className="label">Peso Bruto (kg)</label><input className="input" type="number" value={rem.pesoBruto} onChange={(e) => updateRemision(rem.id, 'pesoBruto', e.target.value)} /></div>
                            <div><label className="label">Peso Neto (kg)</label><input className="input" type="number" value={rem.pesoNeto} onChange={(e) => updateRemision(rem.id, 'pesoNeto', e.target.value)} /></div>
                            <div><label className="label">Volumen (m³)</label><input className="input" type="number" step="0.01" value={rem.volumen} onChange={(e) => updateRemision(rem.id, 'volumen', e.target.value)} /></div>
                            <div className="flex items-end">
                              <button onClick={() => removeRemision(rem.id)} className="btn-danger btn-sm"><Trash2 className="h-4 w-4" /></button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="card">
                  <h3 className="mb-4 text-lg font-semibold">Valor Declarado</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div><label className="label">Valor Declarado de la Mercancía *</label>
                      <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500">$</span>
                        <input className="input pl-7" type="number" /></div>
                    </div>
                    <div><label className="label">Número de Bultos</label><input className="input" type="number" /></div>
                  </div>
                </div>
              </div>
            ),
          },
          {
            id: 'seguro',
            label: 'Seguro / Asignación',
            content: (
              <div className="space-y-6">
                <div className="card">
                  <h3 className="mb-4 text-lg font-semibold">Póliza de Transporte</h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div><label className="label">Tomador</label><input className="input" /></div>
                    <div><label className="label">Aseguradora</label><select className="select"><option>Seguros del Estado</option><option>Colpatria</option><option>Suramericana</option></select></div>
                    <div><label className="label">No. Póliza</label><input className="input" /></div>
                    <div><label className="label">Fecha de Vencimiento</label><input className="input" type="date" /></div>
                    <div className="flex items-end">
                      <label className="flex items-center gap-2"><input type="checkbox" className="rounded" /> <span className="text-sm">Solicitar nuevo seguro</span></label>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h3 className="mb-4 text-lg font-semibold">Asignación de Recursos</h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div><label className="label">Vehículo</label><select className="select"><option>XYZ-123 - Tractomula</option></select></div>
                    <div><label className="label">Conductor</label><select className="select"><option>Carlos Pérez</option></select></div>
                    <div><label className="label">Semirremolque</label><select className="select"><option>Sin remolque</option></select></div>
                    <div><label className="label">Sellos / Precintos</label><input className="input" /></div>
                  </div>
                </div>

                <div className="card">
                  <h3 className="mb-4 text-lg font-semibold">Observaciones</h3>
                  <textarea className="textarea" rows={4} placeholder="Instrucciones especiales, restricciones, notas..." />
                </div>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
