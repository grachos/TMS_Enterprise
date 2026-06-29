import { useState } from 'react';
import {
  Package, Truck, Clock, CheckCircle, XCircle, Search, Download, Eye,
  FileText, Bell, User, Settings, BarChart3
} from 'lucide-react';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import { StatsCard } from '../../../components/ui/StatsCard';
import { Tabs } from '../../../components/ui/Tabs';

const mockEnvios = [
  { id: 'REM-0001', origen: 'Bogotá', destino: 'Medellín', fecha: '15/06/2026', estado: 'en_transito', eta: '2h 30m', valor: '$ 2,500,000' },
  { id: 'REM-0002', origen: 'Bogotá', destino: 'Cali', fecha: '14/06/2026', estado: 'entregado', eta: '-', valor: '$ 1,800,000' },
  { id: 'REM-0003', origen: 'Medellín', destino: 'Barranquilla', fecha: '16/06/2026', estado: 'programado', eta: 'Mañana', valor: '$ 3,200,000' },
  { id: 'REM-0004', origen: 'Cali', destino: 'Bogotá', fecha: '13/06/2026', estado: 'entregado', eta: '-', valor: '$ 2,100,000' },
  { id: 'REM-0005', origen: 'Bogotá', destino: 'Santa Marta', fecha: '17/06/2026', estado: 'cargando', eta: '5h', valor: '$ 4,500,000' },
];

export default function PortalClienteDashboard() {
  const [search, setSearch] = useState('');

  const filtered = mockEnvios.filter((e) =>
    e.id.toLowerCase().includes(search.toLowerCase()) ||
    e.origen.toLowerCase().includes(search.toLowerCase()) ||
    e.destino.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-primary-700 to-primary-900 p-6 text-white">
        <div>
          <h1 className="text-2xl font-bold">Portal del Cliente</h1>
          <p className="mt-1 text-primary-200">Distribuidora ABC S.A.S.</p>
          <p className="text-sm text-primary-300">NIT: 900.123.456-7</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="rounded-lg bg-white/10 p-2 hover:bg-white/20">
            <Bell className="h-5 w-5" />
          </button>
          <button className="rounded-lg bg-white/10 p-2 hover:bg-white/20">
            <Settings className="h-5 w-5" />
          </button>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
            DA
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard icon={Package} label="Envíos del Mes" value="24" trend="+15%" trendUp color="text-primary-600 bg-primary-100" />
        <StatsCard icon={Truck} label="En Tránsito" value="3" color="text-warning-600 bg-warning-100" />
        <StatsCard icon={CheckCircle} label="Entregados" value="18" trend="95%" trendUp color="text-success-600 bg-success-100" />
        <StatsCard icon={Clock} label="Pendientes" value="3" color="text-info-600 bg-info-100" />
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
        <input type="text" placeholder="Buscar por remesa, origen o destino..." value={search}
          onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
      </div>

      {/* Envíos */}
      <Tabs variant="pills" tabs={[
        { id: 'todos', label: 'Todos', count: mockEnvios.length,
          content: (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Remesa</th><th>Origen</th><th>Destino</th><th>Fecha</th><th>Valor</th><th>Estado</th><th>ETA</th><th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((envio) => (
                    <tr key={envio.id}>
                      <td className="font-medium text-primary-600">{envio.id}</td>
                      <td>{envio.origen}</td><td>{envio.destino}</td>
                      <td className="text-surface-500">{envio.fecha}</td>
                      <td>{envio.valor}</td>
                      <td><StatusBadge status={envio.estado} /></td>
                      <td className="text-surface-500">{envio.eta}</td>
                      <td>
                        <div className="flex gap-1">
                          <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                          <button className="btn-ghost btn-sm p-1.5"><Download className="h-4 w-4" /></button>
                          <button className="btn-ghost btn-sm p-1.5"><FileText className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        },
        { id: 'activos', label: 'Activos', count: 3,
          content: <p className="text-surface-500">Envíos activos...</p>
        },
        { id: 'entregados', label: 'Entregados', count: 18,
          content: <p className="text-surface-500">Envíos entregados...</p>
        },
        { id: 'facturas', label: 'Facturación', icon: FileText,
          content: <p className="text-surface-500">Historial de facturación...</p>
        },
      ]} />
    </div>
  );
}
