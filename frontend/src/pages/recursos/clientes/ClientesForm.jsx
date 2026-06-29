import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Building2, MapPin, Phone, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ClientesForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(isEditing ? 'Cliente actualizado' : 'Cliente creado exitosamente');
    navigate('/recursos/clientes');
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/recursos/clientes')} className="btn-ghost btn-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="page-title">{isEditing ? 'Editar Cliente' : 'Nuevo Cliente'}</h1>
            <p className="page-subtitle">Registro de cliente o empresa</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary" onClick={() => navigate('/recursos/clientes')}>Cancelar</button>
          <button className="btn-primary" onClick={handleSubmit}>
            <Save className="h-4 w-4" /> {isEditing ? 'Actualizar' : 'Guardar Cliente'}
          </button>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
          <Building2 className="h-5 w-5 text-primary-500" /> Información de la Empresa
        </h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div><label className="label">Razón Social *</label><input className="input" placeholder="Nombre de la empresa" /></div>
          <div><label className="label">NIT *</label><input className="input" placeholder="900.123.456-7" /></div>
          <div><label className="label">Digito Verificación</label><input className="input" maxLength={1} /></div>
          <div><label className="label">Tipo de Régimen</label><select className="select"><option>Común</option><option>Simplificado</option></select></div>
          <div><label className="label">Ciudad *</label><select className="select"><option>Bogotá</option><option>Medellín</option><option>Cali</option><option>Barranquilla</option></select></div>
          <div><label className="label">Dirección</label><input className="input" /></div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <Phone className="h-5 w-5 text-success-500" /> Contacto Principal
          </h3>
          <div className="space-y-4">
            <div><label className="label">Nombre Completo *</label><input className="input" /></div>
            <div><label className="label">Cargo</label><input className="input" /></div>
            <div><label className="label">Teléfono</label><input className="input" type="tel" /></div>
            <div><label className="label">Celular</label><input className="input" type="tel" /></div>
            <div><label className="label">Email *</label><input className="input" type="email" /></div>
          </div>
        </div>
        <div className="card">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <Mail className="h-5 w-5 text-info-500" /> Información Comercial
          </h3>
          <div className="space-y-4">
            <div><label className="label">Forma de Pago</label><select className="select"><option>Crédito 30 días</option><option>Crédito 60 días</option><option>Contado</option></select></div>
            <div><label className="label">Cupo de Crédito</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500">$</span><input className="input pl-7" type="number" /></div></div>
            <div><label className="label">Plazo (días)</label><input className="input" type="number" defaultValue={30} /></div>
            <div><label className="label">Estado</label><select className="select"><option value="activo">Activo</option><option value="inactivo">Inactivo</option></select></div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4 text-lg font-semibold">Observaciones</h3>
        <textarea className="textarea" rows={3} placeholder="Notas internas del cliente..." />
      </div>
    </div>
  );
}
