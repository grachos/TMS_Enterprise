import { useState } from 'react';
import {
  Truck, MapPin, Clock, CheckCircle, XCircle, Phone, MessageSquare,
  Camera, FileText, ChevronRight, Navigation, AlertTriangle
} from 'lucide-react';
import { StatusBadge } from '../../../components/ui/StatusBadge';

const mockViajesConductor = [
  {
    id: 'MF-2026-001', ruta: 'Bogotá → Medellín', vehiculo: 'XYZ-123',
    carga: 'Electrodomésticos', peso: '12,500 kg',
    estado: 'en_ruta', ubicacion: 'Honda, Tolima', proximoEvento: 'Llegada a Medellín',
    eta: '3h 15m', cliente: 'Distribuidora ABC'
  },
  {
    id: 'MF-2026-003', ruta: 'Medellín → Bogotá', vehiculo: 'DEF-789',
    carga: 'Textiles', peso: '8,200 kg',
    estado: 'cargando', ubicacion: 'Medellín, Antioquia', proximoEvento: 'Completar carga',
    eta: '-', cliente: 'Comercial XYZ'
  },
];

export default function PortalConductorDashboard() {
  const [viajeActivo, setViajeActivo] = useState(mockViajesConductor[0]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-surface-800 to-surface-900 p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-500 text-xl font-bold">
            CP
          </div>
          <div>
            <h1 className="text-xl font-bold">Carlos Pérez</h1>
            <p className="text-sm text-surface-400">Conductor · CC 79.123.456</p>
            <p className="text-xs text-surface-500">Licencia C2 · Vence: 12/2026</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="rounded-lg bg-white/10 p-3 hover:bg-white/20"><Phone className="h-5 w-5" /></button>
          <button className="rounded-lg bg-white/10 p-3 hover:bg-white/20"><MessageSquare className="h-5 w-5" /></button>
        </div>
      </div>

      {/* Active trip */}
      <div className="card border-l-4 border-l-primary-500">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Viaje Activo</h2>
            <p className="text-sm text-surface-500">{viajeActivo.id}</p>
          </div>
          <StatusBadge status={viajeActivo.estado} size="lg" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-lg bg-surface-50 p-3 dark:bg-surface-800">
              <MapPin className="h-5 w-5 text-primary-500" />
              <div>
                <p className="text-sm font-medium">{viajeActivo.ruta}</p>
                <p className="text-xs text-surface-500">Cliente: {viajeActivo.cliente}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-surface-50 p-3 dark:bg-surface-800">
                <p className="text-xs text-surface-500">Vehículo</p>
                <p className="font-medium">{viajeActivo.vehiculo}</p>
              </div>
              <div className="rounded-lg bg-surface-50 p-3 dark:bg-surface-800">
                <p className="text-xs text-surface-500">Carga</p>
                <p className="font-medium">{viajeActivo.peso}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-lg bg-warning-50 p-3 dark:bg-warning-900/10">
              <div className="flex items-center gap-2">
                <Navigation className="h-4 w-4 text-warning-600" />
                <span className="text-sm font-medium text-warning-800 dark:text-warning-300">
                  {viajeActivo.proximoEvento}
                </span>
              </div>
              <p className="mt-1 text-xs text-warning-600 dark:text-warning-400">
                ETA: {viajeActivo.eta}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="btn-primary flex-1">
                <Camera className="h-4 w-4" /> Reportar Novedad
              </button>
              <button className="btn-secondary">
                <Navigation className="h-4 w-4" /> Ruta
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Viajes pendientes */}
      <div className="card">
        <h3 className="mb-4 text-lg font-semibold">Próximos Viajes</h3>
        <div className="space-y-3">
          {mockViajesConductor.filter((v) => v.id !== viajeActivo.id).map((viaje) => (
            <div key={viaje.id}
              className="flex cursor-pointer items-center justify-between rounded-lg border border-surface-200 p-4 transition-colors hover:bg-surface-50 dark:border-surface-700 dark:hover:bg-surface-800">
              <div className="flex items-center gap-4">
                <Truck className="h-8 w-8 text-surface-400" />
                <div>
                  <p className="font-medium">{viaje.ruta}</p>
                  <p className="text-xs text-surface-500">{viaje.vehiculo} · {viaje.cliente}</p>
                </div>
              </div>
              <StatusBadge status={viaje.estado} />
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3">
        <button className="card-hover flex flex-col items-center gap-2 py-4">
          <Camera className="h-6 w-6 text-primary-500" />
          <span className="text-xs font-medium">Tomar Foto</span>
        </button>
        <button className="card-hover flex flex-col items-center gap-2 py-4">
          <FileText className="h-6 w-6 text-primary-500" />
          <span className="text-xs font-medium">Documentos</span>
        </button>
        <button className="card-hover flex flex-col items-center gap-2 py-4">
          <AlertTriangle className="h-6 w-6 text-warning-500" />
          <span className="text-xs font-medium">Novedad</span>
        </button>
      </div>
    </div>
  );
}
