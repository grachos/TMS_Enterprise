import { useState } from 'react';
import { Save, Building2, Globe, Bell, Shield, Palette, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import { Tabs } from '../../components/ui/Tabs';

export default function ConfiguracionGeneral() {
  const handleSave = () => {
    toast.success('Configuración guardada exitosamente');
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Configuración General</h1>
          <p className="page-subtitle">Ajustes del sistema y preferencias</p>
        </div>
        <button className="btn-primary" onClick={handleSave}>
          <Save className="h-4 w-4" /> Guardar Configuración
        </button>
      </div>

      <Tabs variant="pills" tabs={[
        {
          id: 'empresa',
          label: 'Empresa',
          icon: Building2,
          content: (
            <div className="card">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div><label className="label">Razón Social *</label><input className="input" defaultValue="Transportes TMS SAS" /></div>
                <div><label className="label">NIT</label><input className="input" defaultValue="900.123.456-7" /></div>
                <div><label className="label">Dirección</label><input className="input" defaultValue="Cra 30 # 45-67" /></div>
                <div><label className="label">Ciudad</label><select className="select"><option>Bogotá</option></select></div>
                <div><label className="label">Teléfono</label><input className="input" type="tel" defaultValue="+57 601 234 5678" /></div>
                <div><label className="label">Email</label><input className="input" type="email" defaultValue="info@tms.com" /></div>
                <div><label className="label">Logo</label><input className="input" type="file" /></div>
                <div><label className="label">Sitio Web</label><input className="input" defaultValue="https://www.tms.com" /></div>
              </div>
            </div>
          ),
        },
        {
          id: 'moneda',
          label: 'Regional',
          icon: Globe,
          content: (
            <div className="card">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div><label className="label">País</label><select className="select"><option>Colombia</option></select></div>
                <div><label className="label">Moneda por Defecto</label><select className="select"><option>COP - Peso Colombiano</option></select></div>
                <div><label className="label">Formato de Fecha</label><select className="select"><option>DD/MM/AAAA</option><option>MM/DD/AAAA</option></select></div>
                <div><label className="label">Huso Horario</label><select className="select"><option>UTC-5 (Colombia)</option></select></div>
                <div><label className="label">Idioma</label><select className="select"><option>Español</option><option>English</option></select></div>
                <div><label className="label">Formato de Número</label><select className="select"><option>1.234.567,00</option><option>1,234,567.00</option></select></div>
              </div>
            </div>
          ),
        },
        {
          id: 'notificaciones',
          label: 'Notificaciones',
          icon: Bell,
          content: (
            <div className="card space-y-4">
              <h3 className="text-lg font-semibold">Configuración de Notificaciones</h3>
              {[
                { label: 'Notificaciones por Correo', desc: 'Enviar notificaciones vía email' },
                { label: 'Alertas de Documentos', desc: 'Notificar vencimiento de SOAT, RTM, licencias' },
                { label: 'Cambios de Estado', desc: 'Notificar cuando un viaje cambia de estado' },
                { label: 'Límite de Crédito', desc: 'Alertar cuando un cliente se acerca al cupo' },
                { label: 'SMS a Conductores', desc: 'Enviar mensajes de texto a conductores' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-lg bg-surface-50 p-3 dark:bg-surface-800">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-surface-500">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input type="checkbox" defaultChecked className="peer sr-only" />
                    <div className="h-6 w-11 rounded-full bg-surface-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:bg-primary-600 peer-checked:after:translate-x-full" />
                  </label>
                </div>
              ))}
            </div>
          ),
        },
        {
          id: 'seguridad',
          label: 'Seguridad',
          icon: Shield,
          content: (
            <div className="card">
              <h3 className="mb-4 text-lg font-semibold">Políticas de Seguridad</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div><label className="label">Longitud Mínima Contraseña</label><input className="input" type="number" defaultValue={8} /></div>
                <div><label className="label">Días para Expiración</label><input className="input" type="number" defaultValue={90} /></div>
                <div><label className="label">Intentos Fallidos</label><input className="input" type="number" defaultValue={5} /></div>
                <div><label className="label">Tiempo de Bloqueo (min)</label><input className="input" type="number" defaultValue={30} /></div>
                <div className="md:col-span-2 flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <label className="text-sm">Requerir doble factor de autenticación (2FA)</label>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: 'correo',
          label: 'Correo',
          icon: Mail,
          content: (
            <div className="card">
              <h3 className="mb-4 text-lg font-semibold">Configuración SMTP</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div><label className="label">Servidor SMTP</label><input className="input" defaultValue="smtp.tms.com" /></div>
                <div><label className="label">Puerto</label><input className="input" type="number" defaultValue={587} /></div>
                <div><label className="label">Usuario</label><input className="input" defaultValue="notificaciones@tms.com" /></div>
                <div><label className="label">Contraseña</label><input className="input" type="password" /></div>
                <div><label className="label">Correo Remitente</label><input className="input" defaultValue="no-reply@tms.com" /></div>
                <div><label className="label">Nombre Remitente</label><input className="input" defaultValue="TMS Transportes" /></div>
              </div>
            </div>
          ),
        },
      ]} />
    </div>
  );
}
