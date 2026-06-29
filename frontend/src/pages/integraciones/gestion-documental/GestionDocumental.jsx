import { useState } from 'react';
import { Upload, Search, Download, Eye, Trash2, FileText, FolderOpen, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

const mockDocumentos = [
  { id: 1, nombre: 'Manifiesto MF-2026-001.pdf', tipo: 'PDF', categoria: 'Manifiestos', tamaño: '245 KB', fecha: '15/06/2026', usuario: 'Admin' },
  { id: 2, nombre: 'SOAT XYZ-123.pdf', tipo: 'PDF', categoria: 'Seguros', tamaño: '120 KB', fecha: '14/06/2026', usuario: 'Admin' },
  { id: 3, nombre: 'RTM DEF-789.pdf', tipo: 'PDF', categoria: 'Vehículos', tamaño: '89 KB', fecha: '14/06/2026', usuario: 'Admin' },
  { id: 4, nombre: 'Remision REM-0001.xlsx', tipo: 'XLSX', categoria: 'Remisiones', tamaño: '56 KB', fecha: '13/06/2026', usuario: 'María D.' },
  { id: 5, nombre: 'XML_MF-2026-001.xml', tipo: 'XML', categoria: 'MinTransporte', tamaño: '12 KB', fecha: '13/06/2026', usuario: 'Admin' },
  { id: 6, nombre: 'Factura FAC-0001.pdf', tipo: 'PDF', categoria: 'Facturación', tamaño: '320 KB', fecha: '12/06/2026', usuario: 'Ana F.' },
  { id: 7, nombre: 'Licencia_Conductor_CP.pdf', tipo: 'PDF', categoria: 'Conductores', tamaño: '180 KB', fecha: '11/06/2026', usuario: 'Admin' },
  { id: 8, nombre: 'Foto_Carga_REM-0002.jpg', tipo: 'JPG', categoria: 'Evidencias', tamaño: '1.2 MB', fecha: '10/06/2026', usuario: 'Carlos P.' },
];

export default function GestionDocumental() {
  const [search, setSearch] = useState('');
  const [categoria, setCategoria] = useState('todas');
  const [page, setPage] = useState(0);
  const perPage = 10;

  const filtered = mockDocumentos.filter((d) => {
    if (categoria !== 'todas' && d.categoria !== categoria) return false;
    if (search && !d.nombre.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  const pages = Math.ceil(filtered.length / perPage);
  const currentPage = filtered.slice(page * perPage, (page + 1) * perPage);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestión Documental</h1>
          <p className="page-subtitle">Repositorio centralizado de documentos</p>
        </div>
        <button className="btn-primary btn-sm">
          <Upload className="h-4 w-4" /> Subir Documento
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        {['Todas', 'Manifiestos', 'Seguros', 'Vehículos', 'Conductores', 'Facturación', 'Remisiones', 'Evidencias'].slice(0, 8).map((cat) => (
          <div key={cat}
            onClick={() => setCategoria(cat === 'Todas' ? 'todas' : cat)}
            className={`card-hover flex cursor-pointer items-center gap-3 p-4 ${categoria === (cat === 'Todas' ? 'todas' : cat) ? 'ring-2 ring-primary-500' : ''}`}>
            <FolderOpen className="h-8 w-8 text-primary-500" />
            <div>
              <p className="font-medium">{cat}</p>
              <p className="text-xs text-surface-500">{mockDocumentos.filter((d) => cat === 'Todas' || d.categoria === cat).length} archivos</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <input type="text" placeholder="Buscar documentos..." value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="input pl-10" />
          </div>
          <button className="btn-secondary btn-sm"><Filter className="h-4 w-4" /> Filtros</button>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th><th>Tipo</th><th>Categoría</th><th>Tamaño</th><th>Fecha</th><th>Subido por</th><th className="w-24">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentPage.map((doc) => (
              <tr key={doc.id}>
                <td className="flex items-center gap-2 font-medium">
                  <FileText className="h-4 w-4 text-surface-400" />
                  <span className="truncate max-w-[300px]">{doc.nombre}</span>
                </td>
                <td><span className="badge-neutral">{doc.tipo}</span></td>
                <td>{doc.categoria}</td>
                <td className="text-surface-500">{doc.tamaño}</td>
                <td className="text-surface-500">{doc.fecha}</td>
                <td className="text-xs text-surface-500">{doc.usuario}</td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn-ghost btn-sm p-1.5"><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5"><Download className="h-4 w-4" /></button>
                    <button className="btn-ghost btn-sm p-1.5 text-danger-500"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {currentPage.length === 0 && (
              <tr><td colSpan={7}><div className="empty-state py-12"><FileText className="mb-3 h-12 w-12 text-surface-300" /><p className="text-surface-500">No se encontraron documentos</p></div></td></tr>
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
