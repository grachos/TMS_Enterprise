import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Truck,
  DollarSign,
  Package,
  Clock,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Users,
  CalendarDays,
  ArrowUpRight,
} from 'lucide-react';

const kpiData = [
  {
    label: 'Viajes Activos',
    value: '24',
    trend: '+12%',
    trendUp: true,
    icon: Truck,
    color: 'text-primary-600 bg-primary-100 dark:bg-primary-900/30',
  },
  {
    label: 'Facturación del Mes',
    value: '$458M',
    trend: '+8.2%',
    trendUp: true,
    icon: DollarSign,
    color: 'text-success-600 bg-success-100 dark:bg-success-900/30',
  },
  {
    label: 'Pendientes de Entrega',
    value: '8',
    trend: '-3%',
    trendUp: false,
    icon: Package,
    color: 'text-warning-600 bg-warning-100 dark:bg-warning-900/30',
  },
  {
    label: 'OTIF',
    value: '94.2%',
    trend: '+2.1%',
    trendUp: true,
    icon: CheckCircle2,
    color: 'text-success-600 bg-success-100 dark:bg-success-900/30',
  },
  {
    label: 'Vehículos Disponibles',
    value: '18',
    trend: '82%',
    trendUp: true,
    icon: Truck,
    color: 'text-info-600 bg-info-100 dark:bg-info-900/30',
  },
  {
    label: 'Cumplidos del Día',
    value: '12',
    trend: '+5%',
    trendUp: true,
    icon: Clock,
    color: 'text-primary-600 bg-primary-100 dark:bg-primary-900/30',
  },
];

const recentShipments = [
  { id: 'REM-001', client: 'Distribuidora ABC', origin: 'Bogotá', destination: 'Medellín', status: 'En tránsito', eta: '2h 15m' },
  { id: 'REM-002', client: 'Comercial XYZ', origin: 'Cali', destination: 'Barranquilla', status: 'Cargando', eta: '4h 30m' },
  { id: 'REM-003', client: 'Industrias 123', origin: 'Bogotá', destination: 'Cali', status: 'Entregado', eta: '-' },
  { id: 'REM-004', client: 'Almacenes SAS', origin: 'Medellín', destination: 'Bogotá', status: 'En tránsito', eta: '1h 45m' },
  { id: 'REM-005', client: 'Logística Integral', origin: 'Barranquilla', destination: 'Santa Marta', status: 'Programado', eta: '6h 00m' },
];

const statusConfig = {
  'En tránsito': { class: 'badge-info', icon: Truck },
  'Cargando': { class: 'badge-warning', icon: Package },
  'Entregado': { class: 'badge-success', icon: CheckCircle2 },
  'Programado': { class: 'badge-neutral', icon: Clock },
};

export default function Dashboard() {
  const [dateRange, setDateRange] = useState('today');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Resumen operativo del día {new Date().toLocaleDateString('es-CO', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="select w-40"
          >
            <option value="today">Hoy</option>
            <option value="week">Esta Semana</option>
            <option value="month">Este Mes</option>
            <option value="quarter">Este Trimestre</option>
          </select>
          <button className="btn-primary">
            <CalendarDays className="h-4 w-4" />
            <span>Filtrar</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpiData.map((kpi) => (
          <div key={kpi.label} className="kpi-card">
            <div className="flex items-start justify-between">
              <div className={`rounded-lg p-2 ${kpi.color}`}>
                <kpi.icon className="h-5 w-5" />
              </div>
              <span
                className={`kpi-trend-${kpi.trendUp ? 'up' : 'down'}`}
              >
                {kpi.trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {kpi.trend}
              </span>
            </div>
            <p className="kpi-value">{kpi.value}</p>
            <p className="kpi-label">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Charts and Tables */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Shipments */}
        <div className="card lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Viajes Recientes</h3>
            <button className="btn-ghost btn-sm text-primary-600">
              Ver todos <ArrowUpRight className="ml-1 h-3 w-3" />
            </button>
          </div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Remesa</th>
                  <th>Cliente</th>
                  <th>Origen</th>
                  <th>Destino</th>
                  <th>Estado</th>
                  <th>ETA</th>
                </tr>
              </thead>
              <tbody>
                {recentShipments.map((shipment) => {
                  const status = statusConfig[shipment.status] || { class: 'badge-neutral', icon: Clock };
                  const StatusIcon = status.icon;
                  return (
                    <tr key={shipment.id} className="cursor-pointer">
                      <td className="font-medium text-primary-600">{shipment.id}</td>
                      <td>{shipment.client}</td>
                      <td>{shipment.origin}</td>
                      <td>{shipment.destination}</td>
                      <td>
                        <span className={status.class}>
                          <StatusIcon className="mr-1 inline h-3 w-3" />
                          {shipment.status}
                        </span>
                      </td>
                      <td className="text-surface-500">{shipment.eta}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions & Alerts */}
        <div className="space-y-6">
          {/* Alerts */}
          <div className="card">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <AlertTriangle className="h-5 w-5 text-warning-500" />
              Alertas
            </h3>
            <div className="space-y-3">
              <div className="rounded-lg bg-warning-50 p-3 dark:bg-warning-900/10">
                <p className="text-sm font-medium text-warning-800 dark:text-warning-300">
                  Conductor retrasado
                </p>
                <p className="mt-1 text-xs text-warning-600 dark:text-warning-400">
                  Carlos Pérez - Ruta Bogotá - Medellín (Retraso 45min)
                </p>
              </div>
              <div className="rounded-lg bg-danger-50 p-3 dark:bg-danger-900/10">
                <p className="text-sm font-medium text-danger-800 dark:text-danger-300">
                  Documentación pendiente
                </p>
                <p className="mt-1 text-xs text-danger-600 dark:text-danger-400">
                  Manifiesto MF-2024-089 requiere documentos MinTransporte
                </p>
              </div>
              <div className="rounded-lg bg-primary-50 p-3 dark:bg-primary-900/10">
                <p className="text-sm font-medium text-primary-800 dark:text-primary-300">
                  Mantenimiento programado
                </p>
                <p className="mt-1 text-xs text-primary-600 dark:text-primary-400">
                  Vehículo XYZ-123 - Cambio de aceite mañana
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold">Acciones Rápidas</h3>
            <div className="grid grid-cols-2 gap-2">
              <button className="btn-secondary btn-sm">
                <Package className="h-4 w-4" />
                Nueva Remesa
              </button>
              <button className="btn-secondary btn-sm">
                <Truck className="h-4 w-4" />
                Nuevo Manifiesto
              </button>
              <button className="btn-secondary btn-sm">
                <Users className="h-4 w-4" />
                Registrar Cliente
              </button>
              <button className="btn-secondary btn-sm">
                <MapPin className="h-4 w-4" />
                Control Tráfico
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
