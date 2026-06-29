import { useState } from 'react';
import { Send, RefreshCw, CheckCircle, XCircle, AlertTriangle, FileText, Download, Eye, ExternalLink, BarChart3, Clock } from 'lucide-react';

const mockEnvios = [
  { id: 'MF-2026-001', fecha: '15/06/2026', estado: 'enviado', respuesta: 'OK', xmlRecibido: '15/06/2026 10:30', numViaje: 'VT-123456' },
  { id: 'MF-2026-002', fecha: '15/06/2026', estado: 'pendiente', respuesta: '-', xmlRecibido: '-', numViaje: '-' },
  { id: 'MF-2026-003', fecha: '14/06/2026', estado: 'error', respuesta: 'Error validación', xmlRecibido: '14/06/2026 08:15', numViaje: '-' },
  { id: 'MF-2026-004', fecha: '14/06/2026', estado: 'enviado', respuesta: 'OK', xmlRecibido: '14/06/2026 14:20', numViaje: 'VT-123455' },
  { id: 'MF-2026-005', fecha: '13/06/2026', estado: 'enviado', respuesta: 'OK', xmlRecibido: '13/06/2026 11:45', numViaje: 'VT-123454' },
];

export default function MinTransporteDashboard() {
  const [stats] = useState({
    enviados: 3,
    pendientes: 1,
    errores: 1,
    total: 5,
  });

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Integración MinTransporte</h1>
          <p className="page-subtitle">Envío de manifiestos electrónicos al RNDC</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><RefreshCw className="h-4 w-4" /> Sincronizar</button>
          <button className="btn-primary btn-sm"><Send className="h-4 w-4" /> Enviar Pendientes</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="kpi-card">
          <CheckCircle className="mb-2 h-5 w-5 text-success-500" />
          <p className="kpi-value">{stats.enviados}</p>
          <p className="kpi-label">Enviados Correctamente</p>
        </div>
        <div className="kpi-card">
          <Clock className="mb-2 h-5 w-5 text-warning-500" />
          <p className="kpi-value">{stats.pendientes}</p>
          <p className="kpi-label">Pendientes de Envío</p>
        </div>
        <div className="kpi-card">
          <XCircle className="mb-2 h-5 w-5 text-danger-500" />
          <p className="kpi-value">{stats.errores}</p>
          <p className="kpi-label">Con Errores</p>
        </div>
        <div className="kpi-card">
          <FileText className="mb-2 h-5 w-5 text-primary-500" />
          <p className="kpi-value">{stats.total}</p>
          <p className="kpi-label">Total Manifiestos</p>
        </div>
      </div>

      <div className="card border-l-4 border-l-primary-500">
        <div className="flex items-start gap-3">
          <ExternalLink className="mt-0.5 h-5 w-5 text-primary-500" />
          <div>
            <h4 className="font-medium">Estado de la Conexión</h4>
            <p className="mt-1 text-sm text-surface-500">
              <span className="badge-success">Conectado</span> Última sincronización: Hoy 10:30 AM
            </p>
          </div>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Manifiesto</th><th>Fecha</th><th>Estado</th><th>Respuesta</th><th>XML Recibido</th><th>No. Viaje RNDC</th><th className="w-24">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {mockEnvios.map((envio) => (
              <tr key={envio.id}>
                <td className="font-medium text-primary-600">{envio.id}</td>
                <td className="text-surface-500">{envio.fecha}</td>
                <td>
                  {envio.estado === 'enviado' ? <span className="badge-success">Enviado</span> :
                   envio.estado === 'pendiente' ? <span className="badge-warning">Pendiente</span> :
                   <span className="badge-danger">Error</span>}
                </td>
                <td className={envio.estado === 'error' ? 'text-danger-600' : 'text-success-600'}>{envio.respuesta}</td>
                <td className="text-xs text-surface-500">{envio.xmlRecibido}</td>
                <td className="text-surface-500">{envio.numViaje}</td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5"><Download className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
