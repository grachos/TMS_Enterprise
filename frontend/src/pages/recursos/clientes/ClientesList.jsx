import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Eye, Edit2, Trash2, ChevronLeft, ChevronRight, FileText, Users, Building2 } from 'lucide-react';

const mockClientes = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  nombre: ['Distribuidora ABC SAS', 'Comercial XYZ Ltda', 'Industrias 123 SA', 'Almacenes SAS', 'Logística Integral'][i % 5],
  nit: `900.123.${456 + i}-${i + 1}`,
  contacto: ['Carlos López', 'María García', 'Pedro Ramírez', 'Ana Torres', 'Luis Herrera'][i % 5],
  telefono: `300${String(Math.floor(Math.random() * 10000000)).padStart(7, '0')}`,
  email: `contacto${i + 1}@cliente.com`,
  ciudad: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Santa Marta'][i % 5],
  estado: i === 2 ? 'inactivo' : 'activo',
}));

export default function ClientesList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const perPage = 10;
  const filtered = mockClientes.filter((c) =>
    c.nombre.toLowerCase().includes(search.toLowerCase()) ||
    c.nit.toLowerCase().includes(search.toLowerCase()) ||
    c.ciudad.toLowerCase().includes(search.toLowerCase())
  );
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Clientes</h1>
          <p className="page-subtitle">Gestión de clientes y empresas</p>
        </div>
        <button onClick={() => navigate('/recursos/clientes/nuevo')} className="btn-primary btn-sm">
          <Plus className="h-4 w-4" /> Nuevo Cliente
        </button>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar por nombre, NIT, ciudad..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>#</th><th>Cliente</th><th>NIT</th><th>Contacto</th><th>Teléfono</th><th>Email</th><th>Ciudad</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((cliente) => (
              <tr key={cliente.id} className="cursor-pointer" onClick={() => navigate(`/recursos/clientes/${cliente.id}`)}>
                <td>{cliente.id}</td>
                <td className="font-medium">{cliente.nombre}</td>
                <td className="text-xs text-surface-500">{cliente.nit}</td>
                <td>{cliente.contacto}</td>
                <td>{cliente.telefono}</td>
                <td className="text-surface-500">{cliente.email}</td>
                <td>{cliente.ciudad}</td>
                <td><span className={cliente.estado === 'activo' ? 'badge-success' : 'badge-danger'}>{cliente.estado}</span></td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="flex gap-1">
                    <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5"><Edit2 className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5 text-danger-500"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {currentPage.length === 0 && (
              <tr><td colSpan={9}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron clientes</p></div></td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-500">Mostrando {(page * perPage) + 1} a {Math.min((page + 1) * perPage, filtered.length)} de {filtered.length}</p>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="btn-secondary btn-sm"><ChevronLeft className="h-4 w-4" /></button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} onClick={() => setPage(i)} className={`btn-sm ${page === i ? 'btn-primary' : 'btn-secondary'}`}>{i + 1}</button>
          ))}
          <button onClick={() => setPage(Math.min(pages - 1, page + 1))} disabled={page >= pages - 1} className="btn-secondary btn-sm"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}
