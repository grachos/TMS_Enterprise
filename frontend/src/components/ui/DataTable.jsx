import { useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Search } from 'lucide-react';

export function DataTable({
  columns,
  data,
  onRowClick,
  pageSize = 10,
  searchable = true,
  selectable = true,
  loading = false,
  emptyMessage = 'No se encontraron registros',
  actions,
}) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState([]);
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  // Filter
  const filtered = data.filter((row) => {
    if (!search) return true;
    return columns.some((col) => {
      const value = col.accessor ? row[col.accessor] : '';
      return String(value).toLowerCase().includes(search.toLowerCase());
    });
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (!sortField) return 0;
    const aVal = a[sortField];
    const bVal = b[sortField];
    if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  // Paginate
  const pages = Math.ceil(sorted.length / pageSize);
  const currentPage = sorted.slice(page * pageSize, (page + 1) * pageSize);

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    if (selected.length === currentPage.length) {
      setSelected([]);
    } else {
      setSelected(currentPage.map((r) => r.id));
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="loading-spinner h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      {searchable && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            className="input pl-10"
          />
        </div>
      )}

      {/* Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              {selectable && (
                <th className="w-10">
                  <input
                    type="checkbox"
                    checked={selected.length === currentPage.length && currentPage.length > 0}
                    onChange={toggleAll}
                    className="rounded border-surface-300"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.accessor || col.header}
                  className={col.sortable ? 'cursor-pointer select-none' : ''}
                  onClick={() => col.sortable && handleSort(col.accessor)}
                >
                  <div className="flex items-center gap-1">
                    {col.header}
                    {col.sortable && sortField === col.accessor && (
                      sortDir === 'asc' ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                    )}
                  </div>
                </th>
              ))}
              {actions && <th className="w-20">Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {currentPage.map((row) => (
              <tr
                key={row.id}
                className={`cursor-pointer ${selected.includes(row.id) ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''}`}
                onClick={() => onRowClick?.(row)}
              >
                {selectable && (
                  <td onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selected.includes(row.id)}
                      onChange={() => toggleSelect(row.id)}
                      className="rounded border-surface-300"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.accessor || col.header}>
                    {col.render
                      ? col.render(row[col.accessor], row)
                      : row[col.accessor]}
                  </td>
                ))}
                {actions && (
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-1">
                      {actions(row)}
                    </div>
                  </td>
                )}
              </tr>
            ))}
            {currentPage.length === 0 && (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0) + (actions ? 1 : 0)}>
                  <div className="empty-state py-12">
                    <p className="text-surface-500">{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-500">
          {sorted.length > 0
            ? `Mostrando ${page * pageSize + 1} a ${Math.min((page + 1) * pageSize, sorted.length)} de ${sorted.length}`
            : '0 registros'}
        </p>
        {pages > 1 && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="btn-secondary btn-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: Math.min(pages, 5) }, (_, i) => {
              const pageNum = Math.max(0, Math.min(page - 2, pages - 5)) + i;
              if (pageNum >= pages) return null;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`btn-sm ${page === pageNum ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {pageNum + 1}
                </button>
              );
            })}
            <button
              onClick={() => setPage(Math.min(pages - 1, page + 1))}
              disabled={page >= pages - 1}
              className="btn-secondary btn-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
