import { useState } from 'react';
import { Plus, Search, Eye, Edit2, Shield, ShieldCheck } from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';
import toast from 'react-hot-toast';

const mockRoles = [
  { id: 1, nombre: 'Super Admin', descripcion: 'Acceso total al sistema', usuarios: 1, permisos: 48 },
  { id: 2, nombre: 'Administrador', descripcion: 'Gestión administrativa completa', usuarios: 2, permisos: 40 },
  { id: 3, nombre: 'Comercial', descripcion: 'Cotizaciones y pedidos', usuarios: 3, permisos: 25 },
  { id: 4, nombre: 'Despachador', descripcion: 'Operaciones y despachos', usuarios: 4, permisos: 28 },
  { id: 5, nombre: 'Operaciones', descripcion: 'Gestión operativa', usuarios: 2, permisos: 30 },
  { id: 6, nombre: 'Facturación', descripcion: 'Facturación y cartera', usuarios: 2, permisos: 20 },
  { id: 7, nombre: 'Tesorería', descripcion: 'Pagos y anticipos', usuarios: 1, permisos: 18 },
  { id: 8, nombre: 'Conductor', descripcion: 'Portal del conductor', usuarios: 15, permisos: 8 },
  { id: 9, nombre: 'Cliente', descripcion: 'Portal del cliente', usuarios: 20, permisos: 6 },
];

export default function RolesList() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingRol, setEditingRol] = useState(null);

  const filtered = mockRoles.filter((r) =>
    r.nombre.toLowerCase().includes(search.toLowerCase())
  );

  const openEdit = (rol) => {
    setEditingRol(rol);
    setShowModal(true);
  };

  const openCreate = () => {
    setEditingRol(null);
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Roles</h1>
          <p className="page-subtitle">Gestión de roles y permisos del sistema</p>
        </div>
        <button className="btn-primary btn-sm" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Nuevo Rol
        </button>
      </div>

      <div className="card">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar rol..." value={search}
            onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((rol) => (
            <div key={rol.id} className="rounded-lg border border-surface-200 p-4 dark:border-surface-700">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary-100 p-2 text-primary-600 dark:bg-primary-900/30">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{rol.nombre}</h3>
                    <p className="text-xs text-surface-500">{rol.descripcion}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-surface-500">{rol.usuarios} usuario{rol.usuarios !== 1 ? 's' : ''}</span>
                <span className="text-surface-500">{rol.permisos} permiso{rol.permisos !== 1 ? 's' : ''}</span>
              </div>
              <div className="mt-3 flex justify-end gap-1">
                <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                <button className="btn-ghost btn-sm p-1.5" onClick={() => openEdit(rol)}><Edit2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}
        title={editingRol ? 'Editar Rol' : 'Nuevo Rol'} size="lg"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
            <button className="btn-primary" onClick={() => { toast.success(editingRol ? 'Rol actualizado' : 'Rol creado'); setShowModal(false); }}>
              {editingRol ? 'Actualizar' : 'Crear Rol'}
            </button>
          </>
        }>
        <div className="space-y-4">
          <div><label className="label">Nombre del Rol *</label><input className="input" defaultValue={editingRol?.nombre} /></div>
          <div><label className="label">Descripción</label><textarea className="textarea" rows={2} defaultValue={editingRol?.descripcion} /></div>
          <div className="divider" />
          <h4 className="font-medium">Permisos</h4>
          {['Dashboard', 'Comercial', 'Recursos', 'Operativo', 'Financiero', 'Reportes', 'Configuración', 'Portales', 'Integraciones'].map((mod) => (
            <div key={mod} className="flex items-center justify-between rounded-lg bg-surface-50 p-3 dark:bg-surface-800">
              <span className="text-sm font-medium">{mod}</span>
              <div className="flex gap-3">
                <label className="flex items-center gap-1 text-xs"><input type="checkbox" defaultChecked /> Ver</label>
                <label className="flex items-center gap-1 text-xs"><input type="checkbox" defaultChecked /> Crear</label>
                <label className="flex items-center gap-1 text-xs"><input type="checkbox" defaultChecked /> Editar</label>
                <label className="flex items-center gap-1 text-xs"><input type="checkbox" /> Eliminar</label>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
