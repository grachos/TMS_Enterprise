import { useState } from 'react';
import {
  Truck, MapPin, Clock, AlertTriangle, Phone, MessageSquare,
  Navigation, CheckCircle, XCircle, RefreshCw, Filter, Search
} from 'lucide-react';
import { StatusBadge } from '../../../components/ui/StatusBadge';

const mockViajes = [
  { id: 'MF-2026-001', remesas: 3, origen: 'Bogotá', destino: 'Medellín', vehiculo: 'XYZ-123', conductor: 'Carlos Pérez', celular: '3001234567', estado: 'en_ruta', ubicacion: 'Honda, Tolima', ultimaActualizacion: '2 min', eta: '3h 15m', lat: 5.2, lng: -74.74 },
  { id: 'MF-2026-002', remesas: 2, origen: 'Cali', destino: 'Barranquilla', vehiculo: 'ABC-456', conductor: 'Juan Gómez', celular: '3007654321', estado: 'en_ruta', ubicacion: 'Armenia, Quindío', ultimaActualizacion: '5 min', eta: '8h 30m', lat: 4.53, lng: -75.68 },
  { id: 'MF-2026-003', remesas: 1, origen: 'Medellín', destino: 'Bogotá', vehiculo: 'DEF-789', conductor: 'Pedro Martínez', celular: '3009876543', estado: 'cargando', ubicacion: 'Medellín, Antioquia', ultimaActualizacion: '1 min', eta: '-', lat: 6.25, lng: -75.58 },
  { id: 'MF-2026-004', remesas: 4, origen: 'Bogotá', destino: 'Cali', vehiculo: 'GHI-012', conductor: 'Luis Rodríguez', celular: '3004567890', estado: 'despachado', ubicacion: 'Bogotá, Cundinamarca', ultimaActualizacion: '10 min', eta: '10h 00m', lat: 4.71, lng: -74.07 },
];

const alerts = [
  { type: 'warning', message: 'Desviación de ruta - MF-2026-001 (5.3 km de la ruta planificada)' },
  { type: 'danger', message: 'Documentación pendiente - MF-2026-004 (MinTransporte no enviado)' },
  { type: 'info', message: 'Cambio de conductor solicitado - MF-2026-002' },
];

export default function ControlTrafico() {
  const [selectedViaje, setSelectedViaje] = useState(null);
  const [search, setSearch] = useState('');
  const [filterEstado, setFilterEstado] = useState('todos');

  const filtered = mockViajes.filter((v) => {
    if (search && !v.id.toLowerCase().includes(search.toLowerCase()) && !v.conductor.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterEstado !== 'todos' && v.estado !== filterEstado) return false;
    return true;
  });

  return (
    <div className="flex h-[calc(100vh-10rem)] gap-6">
      {/* Alerts bar */}
      {alerts.length > 0 && (
        <div className="absolute left-0 right-0 top-0 z-10 space-y-1 px-4 pt-2">
          {alerts.map((alert, i) => (
            <div
              key={i}
              className={`rounded-lg px-4 py-2 text-sm ${
                alert.type === 'warning' ? 'bg-warning-50 text-warning-800 dark:bg-warning-900/20 dark:text-warning-300' :
                alert.type === 'danger' ? 'bg-danger-50 text-danger-800 dark:bg-danger-900/20 dark:text-danger-300' :
                'bg-primary-50 text-primary-800 dark:bg-primary-900/20 dark:text-primary-300'
              }`}
            >
              <AlertTriangle className="mr-2 inline h-4 w-4" />
              {alert.message}
            </div>
          ))}
        </div>
      )}

      {/* Left panel - Map */}
      <div className="relative flex-1 overflow-hidden rounded-xl border border-surface-200 bg-surface-100 dark:border-surface-700">
        {/* Map placeholder - Leaflet would be integrated here */}
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <MapPin className="mx-auto mb-4 h-16 w-16 text-surface-300 dark:text-surface-600" />
            <p className="text-surface-500">Mapa de seguimiento en tiempo real</p>
            <p className="text-xs text-surface-400">(Leaflet + OpenStreetMap)</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {mockViajes.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedViaje(v)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    v.estado === 'en_ruta' ? 'bg-warning-100 text-warning-700 dark:bg-warning-900/30' :
                    v.estado === 'cargando' ? 'bg-info-100 text-info-700 dark:bg-info-900/30' :
                    'bg-primary-100 text-primary-700 dark:bg-primary-900/30'
                  }`}
                >
                  <Truck className="mr-1 inline h-3 w-3" />
                  {v.vehiculo}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Map controls */}
        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
          <button className="btn-secondary btn-sm">
            <RefreshCw className="h-4 w-4" />
            Actualizar
          </button>
          <button className="btn-secondary btn-sm">
            <Navigation className="h-4 w-4" />
            Centrar
          </button>
        </div>
      </div>

      {/* Right panel - List */}
      <div className="flex w-96 flex-col rounded-xl border border-surface-200 bg-white dark:border-surface-700 dark:bg-surface-900">
        {/* Search & filters */}
        <div className="border-b border-surface-200 p-4 dark:border-surface-700">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <input
              type="text"
              placeholder="Buscar viaje o conductor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10"
            />
          </div>
          <div className="flex gap-2">
            {['todos', 'en_ruta', 'cargando', 'despachado'].map((f) => (
              <button
                key={f}
                onClick={() => setFilterEstado(f)}
                className={`btn-sm ${filterEstado === f ? 'btn-primary' : 'btn-secondary'}`}
              >
                {f === 'todos' ? 'Todos' : f === 'en_ruta' ? 'En Ruta' : f === 'cargando' ? 'Cargando' : 'Despachado'}
              </button>
            ))}
          </div>
        </div>

        {/* Trip list */}
        <div className="flex-1 overflow-y-auto divide-y divide-surface-100 dark:divide-surface-800">
          {filtered.map((viaje) => (
            <div
              key={viaje.id}
              className={`cursor-pointer p-4 transition-colors hover:bg-surface-50 dark:hover:bg-surface-800 ${
                selectedViaje?.id === viaje.id ? 'bg-primary-50 dark:bg-primary-900/10' : ''
              }`}
              onClick={() => setSelectedViaje(viaje)}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-primary-600">{viaje.id}</span>
                <StatusBadge status={viaje.estado} />
              </div>
              <div className="mb-1 flex items-center gap-2 text-sm">
                <Truck className="h-4 w-4 text-surface-400" />
                <span>{viaje.vehiculo}</span>
                <span className="text-surface-400">|</span>
                <span>{viaje.conductor}</span>
              </div>
              <div className="mb-1 flex items-center gap-2 text-xs text-surface-500">
                <MapPin className="h-3 w-3" />
                <span>{viaje.ubicacion}</span>
                <span className="ml-auto">{viaje.ultimaActualizacion}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-surface-500">ETA: <strong>{viaje.eta}</strong></span>
                <div className="flex gap-2">
                  <button className="rounded p-1 hover:bg-surface-100 dark:hover:bg-surface-700" title="Llamar">
                    <Phone className="h-3.5 w-3.5 text-surface-400" />
                  </button>
                  <button className="rounded p-1 hover:bg-surface-100 dark:hover:bg-surface-700" title="Enviar mensaje">
                    <MessageSquare className="h-3.5 w-3.5 text-surface-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats footer */}
        <div className="border-t border-surface-200 p-3 dark:border-surface-700">
          <div className="flex justify-between text-xs text-surface-500">
            <span>{mockViajes.filter((v) => v.estado === 'en_ruta').length} en ruta</span>
            <span>{mockViajes.filter((v) => v.estado === 'cargando').length} cargando</span>
            <span>{mockViajes.length} total</span>
          </div>
        </div>
      </div>
    </div>
  );
}
