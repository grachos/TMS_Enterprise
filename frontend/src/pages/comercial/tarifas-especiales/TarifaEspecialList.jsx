import { useState } from 'react';
import { Plus, Search, Eye, Edit2, Trash2, FileText } from 'lucide-react';

const mockEspeciales = [
  { id: 1, cliente: 'Distribuidora ABC', origen: 'Bogotá', destino: 'Medellín', descuento: '15%', vigencia: '30/06/2026', estado: 'activo' },
  { id: 2, cliente: 'Comercial XYZ', origen: 'Cali', destino: 'Barranquilla', descuento: '$ 200,000', vigencia: '15/07/2026', estado: 'activo' },
  { id: 3, cliente: 'Industrias 123', origen: 'Bogotá', destino: 'Cali', descuento: '10%', vigencia: '31/08/2026', estado: 'inactivo' },
];

export default function TarifaEspecialList() {
  const [search, setSearch] = useState('');

  const filtered = mockEspeciales.filter((t) =>
    t.cliente.toLowerCase().includes(search.toLowerCase()) ||
    t.origen.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tarifas Especiales</h1>
          <p className="page-subtitle">Acuerdos comerciales y descuentos por cliente</p>
        </div>
        <button className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Nueva Tarifa Especial</button>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input type="text" placeholder="Buscar por cliente, origen, destino..." value={search}
            onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Cliente</th><th>Origen</th><th>Destino</th><th>Descuento</th><th>Vigencia</th><th>Estado</th><th className="w-20">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id}>
                <td className="font-medium">{t.cliente}</td>
                <td>{t.origen}</td><td>{t.destino}</td>
                <td className="font-medium text-success-600">{t.descuento}</td>
                <td className="text-surface-500">{t.vigencia}</td>
                <td><span className={t.estado === 'activo' ? 'badge-success' : 'badge-danger'}>{t.estado}</span></td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5"><Edit2 className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5 text-danger-500"><Trash2 className="h-4 w-4" /></button>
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
