import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Truck } from 'lucide-react';

export function AuthLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="loading-spinner h-8 w-8" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen bg-surface-50 dark:bg-surface-950">
      {/* Left panel - Auth form */}
      <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 shadow-lg shadow-primary-600/20">
              <Truck className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-surface-900 dark:text-surface-100">
                TMS Enterprise
              </h1>
              <p className="text-xs text-surface-500">
                Sistema de Gestión de Transporte
              </p>
            </div>
          </div>

          <Outlet />
        </div>
      </div>

      {/* Right panel - Brand */}
      <div className="relative hidden flex-1 lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900">
          <div className="flex h-full flex-col items-center justify-center p-12 text-center">
            <div className="mx-auto max-w-md">
              <Truck className="mx-auto mb-6 h-16 w-16 text-white/80" />
              <h2 className="mb-4 text-3xl font-bold text-white">
                Transporte Inteligente
              </h2>
              <p className="text-lg text-primary-100">
                Gestión completa de operaciones logísticas, desde la cotización hasta el pago, con trazabilidad total e integración regulatoria.
              </p>
              <div className="mt-12 grid grid-cols-2 gap-6">
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-2xl font-bold text-white">99.9%</p>
                  <p className="text-xs text-primary-200">Uptime</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-2xl font-bold text-white">32</p>
                  <p className="text-xs text-primary-200">Módulos</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-2xl font-bold text-white">10+</p>
                  <p className="text-xs text-primary-200">Integraciones</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-2xl font-bold text-white">100%</p>
                  <p className="text-xs text-primary-200">MinTransporte</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
