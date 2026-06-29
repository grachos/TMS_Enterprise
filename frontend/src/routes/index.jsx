import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { AuthLayout } from '../components/layout/AuthLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { LoadingScreen } from '../components/ui/LoadingScreen';

// Lazy loaded pages for code splitting
const Login = lazy(() => import('../pages/auth/Login'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const Dashboard = lazy(() => import('../pages/dashboard/Dashboard'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Commercial
const TarifasList = lazy(() => import('../pages/comercial/tarifas/TarifasList'));
const TarifasForm = lazy(() => import('../pages/comercial/tarifas/TarifasForm'));
const TarifaEspecialList = lazy(() => import('../pages/comercial/tarifas-especiales/TarifaEspecialList'));
const CotizacionesList = lazy(() => import('../pages/comercial/cotizaciones/CotizacionesList'));
const CotizacionesForm = lazy(() => import('../pages/comercial/cotizaciones/CotizacionesForm'));
const PedidosList = lazy(() => import('../pages/comercial/pedidos/PedidosList'));
const PedidosForm = lazy(() => import('../pages/comercial/pedidos/PedidosForm'));

// Resources
const ClientesList = lazy(() => import('../pages/recursos/clientes/ClientesList'));
const ClientesForm = lazy(() => import('../pages/recursos/clientes/ClientesForm'));
const ConductoresList = lazy(() => import('../pages/recursos/conductores/ConductoresList'));
const ConductoresForm = lazy(() => import('../pages/recursos/conductores/ConductoresForm'));

const VehiculosList = lazy(() => import('../pages/recursos/vehiculos/VehiculosList'));
const VehiculosForm = lazy(() => import('../pages/recursos/vehiculos/VehiculosForm'));

// Operations
const RemesasList = lazy(() => import('../pages/operativo/remesas/RemesasList'));
const RemesasForm = lazy(() => import('../pages/operativo/remesas/RemesasForm'));
const ManifiestosList = lazy(() => import('../pages/operativo/manifiestos/ManifiestosList'));
const ManifiestosForm = lazy(() => import('../pages/operativo/manifiestos/ManifiestosForm'));
const OrdenesCargueList = lazy(() => import('../pages/operativo/ordenes-cargue/OrdenesCargueList'));
const ControlTrafico = lazy(() => import('../pages/operativo/control-trafico/ControlTrafico'));
const CumplidosList = lazy(() => import('../pages/operativo/cumplidos/CumplidosList'));

// Financial
const AnticiposList = lazy(() => import('../pages/financiero/anticipos/AnticiposList'));
const LiquidacionesList = lazy(() => import('../pages/financiero/liquidaciones/LiquidacionesList'));
const FacturacionList = lazy(() => import('../pages/financiero/facturacion/FacturacionList'));
const NotasContablesList = lazy(() => import('../pages/financiero/notas-contables/NotasContablesList'));
const PagosList = lazy(() => import('../pages/financiero/pagos/PagosList'));

// Reports
const InformesList = lazy(() => import('../pages/reportes/InformesList'));
const IndicadoresDashboard = lazy(() => import('../pages/reportes/IndicadoresDashboard'));

// Configuration
const UsuariosList = lazy(() => import('../pages/configuracion/usuarios/UsuariosList'));
const RolesList = lazy(() => import('../pages/configuracion/roles/RolesList'));
const TablasList = lazy(() => import('../pages/configuracion/tablas/TablasList'));
const ConfiguracionGeneral = lazy(() => import('../pages/configuracion/ConfiguracionGeneral'));

// Portals
const PortalClienteDashboard = lazy(() => import('../pages/portal/cliente/PortalClienteDashboard'));
const PortalConductorDashboard = lazy(() => import('../pages/portal/conductor/PortalConductorDashboard'));

// Integrations
const MinTransporteDashboard = lazy(() => import('../pages/integraciones/mintransporte/MinTransporteDashboard'));
const SegurosList = lazy(() => import('../pages/integraciones/seguros/SegurosList'));
const GestionDocumental = lazy(() => import('../pages/integraciones/gestion-documental/GestionDocumental'));

const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={<LoadingScreen />}>
    {children}
  </Suspense>
);

export function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<SuspenseWrapper><Login /></SuspenseWrapper>} />
        <Route path="/forgot-password" element={<SuspenseWrapper><ForgotPassword /></SuspenseWrapper>} />
      </Route>

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<SuspenseWrapper><Dashboard /></SuspenseWrapper>} />

          {/* Commercial */}
          <Route path="/comercial/tarifas" element={<SuspenseWrapper><TarifasList /></SuspenseWrapper>} />
          <Route path="/comercial/tarifas/nuevo" element={<SuspenseWrapper><TarifasForm /></SuspenseWrapper>} />
          <Route path="/comercial/tarifas/:id" element={<SuspenseWrapper><TarifasForm /></SuspenseWrapper>} />
          <Route path="/comercial/tarifas-especiales" element={<SuspenseWrapper><TarifaEspecialList /></SuspenseWrapper>} />
          <Route path="/comercial/cotizaciones" element={<SuspenseWrapper><CotizacionesList /></SuspenseWrapper>} />
          <Route path="/comercial/cotizaciones/nuevo" element={<SuspenseWrapper><CotizacionesForm /></SuspenseWrapper>} />
          <Route path="/comercial/cotizaciones/:id" element={<SuspenseWrapper><CotizacionesForm /></SuspenseWrapper>} />
          <Route path="/comercial/pedidos" element={<SuspenseWrapper><PedidosList /></SuspenseWrapper>} />
          <Route path="/comercial/pedidos/nuevo" element={<SuspenseWrapper><PedidosForm /></SuspenseWrapper>} />
          <Route path="/comercial/pedidos/:id" element={<SuspenseWrapper><PedidosForm /></SuspenseWrapper>} />

          {/* Resources */}
          <Route path="/recursos/clientes" element={<SuspenseWrapper><ClientesList /></SuspenseWrapper>} />
          <Route path="/recursos/clientes/nuevo" element={<SuspenseWrapper><ClientesForm /></SuspenseWrapper>} />
          <Route path="/recursos/clientes/:id" element={<SuspenseWrapper><ClientesForm /></SuspenseWrapper>} />

          <Route path="/recursos/conductores" element={<SuspenseWrapper><ConductoresList /></SuspenseWrapper>} />
          <Route path="/recursos/conductores/nuevo" element={<SuspenseWrapper><ConductoresForm /></SuspenseWrapper>} />
          <Route path="/recursos/conductores/:id/ver" element={<SuspenseWrapper><ConductoresForm /></SuspenseWrapper>} />
          <Route path="/recursos/conductores/:id/editar" element={<SuspenseWrapper><ConductoresForm /></SuspenseWrapper>} />
          <Route path="/recursos/conductores/:id" element={<SuspenseWrapper><ConductoresForm /></SuspenseWrapper>} />
          <Route path="/recursos/vehiculos" element={<SuspenseWrapper><VehiculosList /></SuspenseWrapper>} />
          <Route path="/recursos/vehiculos/nuevo" element={<SuspenseWrapper><VehiculosForm /></SuspenseWrapper>} />
          <Route path="/recursos/vehiculos/:id/ver" element={<SuspenseWrapper><VehiculosForm /></SuspenseWrapper>} />
          <Route path="/recursos/vehiculos/:id/editar" element={<SuspenseWrapper><VehiculosForm /></SuspenseWrapper>} />
          <Route path="/recursos/vehiculos/:id" element={<SuspenseWrapper><VehiculosForm /></SuspenseWrapper>} />

          {/* Operations */}
          <Route path="/operativo/remesas" element={<SuspenseWrapper><RemesasList /></SuspenseWrapper>} />
          <Route path="/operativo/remesas/nuevo" element={<SuspenseWrapper><RemesasForm /></SuspenseWrapper>} />
          <Route path="/operativo/remesas/:id" element={<SuspenseWrapper><RemesasForm /></SuspenseWrapper>} />
          <Route path="/operativo/manifiestos" element={<SuspenseWrapper><ManifiestosList /></SuspenseWrapper>} />
          <Route path="/operativo/manifiestos/nuevo" element={<SuspenseWrapper><ManifiestosForm /></SuspenseWrapper>} />
          <Route path="/operativo/manifiestos/:id" element={<SuspenseWrapper><ManifiestosForm /></SuspenseWrapper>} />
          <Route path="/operativo/ordenes-cargue" element={<SuspenseWrapper><OrdenesCargueList /></SuspenseWrapper>} />
          <Route path="/operativo/control-trafico" element={<SuspenseWrapper><ControlTrafico /></SuspenseWrapper>} />
          <Route path="/operativo/cumplidos" element={<SuspenseWrapper><CumplidosList /></SuspenseWrapper>} />

          {/* Financial */}
          <Route path="/financiero/anticipos" element={<SuspenseWrapper><AnticiposList /></SuspenseWrapper>} />
          <Route path="/financiero/liquidaciones" element={<SuspenseWrapper><LiquidacionesList /></SuspenseWrapper>} />
          <Route path="/financiero/facturacion" element={<SuspenseWrapper><FacturacionList /></SuspenseWrapper>} />
          <Route path="/financiero/notas-contables" element={<SuspenseWrapper><NotasContablesList /></SuspenseWrapper>} />
          <Route path="/financiero/pagos" element={<SuspenseWrapper><PagosList /></SuspenseWrapper>} />

          {/* Reports */}
          <Route path="/reportes/informes" element={<SuspenseWrapper><InformesList /></SuspenseWrapper>} />
          <Route path="/reportes/indicadores" element={<SuspenseWrapper><IndicadoresDashboard /></SuspenseWrapper>} />

          {/* Configuration */}
          <Route path="/configuracion/usuarios" element={<SuspenseWrapper><UsuariosList /></SuspenseWrapper>} />
          <Route path="/configuracion/roles" element={<SuspenseWrapper><RolesList /></SuspenseWrapper>} />
          <Route path="/configuracion/tablas" element={<SuspenseWrapper><TablasList /></SuspenseWrapper>} />
          <Route path="/configuracion/general" element={<SuspenseWrapper><ConfiguracionGeneral /></SuspenseWrapper>} />

          {/* Portals */}
          <Route path="/portal/cliente" element={<SuspenseWrapper><PortalClienteDashboard /></SuspenseWrapper>} />
          <Route path="/portal/conductor" element={<SuspenseWrapper><PortalConductorDashboard /></SuspenseWrapper>} />

          {/* Integrations */}
          <Route path="/integraciones/mintransporte" element={<SuspenseWrapper><MinTransporteDashboard /></SuspenseWrapper>} />
          <Route path="/integraciones/seguros" element={<SuspenseWrapper><SegurosList /></SuspenseWrapper>} />
          <Route path="/integraciones/gestion-documental" element={<SuspenseWrapper><GestionDocumental /></SuspenseWrapper>} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<SuspenseWrapper><NotFound /></SuspenseWrapper>} />
    </Routes>
  );
}
