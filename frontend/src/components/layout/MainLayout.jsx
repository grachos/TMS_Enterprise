import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-surface-50 dark:bg-surface-950">
      {/* Mobile sidebar backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 lg:static lg:z-auto ${
          sidebarOpen ? 'w-64' : 'w-0 lg:w-16'
        } transition-all duration-300`}
      >
        <Sidebar
          isOpen={sidebarOpen}
          mobileOpen={mobileSidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          onClose={() => setMobileSidebarOpen(false)}
        />
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          onMenuClick={() => setMobileSidebarOpen(true)}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl animate-fade-in">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-surface-200 px-6 py-3 dark:border-surface-800">
          <div className="flex items-center justify-between text-xs text-surface-400">
            <span>&copy; {new Date().getFullYear()} TMS Enterprise. Todos los derechos reservados.</span>
            <span>v1.0.0</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
