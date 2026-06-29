import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard,
  Truck,
  ClipboardList,
  Users,
  Building2,
  Car,
  FileText,
  Shield,
  DollarSign,
  Receipt,
  BarChart3,
  Settings,
  ShieldCheck,
  UserCircle,
  MapPin,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Package,
  Quote,
  Route,
  FileSpreadsheet,
  Image,
  BookOpen,
  Database,
  X
} from 'lucide-react';

const menuItems = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard',
    roles: ['*'],
  },
  {
    label: 'Comercial',
    icon: Quote,
    roles: ['super_admin', 'admin', 'comercial', 'gerencia'],
    children: [
      { label: 'Tarifas', path: '/comercial/tarifas', icon: DollarSign },
      { label: 'Tarifas Especiales', path: '/comercial/tarifas-especiales', icon: DollarSign },
      { label: 'Cotizaciones', path: '/comercial/cotizaciones', icon: FileText },
      { label: 'Pedidos', path: '/comercial/pedidos', icon: Package },
    ],
  },
  {
    label: 'Recursos',
    icon: Users,
    roles: ['super_admin', 'admin', 'despachador', 'operaciones'],
    children: [
      { label: 'Clientes', path: '/recursos/clientes', icon: Building2 },
      { label: 'Conductores', path: '/recursos/conductores', icon: UserCircle },
      { label: 'Vehículos', path: '/recursos/vehiculos', icon: Car },
    ],
  },
  {
    label: 'Operaciones',
    icon: Truck,
    roles: ['super_admin', 'admin', 'despachador', 'operaciones'],
    children: [
      { label: 'Ordenes de Cargue', path: '/operativo/ordenes-cargue', icon: ClipboardList },
      { label: 'Remesas', path: '/operativo/remesas', icon: FileSpreadsheet },
      { label: 'Manifiestos', path: '/operativo/manifiestos', icon: Route },
      { label: 'Control de Tráfico', path: '/operativo/control-trafico', icon: MapPin },
      { label: 'Cumplidos', path: '/operativo/cumplidos', icon: ShieldCheck },
    ],
  },
  {
    label: 'Financiero',
    icon: DollarSign,
    roles: ['super_admin', 'admin', 'facturacion', 'contabilidad', 'tesoreria', 'gerencia'],
    children: [
      { label: 'Anticipos', path: '/financiero/anticipos', icon: DollarSign },
      { label: 'Liquidaciones', path: '/financiero/liquidaciones', icon: Receipt },
      { label: 'Facturación', path: '/financiero/facturacion', icon: FileText },
      { label: 'Notas Contables', path: '/financiero/notas-contables', icon: BookOpen },
      { label: 'Pagos', path: '/financiero/pagos', icon: DollarSign },
    ],
  },
  {
    label: 'Reportes',
    icon: BarChart3,
    roles: ['super_admin', 'admin', 'gerencia', 'auditor'],
    children: [
      { label: 'Informes', path: '/reportes/informes', icon: BarChart3 },
      { label: 'Indicadores', path: '/reportes/indicadores', icon: BarChart3 },
    ],
  },
  {
    label: 'Portal',
    icon: UserCircle,
    roles: ['super_admin', 'admin', 'cliente', 'conductor'],
    children: [
      { label: 'Portal Cliente', path: '/portal/cliente', icon: Building2 },
      { label: 'Portal Conductor', path: '/portal/conductor', icon: UserCircle },
    ],
  },
  {
    label: 'Integraciones',
    icon: Database,
    roles: ['super_admin', 'admin'],
    children: [
      { label: 'MinTransporte', path: '/integraciones/mintransporte', icon: FileText },
      { label: 'Seguros', path: '/integraciones/seguros', icon: Shield },
      { label: 'Gestión Documental', path: '/integraciones/gestion-documental', icon: Image },
    ],
  },
  {
    label: 'Configuración',
    icon: Settings,
    roles: ['super_admin', 'admin'],
    children: [
      { label: 'Usuarios', path: '/configuracion/usuarios', icon: Users },
      { label: 'Roles', path: '/configuracion/roles', icon: ShieldCheck },
      { label: 'Tablas', path: '/configuracion/tablas', icon: Database },
      { label: 'General', path: '/configuracion/general', icon: Settings },
    ],
  },
];

function SidebarItem({ item, collapsed, onClose }) {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();
  const hasChildren = item.children?.length > 0;
  const isActive = hasChildren
    ? item.children.some((child) => location.pathname.startsWith(child.path))
    : location.pathname === item.path;

  if (hasChildren) {
    return (
      <div className="px-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className={`sidebar-link w-full ${isActive ? 'sidebar-link-active' : ''}`}
          title={collapsed ? item.label : undefined}
        >
          <item.icon className="h-5 w-5 flex-shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
              />
            </>
          )}
        </button>
        {!collapsed && expanded && (
          <div className="ml-4 mt-1 space-y-1 border-l border-surface-200 pl-3 dark:border-surface-700">
            {item.children.map((child) => (
              <NavLink
                key={child.path}
                to={child.path}
                onClick={onClose}
                className={({ isActive: active }) =>
                  `sidebar-link text-xs ${active ? 'sidebar-link-active' : ''}`
                }
              >
                <child.icon className="h-4 w-4" />
                <span>{child.label}</span>
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="px-2">
      <NavLink
        to={item.path}
        onClick={onClose}
        className={({ isActive: active }) =>
          `sidebar-link ${active ? 'sidebar-link-active' : ''}`
        }
        title={collapsed ? item.label : undefined}
      >
        <item.icon className="h-5 w-5 flex-shrink-0" />
        {!collapsed && <span>{item.label}</span>}
      </NavLink>
    </div>
  );
}

export function Sidebar({ isOpen, mobileOpen, onToggle, onClose }) {
  const { user } = useAuth();

  const showItem = (item) => {
    return item.roles.includes('*') || item.roles.includes(user?.role);
  };

  return (
    <aside
      className={`flex h-full flex-col border-r border-surface-200 bg-white dark:border-surface-800 dark:bg-surface-900 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      } transition-transform duration-300 lg:relative`}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-surface-200 px-4 dark:border-surface-800">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600">
            <Truck className="h-5 w-5 text-white" />
          </div>
          {isOpen && (
            <div className="flex flex-col">
              <span className="text-sm font-bold text-surface-900 dark:text-surface-100">
                TMS Enterprise
              </span>
              <span className="text-2xs text-surface-500">Sistema de Gestión</span>
            </div>
          )}
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        <div className={`space-y-1 ${isOpen ? '' : 'px-2'}`}>
          {menuItems.filter(showItem).map((item) => (
            <SidebarItem
              key={item.label}
              item={item}
              collapsed={!isOpen}
              onClose={onClose}
            />
          ))}
        </div>
      </nav>

      {/* Collapse toggle */}
      <div className="hidden border-t border-surface-200 p-3 dark:border-surface-800 lg:block">
        <button
          onClick={onToggle}
          className="sidebar-link w-full justify-center"
          title={isOpen ? 'Colapsar menú' : 'Expandir menú'}
        >
          {isOpen ? (
            <ChevronLeft className="h-5 w-5" />
          ) : (
            <ChevronRight className="h-5 w-5" />
          )}
          {isOpen && <span>Colapsar</span>}
        </button>
      </div>
    </aside>
  );
}
