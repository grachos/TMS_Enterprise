import { useState } from 'react';
import { Plus, Search, Shield, UserCheck, UserX, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import { Modal } from '../../../components/ui/Modal';
import toast from 'react-hot-toast';

const mockUsuarios = [
  { id: 1, nombre: 'Admin Principal', email: 'admin@tms.com', rol: 'super_admin', activo: true, ultimoAcceso: 'Hoy 08:30' },
  { id: 2, nombre: 'Carlos Comercial', email: 'carlos@tms.com', rol: 'comercial', activo: true, ultimoAcceso: 'Hoy 09:15' },
  { id: 3, nombre: 'María Despachos', email: 'maria@tms.com', rol: 'despachador', activo: true, ultimoAcceso: 'Ayer 14:20' },
  { id: 4, nombre: 'Juan Tesorería', email: 'juan@tms.com', rol: 'tesoreria', activo: false, ultimoAcceso: '10/06/2026' },
  { id: 5, nombre: 'Ana Facturación', email: 'ana@tms.com', rol: 'facturacion', activo: true, ultimoAcceso: 'Hoy 07:45' },
];

const rolConfig = {
  super_admin: { label: 'Super Admin', class: 'badge-danger' },
  admin: { label: 'Admin', class: 'badge-info' },
  comercial: { label: 'Comercial', class: 'badge-success' },
  despachador: { label: 'Despachador', class: 'badge-warning' },
  operaciones: { label: 'Operaciones', class: 'badge-neutral' },
  facturacion: { label: 'Facturación', class: 'badge-info' },
  contabilidad: { label: 'Contabilidad', class: 'badge-neutral' },
  tesoreria: { label: 'Tesorería', class: 'badge-warning' },
  gerencia: { label: 'Gerencia', class: 'badge-danger' },
};

export default function UsuariosList() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const filtered = mockUsuarios.filter((u) =>
    u.nombre.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const openEdit = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  const openCreate = () => {
    setEditingUser(null);
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Usuarios</h1>
          <p className="page-subtitle">Gestión de usuarios y acceso al sistema</p>
        </div>
        <button className="btn-primary btn-sm" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Nuevo Usuario
        </button>
      </div>

      <div className="card">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar por nombre o email..." value={search}
            onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Nombre</th><th>Email</th><th>Rol</th><th>Estado</th><th>Último Acceso</th><th className="w-20">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => {
                const rol = rolConfig[user.rol] || { label: user.rol, class: 'badge-neutral' };
                return (
                  <tr key={user.id}>
                    <td className="font-medium">{user.nombre}</td>
                    <td className="text-surface-500">{user.email}</td>
                    <td><span className={rol.class}>{rol.label}</span></td>
                    <td>{user.activo
                      ? <span className="badge-success"><UserCheck className="mr-1 h-3 w-3" />Activo</span>
                      : <span className="badge-danger"><UserX className="mr-1 h-3 w-3" />Inactivo</span>
                    }</td>
                    <td className="text-xs text-surface-500">{user.ultimoAcceso}</td>
                    <td>
                      <div className="flex gap-1">
                        <button className="btn-ghost btn-sm p-1.5" onClick={() => openEdit(user)}>
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button className="btn-ghost btn-sm p-1.5 text-danger-500">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Form Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}
        title={editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}
        footer={
          <>
            <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
            <button className="btn-primary" onClick={() => { toast.success(editingUser ? 'Usuario actualizado' : 'Usuario creado'); setShowModal(false); }}>
              {editingUser ? 'Actualizar' : 'Crear'}
            </button>
          </>
        }>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div><label className="label">Nombre *</label><input className="input" defaultValue={editingUser?.nombre} /></div>
            <div><label className="label">Apellido</label><input className="input" /></div>
            <div><label className="label">Email *</label><input className="input" type="email" defaultValue={editingUser?.email} /></div>
            {!editingUser && <div><label className="label">Contraseña *</label><input className="input" type="password" /></div>}
            <div><label className="label">Rol *</label>
              <select className="select" defaultValue={editingUser?.rol}>
                <option value="">Seleccionar...</option>
                <option value="super_admin">Super Admin</option>
                <option value="admin">Administrador</option>
                <option value="comercial">Comercial</option>
                <option value="despachador">Despachador</option>
                <option value="operaciones">Operaciones</option>
                <option value="facturacion">Facturación</option>
                <option value="contabilidad">Contabilidad</option>
                <option value="tesoreria">Tesorería</option>
                <option value="gerencia">Gerencia</option>
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 pb-2">
                <input type="checkbox" defaultChecked={editingUser?.activo !== false} className="rounded" />
                <span className="text-sm">Usuario activo</span>
              </label>
            </div>
          </div>
          {editingUser && (
            <>
              <div className="divider" />
              <h4 className="text-sm font-medium">Permisos Especiales</h4>
              <p className="text-xs text-surface-500">Los permisos se heredan del rol. Aquí puedes agregar permisos adicionales.</p>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
}
