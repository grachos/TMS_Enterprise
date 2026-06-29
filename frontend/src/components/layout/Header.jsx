import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import {
  Menu,
  Bell,
  Moon,
  Sun,
  Search,
  User,
  LogOut,
  Settings,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';

export function Header({ onMenuClick, sidebarOpen, onToggleSidebar }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const profileRef = useRef(null);
  const notificationsRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getRoleBadge = (role) => {
    const roles = {
      super_admin: { label: 'Super Admin', class: 'badge-danger' },
      admin: { label: 'Administrador', class: 'badge-info' },
      despachador: { label: 'Despachador', class: 'badge-warning' },
      operaciones: { label: 'Operaciones', class: 'badge-neutral' },
      comercial: { label: 'Comercial', class: 'badge-success' },
      facturacion: { label: 'Facturación', class: 'badge-info' },
      contabilidad: { label: 'Contabilidad', class: 'badge-neutral' },
      tesoreria: { label: 'Tesorería', class: 'badge-warning' },
      gerencia: { label: 'Gerencia', class: 'badge-danger' },
      cliente: { label: 'Cliente', class: 'badge-success' },
      conductor: { label: 'Conductor', class: 'badge-warning' },
      auditor: { label: 'Auditor', class: 'badge-neutral' },
    };
    return roles[role] || { label: role, class: 'badge-neutral' };
  };

  const roleBadge = getRoleBadge(user?.role);

  return (
    <header className="flex h-16 items-center justify-between border-b border-surface-200 bg-white px-4 dark:border-surface-800 dark:bg-surface-900 lg:px-6">
      {/* Left section */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <button
          onClick={onToggleSidebar}
          className="hidden rounded-lg p-2 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 lg:block"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Search */}
        <div className={`relative ${searchOpen ? 'block' : 'hidden md:block'}`}>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder="Buscar módulos, documentos..."
            className="input w-64 pl-10 text-sm lg:w-96"
            onFocus={() => setSearchOpen(true)}
          />
        </div>
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="rounded-lg p-2 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 md:hidden"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative" ref={notificationsRef}>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative rounded-lg p-2 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger-500 ring-2 ring-white dark:ring-surface-900" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-surface-200 bg-white shadow-modal dark:border-surface-700 dark:bg-surface-800">
              <div className="border-b border-surface-200 px-4 py-3 dark:border-surface-700">
                <p className="text-sm font-semibold">Notificaciones</p>
              </div>
              <div className="max-h-64 overflow-y-auto p-2">
                <div className="rounded-lg p-3 text-center text-sm text-surface-500">
                  No hay notificaciones nuevas
                </div>
              </div>
              <div className="border-t border-surface-200 p-2 dark:border-surface-700">
                <button className="btn-ghost w-full text-xs">
                  Ver todas las notificaciones
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800"
          title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-surface-100 dark:hover:bg-surface-800"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700 dark:bg-primary-900 dark:text-primary-300">
              {user?.nombre?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="hidden text-left md:block">
              <p className="text-sm font-medium leading-tight text-surface-900 dark:text-surface-100">
                {user?.nombre} {user?.apellido}
              </p>
              <span className={roleBadge.class}>{roleBadge.label}</span>
            </div>
            <ChevronDown className="hidden h-4 w-4 text-surface-400 md:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-surface-200 bg-white shadow-modal dark:border-surface-700 dark:bg-surface-800">
              <div className="border-b border-surface-200 px-4 py-3 dark:border-surface-700">
                <p className="text-sm font-medium">{user?.nombre} {user?.apellido}</p>
                <p className="text-xs text-surface-500">{user?.email}</p>
              </div>
              <div className="p-1.5">
                <button
                  onClick={() => { navigate('/configuracion/usuarios'); setProfileOpen(false); }}
                  className="sidebar-link w-full"
                >
                  <User className="h-4 w-4" />
                  <span>Mi Perfil</span>
                </button>
                <button
                  onClick={() => { navigate('/configuracion/general'); setProfileOpen(false); }}
                  className="sidebar-link w-full"
                >
                  <Settings className="h-4 w-4" />
                  <span>Configuración</span>
                </button>
                <button className="sidebar-link w-full">
                  <HelpCircle className="h-4 w-4" />
                  <span>Ayuda</span>
                </button>
              </div>
              <div className="border-t border-surface-200 p-1.5 dark:border-surface-700">
                <button
                  onClick={handleLogout}
                  className="sidebar-link w-full text-danger-600 hover:bg-danger-50 dark:text-danger-400 dark:hover:bg-danger-900/20"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
