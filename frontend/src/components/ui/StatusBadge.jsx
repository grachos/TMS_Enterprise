import { CheckCircle, Clock, XCircle, AlertTriangle, Info, Truck } from 'lucide-react';

const statusConfig = {
  // Remesa states
  borrador: { label: 'Borrador', class: 'badge-neutral', icon: Clock },
  programado: { label: 'Programado', class: 'badge-info', icon: Clock },
  asignado: { label: 'Asignado', class: 'badge-info', icon: Truck },
  cargando: { label: 'Cargando', class: 'badge-warning', icon: AlertTriangle },
  en_transito: { label: 'En Tránsito', class: 'badge-warning', icon: Truck },
  en_ruta: { label: 'En Ruta', class: 'badge-warning', icon: Truck },
  entregado: { label: 'Entregado', class: 'badge-success', icon: CheckCircle },
  liquidado: { label: 'Liquidado', class: 'badge-success', icon: CheckCircle },
  anulado: { label: 'Anulado', class: 'badge-danger', icon: XCircle },
  activo: { label: 'Activo', class: 'badge-info', icon: Info },
  inactivo: { label: 'Inactivo', class: 'badge-neutral', icon: Clock },
  completado: { label: 'Completado', class: 'badge-success', icon: CheckCircle },
  despachado: { label: 'Despachado', class: 'badge-warning', icon: Truck },
  facturado: { label: 'Facturado', class: 'badge-success', icon: CheckCircle },
  pagado: { label: 'Pagado', class: 'badge-success', icon: CheckCircle },
  pendiente: { label: 'Pendiente', class: 'badge-warning', icon: Clock },
  pendiente_aprobacion: { label: 'Pendiente Apr.', class: 'badge-warning', icon: Clock },
  aprobado: { label: 'Aprobado', class: 'badge-success', icon: CheckCircle },
  aprobada: { label: 'Aprobada', class: 'badge-success', icon: CheckCircle },
  emitida: { label: 'Emitida', class: 'badge-info', icon: Info },
  enviada: { label: 'Enviada', class: 'badge-info', icon: Info },
  conciliada: { label: 'Conciliada', class: 'badge-success', icon: CheckCircle },
  cancelada: { label: 'Cancelada', class: 'badge-danger', icon: XCircle },
  cumplido: { label: 'Cumplido', class: 'badge-success', icon: CheckCircle },
  devuelto: { label: 'Devuelto', class: 'badge-danger', icon: AlertTriangle },
  cerrado: { label: 'Cerrado', class: 'badge-neutral', icon: Clock },
  solicitado: { label: 'Solicitado', class: 'badge-warning', icon: Clock },
  desembolsado: { label: 'Desembolsado', class: 'badge-success', icon: CheckCircle },
};

export function StatusBadge({ status, size = 'sm' }) {
  const config = statusConfig[status] || {
    label: status,
    class: 'badge-neutral',
    icon: Info,
  };

  const IconComponent = config.icon;
  const sizeClasses = size === 'lg' ? 'px-3 py-1 text-sm' : '';

  return (
    <span className={`${config.class} ${sizeClasses}`}>
      <IconComponent className="mr-1 inline h-3 w-3" />
      {config.label}
    </span>
  );
}
