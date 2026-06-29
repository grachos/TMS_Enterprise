import { useState } from 'react';
import { Search, Edit2, RefreshCw, Table, Database, Tag, MapPin, Package, Users } from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';
import toast from 'react-hot-toast';

const gruposTablas = [
  {
    nombre: 'Geográfico',
    icon: MapPin,
    tablas: [
      { id: 1, nombre: 'Países', registros: 1 },
      { id: 2, nombre: 'Departamentos', registros: 33 },
      { id: 3, nombre: 'Ciudades', registros: 1120 },
      { id: 4, nombre: 'Zonas de Cobertura', registros: 45 },
    ],
  },
  {
    nombre: 'Producto / Carga',
    icon: Package,
    tablas: [
      { id: 5, nombre: 'Tipos de Carga', registros: 15 },
      { id: 6, nombre: 'Naturaleza de Carga', registros: 8 },
      { id: 7, nombre: 'Clases de Empaque', registros: 12 },
      { id: 8, nombre: 'Unidades de Medida', registros: 10 },
    ],
  },
  {
    nombre: 'Comercial',
    icon: Tag,
    tablas: [
      { id: 9, nombre: 'Tipos de Servicio', registros: 6 },
      { id: 10, nombre: 'Tipos de Operación', registros: 4 },
      { id: 11, nombre: 'Formas de Pago', registros: 5 },
      { id: 12, nombre: 'Monedas', registros: 3 },
    ],
  },
  {
    nombre: 'Recursos',
    icon: Users,
    tablas: [
      { id: 13, nombre: 'Tipos de Documento', registros: 5 },
      { id: 14, nombre: 'Categorías Licencia', registros: 3 },
      { id: 15, nombre: 'Tipos de Vehículo', registros: 10 },
      { id: 16, nombre: 'Clases de Vehículo', registros: 8 },
    ],
  },
];

export default function TablasList() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedTabla, setSelectedTabla] = useState(null);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tablas de Referencia</h1>
          <p className="page-subtitle">Mantenimiento de tablas paramétricas del sistema</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary btn-sm"><RefreshCw className="h-4 w-4" />Recargar</button>
        </div>
      </div>

      <div className="card">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar tabla..." value={search}
            onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {gruposTablas.map((grupo) => (
            <div key={grupo.nombre}>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-surface-600 dark:text-surface-400">
                <grupo.icon className="h-4 w-4" />
                {grupo.nombre}
              </h3>
              <div className="space-y-2">
                {grupo.tablas.filter((t) => t.nombre.toLowerCase().includes(search.toLowerCase())).map((tabla) => (
                  <div key={tabla.id}
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-surface-200 p-3 transition-colors hover:bg-surface-50 dark:border-surface-700 dark:hover:bg-surface-800"
                    onClick={() => { setSelectedTabla(tabla); setShowModal(true); }}>
                    <div className="flex items-center gap-3">
                      <Table className="h-4 w-4 text-primary-500" />
                      <span className="text-sm font-medium">{tabla.nombre}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-surface-500">{tabla.registros} registros</span>
                      <button className="btn-ghost btn-sm p-1"><Edit2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}
        title={selectedTabla?.nombre || 'Tabla'} size="lg"
        footer={<button className="btn-primary" onClick={() => setShowModal(false)}>Cerrar</button>}>
        <p className="text-surface-500">Gestión de registros de la tabla <strong>{selectedTabla?.nombre}</strong></p>
        <div className="mt-4 table-container">
          <table className="table">
            <thead><tr><th>Código</th><th>Nombre</th><th>Activo</th><th>Acciones</th></tr></thead>
            <tbody>
              <tr><td>01</td><td>Registro 1</td><td><span className="badge-success">Activo</span></td><td><button className="btn-ghost btn-sm p-1"><Edit2 className="h-4 w-4" /></button></td></tr>
              <tr><td>02</td><td>Registro 2</td><td><span className="badge-success">Activo</span></td><td><button className="btn-ghost btn-sm p-1"><Edit2 className="h-4 w-4" /></button></td></tr>
              <tr><td>03</td><td>Registro 3</td><td><span className="badge-danger">Inactivo</span></td><td><button className="btn-ghost btn-sm p-1"><Edit2 className="h-4 w-4" /></button></td></tr>
            </tbody>
          </table>
        </div>
      </Modal>
    </div>
  );
}
