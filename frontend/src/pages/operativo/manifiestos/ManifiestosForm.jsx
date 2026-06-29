import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Send, Plus, Trash2, Truck, MapPin, Weight, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

const mockRemesasDisponibles = [
  { id: 'REM-0001', cliente: 'Distribuidora ABC', origen: 'Bogotá', destino: 'Medellín', peso: 1200, volumen: 8, estado: 'programado' },
  { id: 'REM-0002', cliente: 'Comercial XYZ', origen: 'Bogotá', destino: 'Medellín', peso: 2500, volumen: 15, estado: 'programado' },
  { id: 'REM-0003', cliente: 'Industrias 123', origen: 'Bogotá', destino: 'Medellín', peso: 800, volumen: 5, estado: 'programado' },
  { id: 'REM-0004', cliente: 'Almacenes SAS', origen: 'Bogotá', destino: 'Medellín', peso: 3500, volumen: 22, estado: 'programado' },
];

export default function ManifiestosForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    ciudadOrigen: 'Bogotá',
    ciudadDestino: 'Medellín',
    tipoDespacho: 'nacional',
    vehiculo: '',
    conductor: '',
    remolque: '',
    fechaSalida: '',
    observaciones: '',
  });

  const [selectedRemesas, setSelectedRemesas] = useState([]);
  const [step, setStep] = useState(1);

  const toggleRemesa = (remesaId) => {
    setSelectedRemesas((prev) =>
      prev.includes(remesaId) ? prev.filter((id) => id !== remesaId) : [...prev, remesaId],
    );
  };

  const totalPeso = selectedRemesas.reduce((sum, id) => {
    const rem = mockRemesasDisponibles.find((r) => r.id === id);
    return sum + (rem?.peso || 0);
  }, 0);

  const totalVolumen = selectedRemesas.reduce((sum, id) => {
    const rem = mockRemesasDisponibles.find((r) => r.id === id);
    return sum + (rem?.volumen || 0);
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(isEditing ? 'Manifiesto actualizado' : 'Manifiesto creado exitosamente');
    navigate('/operativo/manifiestos');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/operativo/manifiestos')} className="btn-ghost btn-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="page-title">
              {isEditing ? 'Editar Manifiesto' : 'Nuevo Manifiesto'}
            </h1>
            <p className="page-subtitle">Consolidación de carga para despacho</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary" onClick={() => navigate('/operativo/manifiestos')}>
            Cancelar
          </button>
          <button className="btn-primary" onClick={handleSubmit}>
            <Save className="h-4 w-4" />
            {isEditing ? 'Actualizar' : 'Guardar Manifiesto'}
          </button>
        </div>
      </div>

      {/* Steps Progress */}
      <div className="card">
        <div className="flex items-center justify-between">
          {[
            { num: 1, label: 'Datos Generales' },
            { num: 2, label: 'Seleccionar Remesas' },
            { num: 3, label: 'Asignar Recursos' },
            { num: 4, label: 'Revisión Final' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <button
                onClick={() => setStep(s.num)}
                className={`flex items-center gap-2 ${
                  step >= s.num ? 'text-primary-600' : 'text-surface-400'
                }`}
              >
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                    step >= s.num
                      ? 'bg-primary-600 text-white'
                      : 'bg-surface-200 text-surface-500 dark:bg-surface-700'
                  }`}
                >
                  {s.num}
                </div>
                <span className="hidden text-sm font-medium sm:block">{s.label}</span>
              </button>
              {i < 3 && (
                <div
                  className={`mx-4 h-0.5 w-12 sm:w-24 ${
                    step > s.num ? 'bg-primary-600' : 'bg-surface-200 dark:bg-surface-700'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="card">
          <h3 className="mb-6 text-lg font-semibold">Datos Generales del Despacho</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="label">Ciudad Origen *</label>
              <select
                value={formData.ciudadOrigen}
                onChange={(e) => setFormData({ ...formData, ciudadOrigen: e.target.value })}
                className="select"
              >
                <option>Bogotá</option>
                <option>Medellín</option>
                <option>Cali</option>
                <option>Barranquilla</option>
              </select>
            </div>
            <div>
              <label className="label">Ciudad Destino *</label>
              <select
                value={formData.ciudadDestino}
                onChange={(e) => setFormData({ ...formData, ciudadDestino: e.target.value })}
                className="select"
              >
                <option>Medellín</option>
                <option>Bogotá</option>
                <option>Cali</option>
                <option>Barranquilla</option>
              </select>
            </div>
            <div>
              <label className="label">Tipo de Despacho *</label>
              <select
                value={formData.tipoDespacho}
                onChange={(e) => setFormData({ ...formData, tipoDespacho: e.target.value })}
                className="select"
              >
                <option value="nacional">Nacional</option>
                <option value="urbano">Urbano</option>
                <option value="redondo">Redondo</option>
              </select>
            </div>
            <div>
              <label className="label">Fecha de Salida</label>
              <input
                type="datetime-local"
                value={formData.fechaSalida}
                onChange={(e) => setFormData({ ...formData, fechaSalida: e.target.value })}
                className="input"
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button className="btn-primary" onClick={() => setStep(2)}>
              Continuar <ArrowLeft className="h-4 w-4 rotate-180" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Seleccionar Remesas para Consolidar</h3>
            <span className="text-sm text-surface-500">
              {selectedRemesas.length} seleccionadas | Peso: {totalPeso.toLocaleString()} kg | Vol: {totalVolumen} m³
            </span>
          </div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th className="w-10">
                    <input
                      type="checkbox"
                      checked={selectedRemesas.length === mockRemesasDisponibles.length}
                      onChange={() => {
                        if (selectedRemesas.length === mockRemesasDisponibles.length) {
                          setSelectedRemesas([]);
                        } else {
                          setSelectedRemesas(mockRemesasDisponibles.map((r) => r.id));
                        }
                      }}
                    />
                  </th>
                  <th>Remesa</th>
                  <th>Cliente</th>
                  <th>Origen</th>
                  <th>Destino</th>
                  <th>Peso (kg)</th>
                  <th>Vol (m³)</th>
                </tr>
              </thead>
              <tbody>
                {mockRemesasDisponibles.map((rem) => (
                  <tr key={rem.id} className="cursor-pointer" onClick={() => toggleRemesa(rem.id)}>
                    <td onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedRemesas.includes(rem.id)}
                        onChange={() => toggleRemesa(rem.id)}
                      />
                    </td>
                    <td className="font-medium text-primary-600">{rem.id}</td>
                    <td>{rem.cliente}</td>
                    <td>{rem.origen}</td>
                    <td>{rem.destino}</td>
                    <td>{rem.peso.toLocaleString()}</td>
                    <td>{rem.volumen}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-surface-50 font-semibold dark:bg-surface-800">
                  <td colSpan={5} className="text-right">Totales:</td>
                  <td>{totalPeso.toLocaleString()} kg</td>
                  <td>{totalVolumen} m³</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-6 flex justify-between">
            <button className="btn-secondary" onClick={() => setStep(1)}>
              Anterior
            </button>
            <button
              className="btn-primary"
              onClick={() => setStep(3)}
              disabled={selectedRemesas.length === 0}
            >
              Continuar
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="card">
          <h3 className="mb-6 text-lg font-semibold">Asignar Recursos</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="label">Vehículo *</label>
              <select className="select">
                <option value="">Seleccionar vehículo...</option>
                <option>XYZ-123 - Tractomula 3 Ejes</option>
                <option>ABC-456 - Sencillo</option>
                <option>DEF-789 - Furgón</option>
              </select>
              <div className="mt-1 flex gap-4 text-xs text-surface-500">
                <span>Capacidad: 25,000 kg</span>
                <span>Vol: 80 m³</span>
                <span>SOAT: Vigente</span>
              </div>
            </div>
            <div>
              <label className="label">Conductor *</label>
              <select className="select">
                <option value="">Seleccionar conductor...</option>
                <option>Carlos Pérez - CC 12345</option>
                <option>Juan Gómez - CC 67890</option>
                <option>Pedro Martínez - CC 11121</option>
              </select>
              <div className="mt-1 flex gap-4 text-xs text-surface-500">
                <span>Licencia: C2</span>
                <span>Vence: 12/2026</span>
              </div>
            </div>
            <div>
              <label className="label">Semirremolque (opcional)</label>
              <select className="select">
                <option value="">Sin remolque</option>
                <option>RMT-001 - Plataforma</option>
                <option>RMT-002 - Contenedor 40'</option>
              </select>
            </div>
            <div>
              <label className="label">Ruta / Observaciones</label>
              <textarea
                className="textarea"
                rows={3}
                placeholder="Especificaciones de la ruta, puntos de paso..."
              />
            </div>
          </div>
          <div className="mt-6 flex justify-between">
            <button className="btn-secondary" onClick={() => setStep(2)}>
              Anterior
            </button>
            <button className="btn-primary" onClick={() => setStep(4)}>
              Revisar Manifiesto
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          {/* Summary cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="kpi-card">
              <Truck className="mb-2 h-5 w-5 text-primary-500" />
              <p className="kpi-value">{selectedRemesas.length}</p>
              <p className="kpi-label">Remesas Consolidadas</p>
            </div>
            <div className="kpi-card">
              <Weight className="mb-2 h-5 w-5 text-warning-500" />
              <p className="kpi-value">{totalPeso.toLocaleString()} kg</p>
              <p className="kpi-label">Peso Total</p>
            </div>
            <div className="kpi-card">
              <MapPin className="mb-2 h-5 w-5 text-success-500" />
              <p className="kpi-value">{formData.ciudadOrigen} → {formData.ciudadDestino}</p>
              <p className="kpi-label">Ruta</p>
            </div>
            <div className="kpi-card">
              <DollarSign className="mb-2 h-5 w-5 text-success-500" />
              <p className="kpi-value">$ 4,200,000</p>
              <p className="kpi-label">Valor Flete Estimado</p>
            </div>
          </div>

          {/* Documents check */}
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold">Documentos Reglamentarios</h3>
            <div className="space-y-3">
              {[
                { doc: 'SOAT', estado: 'ok', vence: '15/08/2026' },
                { doc: 'Revisión Técnico Mecánica', estado: 'ok', vence: '20/09/2026' },
                { doc: 'Seguro Contractual', estado: 'ok', vence: '30/12/2026' },
                { doc: 'Licencia Conductor', estado: 'ok', vence: '10/05/2027' },
              ].map((d) => (
                <div key={d.doc} className="flex items-center justify-between rounded-lg bg-success-50 p-3 dark:bg-success-900/10">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-success-500" />
                    <span className="text-sm font-medium">{d.doc}</span>
                  </div>
                  <span className="text-xs text-surface-500">Vence: {d.vence}</span>
                </div>
              ))}
            </div>
          </div>

          {/* XML Preview */}
          <div className="card">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">XML MinTransporte</h3>
              <span className="badge-success">Generado automáticamente</span>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-surface-50 p-4 text-xs dark:bg-surface-800">
              {`<?xml version="1.0" encoding="UTF-8"?>
<manifiestoCarga>
  <numero>MF-2026-000001</numero>
  <fecha>${new Date().toISOString().split('T')[0]}</fecha>
  <origen>Bogotá</origen>
  <destino>Medellín</destino>
  <remesas>${selectedRemesas.length}</remesas>
  <pesoTotal>${totalPeso}</pesoTotal>
  <vehiculo>XYZ-123</vehiculo>
  <conductor>Carlos Pérez</conductor>
</manifiestoCarga>`}
            </pre>
          </div>

          <div className="flex justify-between">
            <button className="btn-secondary" onClick={() => setStep(3)}>
              Anterior
            </button>
            <div className="flex gap-3">
              <button className="btn-secondary" onClick={() => navigate('/operativo/manifiestos')}>
                Guardar Borrador
              </button>
              <button className="btn-primary" onClick={handleSubmit}>
                <Send className="h-4 w-4" />
                Confirmar y Despachar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
