import { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Save, Search, ChevronLeft, ChevronRight, Check, X, Loader2, User, Package, Truck, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { create, update, fetchById, clearSelectedItem } from '../../../store/slices/pedidoSlice';

const API = {
  clientes: [
    { id: 'CLI001', nombre: 'DISTRIBUIDORA ABC SAS', nit: '900123456-7', direccion: 'Cra 42 # 12-34', telefono: '6041234567', ciudad: 'MEDELLIN (Anti)' },
    { id: 'CLI002', nombre: 'COMERCIAL XYZ LTDA', nit: '800789012-3', direccion: 'Cl 10 # 20-30', telefono: '6023456789', ciudad: 'CALI (Valle)' },
    { id: 'CLI003', nombre: 'INVERSIONES MONSA SAS', nit: '811045678-9', direccion: 'Av 6 # 15-45', telefono: '6059876543', ciudad: 'SANTA MARTA (Magd)' },
    { id: 'CLI004', nombre: 'INDUSTRIAS 123 SA', nit: '890123456-7', direccion: 'Autopista Norte # 45-67', telefono: '6012345678', ciudad: 'BOGOTA (Cun)' },
    { id: 'CLI005', nombre: 'LOGISTICA DEL CARIBE SAS', nit: '802345678-1', direccion: 'Zona Franca Bodega 5', telefono: '6051234567', ciudad: 'BARRANQUILLA (Atl)' },
  ],
  tarifas: [
    { id: 'TAR001', cliente_id: 'CLI001', origen: 'MEDELLIN', destino: 'BOGOTA', sede: 'D1 S.A.S', equipo: 'CAMION - FURGON', servicio: 'Viaje', flete: '$380,000', cotizacion: 'COT-2026-001' },
    { id: 'TAR002', cliente_id: 'CLI001', origen: 'MEDELLIN', destino: 'CALI', sede: 'D1 S.A.S', equipo: 'CAMION - FURGON', servicio: 'Viaje', flete: '$440,000', cotizacion: 'COT-2026-003' },
    { id: 'TAR003', cliente_id: 'CLI002', origen: 'CALI', destino: 'BOGOTA', sede: 'XYZ CENTRO', equipo: 'TRACTOCAMION - CAMA BAJA', servicio: 'Viaje', flete: '$520,000', cotizacion: 'COT-2026-002' },
    { id: 'TAR004', cliente_id: 'CLI002', origen: 'CALI', destino: 'MEDELLIN', sede: 'XYZ NORTE', equipo: 'CAMION - FURGON', servicio: 'Viaje', flete: '$410,000', cotizacion: 'COT-2026-005' },
    { id: 'TAR005', cliente_id: 'CLI003', origen: 'SANTA MARTA', destino: 'BARRANQUILLA', sede: 'MONSA PRIN', equipo: 'CAMIONETA - ESTACAS', servicio: 'Viaje', flete: '$180,000', cotizacion: 'COT-2026-004' },
    { id: 'TAR006', cliente_id: 'CLI003', origen: 'SANTA MARTA', destino: 'VALLEDUPAR', sede: 'MONSA PRIN', equipo: 'CAMION - FURGON', servicio: 'Viaje', flete: '$320,000', cotizacion: 'COT-2026-006' },
    { id: 'TAR007', cliente_id: 'CLI003', origen: 'GIRARDOTA', destino: 'VEGACHI', sede: 'MONSA PRIN', equipo: 'CAMIONETA - ESTACAS', servicio: 'Viaje', flete: '$250,000', cotizacion: 'COT-2026-007' },
    { id: 'TAR008', cliente_id: 'CLI004', origen: 'BOGOTA', destino: 'MEDELLIN', sede: 'IND 123', equipo: 'TRACTOCAMION - CAMA BAJA', servicio: 'Viaje', flete: '$480,000', cotizacion: 'COT-2026-008' },
  ],
  remitentes: [
    { id: 'REM001', nombre: 'JUAN PEREZ', telefono: '3101234567', direccion: 'Cra 50 # 20-10', tipo_doc: 'CC', num_doc: '12345678' },
    { id: 'REM002', nombre: 'MARIA GOMEZ', telefono: '3207654321', direccion: 'Cl 80 # 30-20', tipo_doc: 'CC', num_doc: '87654321' },
    { id: 'REM003', nombre: 'CARLOS LOPEZ', telefono: '3009876543', direccion: 'Av Siempre Viva # 1-23', tipo_doc: 'NIT', num_doc: '900111222-3' },
    { id: 'REM004', nombre: 'ALMACENES EXITO S.A.S', telefono: '6012340000', direccion: 'Autopista Sur # 60-80', tipo_doc: 'NIT', num_doc: '890901111-1' },
  ],
  destinatarios: [
    { id: 'DES001', nombre: 'ALMACENES EXITO S.A.S', telefono: '6012340000', direccion: 'Autopista Sur # 60-80', tipo_doc: 'NIT', num_doc: '890901111-1' },
    { id: 'DES002', nombre: 'HOME CENTER', telefono: '6019876500', direccion: 'Av Boyaca # 70-50', tipo_doc: 'NIT', num_doc: '890123456-8' },
    { id: 'DES003', nombre: 'ANA MARTINEZ', telefono: '3115554433', direccion: 'Cl 30 # 40-50', tipo_doc: 'CC', num_doc: '11223344' },
    { id: 'DES004', nombre: 'FERRETERIA EL CLAVO', telefono: '6045556677', direccion: 'Cra 70 # 30-10', tipo_doc: 'NIT', num_doc: '900333444-5' },
  ],
  agencias: [
    { id: 'AG001', nombre: 'INVERSIONES MONSA S.A.S. (SANTA MARTA (Magd))' },
    { id: 'AG002', nombre: 'TRANSPORTES RAPIDOS S.A.S. (MEDELLIN (Anti))' },
    { id: 'AG003', nombre: 'LOGISTICA COLOMBIA S.A.S. (BOGOTA (Cun))' },
  ],
  tipos_empaque: ['ESTUCHES', 'BOLSAS', 'CAJAS', 'CANECAS', 'CONTENEDOR', 'PALLET', 'TAMBORES', 'BULTOS'],
  modalidad_despacho: ['NORMAL', 'EXPRESS', 'PROGRAMADO', 'URGENTE'],
  mercancias: ['ALIMENTOS PERECEDEROS', 'ALIMENTOS NO PERECEDEROS', 'MATERIALES DE CONSTRUCCION', 'ELECTRODOMESTICOS', 'CALZADO', 'TEXTILES', 'MAQUINARIA', 'MUEBLES', 'PRODUCTOS QUIMICOS', 'FERRETERIA'],
};

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function PedidosForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const { selectedItem, loading, error } = useSelector((state) => state.pedidos);
  const [step, setStep] = useState(1);
  const [localLoading, setLocalLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Step 1: Client Selection
  const [clientes, setClientes] = useState(API.clientes);
  const [selectedClient, setSelectedClient] = useState(null);
  const [clientSearch, setClientSearch] = useState('');

  // Step 2: Rate Selection
  const [tarifas, setTarifas] = useState([]);
  const [selectedRates, setSelectedRates] = useState({});
  const [quantityInputs, setQuantityInputs] = useState({});
  const [originFilter, setOriginFilter] = useState('ALL');
  const [destFilter, setDestFilter] = useState('ALL');

  // Step 3: Full Form
  const [shipperSearch, setShipperSearch] = useState('');
  const [consigneeSearch, setConsigneeSearch] = useState('');
  const [showShipperDropdown, setShowShipperDropdown] = useState(false);
  const [showConsigneeDropdown, setShowConsigneeDropdown] = useState(false);

  const [form, setForm] = useState({
    service_order_no: '',
    shipper: null,
    consignee: null,
    billing_account: '',
    packaging_type: '',
    packaging_unit: '',
    approx_weight_tons: '',
    average_volume: '',
    commodity_type: '',
    declared_value: '',
    special_packaging: '',
    dispatch_mode: '',
    special_conditions: '',
    security_seals: '',
    min_load_date: new Date().toISOString().split('T')[0],
    max_load_date: new Date().toISOString().split('T')[0],
    order_timestamp: new Date().toLocaleString('es-CO', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    escort_required: false,
    specific_policy_required: false,
    assigned_agency: '',
    custom_field_1: '',
    remarks: '',
    insurance_policy_no: '',
    insurance_policy_expiry: '',
  });

  const filteredClientes = useMemo(() => {
    if (!clientSearch) return clientes;
    const q = clientSearch.toLowerCase();
    return clientes.filter(c => c.nombre.toLowerCase().includes(q) || c.nit.includes(q) || c.ciudad.toLowerCase().includes(q));
  }, [clientes, clientSearch]);

  useEffect(() => {
    if (id) {
      dispatch(fetchById(id));
    }
    return () => { dispatch(clearSelectedItem()); };
  }, [id, dispatch]);

  useEffect(() => {
    if (selectedItem && id) {
      setSelectedClient(API.clientes.find(c => c.id === selectedItem.cliente_id) || null);
      setForm(prev => ({ ...prev, ...selectedItem }));
    }
  }, [selectedItem, id]);

  useEffect(() => {
    if (selectedClient) {
      const clientTarifas = API.tarifas.filter(t => t.cliente_id === selectedClient.id);
      setTarifas(clientTarifas);
      setOriginFilter('ALL');
      setDestFilter('ALL');
      setSelectedRates({});
      setQuantityInputs({});
    }
  }, [selectedClient]);

  const filteredTarifas = useMemo(() => {
    let list = tarifas;
    if (originFilter !== 'ALL') list = list.filter(t => t.origen === originFilter);
    if (destFilter !== 'ALL') list = list.filter(t => t.destino === destFilter);
    return list;
  }, [tarifas, originFilter, destFilter]);

  const originOptions = useMemo(() => [...new Set(tarifas.map(t => t.origen))], [tarifas]);
  const destOptions = useMemo(() => [...new Set(tarifas.map(t => t.destino))], [tarifas]);

  const allOrigins = ['ALL', ...originOptions];
  const allDests = ['ALL', ...destOptions];

  // Step 2 handlers
  const handleCheckToggle = (tarifaId) => {
    setSelectedRates(prev => {
      const next = { ...prev };
      if (next[tarifaId]) {
        delete next[tarifaId];
        setQuantityInputs(qi => { const n = { ...qi }; delete n[tarifaId]; return n; });
      } else {
        next[tarifaId] = true;
      }
      return next;
    });
  };

  const handleQuantityChange = (tarifaId, val) => {
    setQuantityInputs(prev => ({ ...prev, [tarifaId]: val }));
  };

  const selectedCount = Object.keys(selectedRates).length;
  const totalQuantity = Object.values(quantityInputs).reduce((sum, v) => sum + (parseInt(v) || 0), 0);

  const shipperOptions = useMemo(() => {
    if (!shipperSearch) return API.remitentes;
    const q = shipperSearch.toLowerCase();
    return API.remitentes.filter(r => r.nombre.toLowerCase().includes(q) || r.num_doc.includes(q));
  }, [shipperSearch]);

  const consigneeOptions = useMemo(() => {
    if (!consigneeSearch) return API.destinatarios;
    const q = consigneeSearch.toLowerCase();
    return API.destinatarios.filter(d => d.nombre.toLowerCase().includes(q) || d.num_doc.includes(q));
  }, [consigneeSearch]);

  const updateForm = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const selectClient = (client) => {
    setSelectedClient(client);
    setStep(2);
  };

  const goToStep3 = () => {
    if (selectedCount === 0) {
      toast.error('Seleccione al menos una tarifa');
      return;
    }
    for (const tid of Object.keys(selectedRates)) {
      const q = quantityInputs[tid];
      if (!q || parseInt(q) <= 0) {
        toast.error('Ingrese cantidad válida para todas las tarifas seleccionadas');
        return;
      }
    }
    setStep(3);
  };

  const handleSubmit = async () => {
    if (!form.dispatch_mode) {
      toast.error('Seleccione la modalidad de despacho');
      return;
    }
    if (!form.shipper) {
      toast.error('Seleccione un remitente');
      return;
    }
    if (!form.consignee) {
      toast.error('Seleccione un destinatario');
      return;
    }
    if (!selectedClient) {
      toast.error('Seleccione un cliente');
      return;
    }
    setSubmitting(true);
    try {
      const selectedTarifaObjs = tarifas.filter(t => selectedRates[t.id]);
      const payload = {
        cliente_id: selectedClient.id,
        origen_id: selectedTarifaObjs[0]?.origen || '00000000-0000-0000-0000-000000000000',
        destino_id: selectedTarifaObjs[0]?.destino || '00000000-0000-0000-0000-000000000000',
        notas: [
          `Remitente: ${form.shipper?.nombre || ''}`,
          `Destinatario: ${form.consignee?.nombre || ''}`,
          `Empaque: ${form.packaging_type} ${form.packaging_unit}`,
          `Peso: ${form.approx_weight_tons}T Vol: ${form.average_volume}m3`,
          `Mercancia: ${form.commodity_type}`,
          `Valor Declarado: $${form.declared_value}`,
          `Modalidad: ${form.dispatch_mode}`,
          `Condiciones: ${form.special_conditions}`,
          `Sellos: ${form.security_seals}`,
          `Cargue: ${form.min_load_date} - ${form.max_load_date}`,
          `Acompanamiento: ${form.escort_required ? 'Si' : 'No'}`,
          `Poliza: ${form.specific_policy_required ? 'Si' : 'No'}`,
          `Agencia: ${form.assigned_agency}`,
          `Observaciones: ${form.remarks}`,
          `Poliza #: ${form.insurance_policy_no} Ven: ${form.insurance_policy_expiry}`,
        ].filter(Boolean).join('\n'),
        tarifas: selectedTarifaObjs.map(t => ({
          tarifa_id: t.id,
          valor_flete: parseFloat(t.flete.replace(/[$,]/g, '')) || 0,
        })),
      };
      if (id) {
        await dispatch(update({ id, data: payload })).unwrap();
      } else {
        await dispatch(create(payload)).unwrap();
      }
      toast.success(id ? 'Pedido actualizado exitosamente' : 'Pedido creado exitosamente');
      navigate('/comercial/pedidos');
    } catch (e) {
      const msg = e?.details?.[0]?.message || e?.message || 'Error al guardar pedido';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-0 mb-8">
      {[
        { num: 1, label: 'Cliente', icon: User },
        { num: 2, label: 'Tarifas', icon: Package },
        { num: 3, label: 'Manifiesto', icon: Truck },
      ].map((s, i) => (
        <div key={s.num} className="flex items-center">
          <div className={classNames(
            'flex items-center gap-2 px-4 py-2 rounded-lg transition-colors',
            step === s.num ? 'bg-primary-50 text-primary-700 font-semibold' :
            step > s.num ? 'text-success-600' : 'text-surface-400'
          )}>
            <s.icon className="h-5 w-5" />
            <span className="text-sm font-medium hidden sm:inline">{s.label}</span>
            <span className={classNames(
              'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
              step === s.num ? 'bg-primary-600 text-white' :
              step > s.num ? 'bg-success-500 text-white' : 'bg-surface-200 text-surface-500'
            )}>{step > s.num ? <Check className="h-3 w-3" /> : s.num}</span>
          </div>
          {i < 2 && <div className={classNames('w-12 h-0.5 mx-1', step > s.num ? 'bg-success-400' : 'bg-surface-200')} />}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="page-header">
        <div>
          <h2 className="page-title">Seleccionar Cliente</h2>
          <p className="page-subtitle">Seleccione el cliente para crear el pedido</p>
        </div>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
        <input type="text" placeholder="Buscar por NIT, nombre o ciudad..." value={clientSearch}
          onChange={(e) => setClientSearch(e.target.value)} className="input pl-10" />
      </div>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th className="w-28">Nit o CC</th>
              <th>Cliente</th>
              <th>Dirección</th>
              <th>Teléfono</th>
              <th>Ciudad</th>
            </tr>
          </thead>
          <tbody>
            {filteredClientes.map((c) => (
              <tr key={c.id} onClick={() => selectClient(c)} className="cursor-pointer hover:bg-primary-50/50">
                <td><span className="link">{c.nit}</span></td>
                <td className="font-medium">{c.nombre}</td>
                <td className="text-surface-600 text-sm">{c.direccion}</td>
                <td className="text-surface-600">{c.telefono}</td>
                <td className="text-surface-600">{c.ciudad}</td>
              </tr>
            ))}
            {filteredClientes.length === 0 && (
              <tr><td colSpan={5}><div className="empty-state py-8"><User className="mx-auto mb-2 h-8 w-8 text-surface-300" /><p className="text-surface-500 text-sm">No se encontraron clientes</p></div></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <div className="card bg-surface-50 border border-surface-200">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
          <div><span className="text-surface-500 text-xs">Codigo</span><p className="font-medium">{selectedClient?.id}</p></div>
          <div><span className="text-surface-500 text-xs">Cliente</span><p className="font-medium">{selectedClient?.nombre}</p></div>
          <div><span className="text-surface-500 text-xs">Direccion</span><p>{selectedClient?.direccion}</p></div>
          <div><span className="text-surface-500 text-xs">Telefono</span><p>{selectedClient?.telefono}</p></div>
          <div><span className="text-surface-500 text-xs">Ciudad</span><p>{selectedClient?.ciudad}</p></div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium text-surface-600">Filtros:</span>
        <select value={originFilter} onChange={(e) => setOriginFilter(e.target.value)} className="select w-auto text-sm">
          {allOrigins.map(o => <option key={o} value={o}>{o === 'ALL' ? 'Todos Origen' : o}</option>)}
        </select>
        <select value={destFilter} onChange={(e) => setDestFilter(e.target.value)} className="select w-auto text-sm">
          {allDests.map(d => <option key={d} value={d}>{d === 'ALL' ? 'Todos Destino' : d}</option>)}
        </select>
        <span className="text-xs text-surface-400 ml-auto">{selectedCount} seleccionadas | Total: {totalQuantity} und</span>
      </div>

      <div className="table-container max-h-[400px] overflow-y-auto">
        <table className="table">
          <thead className="sticky top-0 bg-white z-10">
            <tr>
              <th className="w-10"></th>
              <th className="w-20">Cantidad</th>
              <th>Unidad Servicio</th>
              <th>Clase - Carroceria</th>
              <th>Origen</th>
              <th>Destino</th>
              <th>Sede</th>
              <th>No. Cotización</th>
              <th>Flete Conductor</th>
            </tr>
          </thead>
          <tbody>
            {filteredTarifas.map((t) => {
              const isSelected = !!selectedRates[t.id];
              return (
                <tr key={t.id} className={classNames(isSelected ? 'bg-primary-50/40' : '')}>
                  <td>
                    <input type="checkbox" checked={isSelected} onChange={() => handleCheckToggle(t.id)}
                      className="checkbox" />
                  </td>
                  <td>
                    <input type="number" min="1" value={quantityInputs[t.id] || ''} disabled={!isSelected}
                      onChange={(e) => handleQuantityChange(t.id, e.target.value)}
                      className={classNames('input w-20 text-sm', !isSelected ? 'opacity-40' : '')} />
                  </td>
                  <td className="text-sm">{t.servicio}</td>
                  <td className="text-sm font-medium">{t.equipo}</td>
                  <td className="text-sm">{t.origen}</td>
                  <td className="text-sm">{t.destino}</td>
                  <td className="text-sm">{t.sede}</td>
                  <td><span className="link text-sm">{t.cotizacion}</span></td>
                  <td className="text-sm font-medium text-right">{t.flete}</td>
                </tr>
              );
            })}
            {filteredTarifas.length === 0 && (
              <tr><td colSpan={9}><div className="empty-state py-8"><Package className="mx-auto mb-2 h-8 w-8 text-surface-300" /><p className="text-surface-500 text-sm">No hay tarifas aprobadas para este cliente</p></div></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSelect = (label, value, options, onChange, placeholder, required) => (
    <div>
      <label className="label">{label}{required && ' *'}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="select">
        <option value="">{placeholder || `Seleccione ${label.toLowerCase()}`}</option>
        {options.map(o => <option key={typeof o === 'string' ? o : o.id} value={typeof o === 'string' ? o : o.id}>{typeof o === 'string' ? o : o.nombre}</option>)}
      </select>
    </div>
  );

  const renderSearchableCombobox = (label, value, options, search, setSearch, onSelect, showDropdown, setShowDropdown, placeholder) => (
    <div className="relative">
      <label className="label">{label} *</label>
      <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setShowDropdown(true); }}
        onFocus={() => setShowDropdown(true)} placeholder={placeholder || `Buscar ${label.toLowerCase()}...`} className="input" />
      {showDropdown && (
        <div className="absolute z-20 mt-1 w-full bg-white border border-surface-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {options.map(o => (
            <button key={o.id} type="button" onClick={() => { onSelect(o); setSearch(o.nombre); setShowDropdown(false); }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-primary-50 border-b border-surface-100 last:border-0">
              <span className="font-medium">{o.nombre}</span>
              <span className="text-surface-400 text-xs ml-2">{o.num_doc}</span>
            </button>
          ))}
          {options.length === 0 && <p className="px-3 py-2 text-sm text-surface-400">Sin resultados</p>}
        </div>
      )}
    </div>
  );

  const renderStep3 = () => {
    const selectedTarifaObjs = tarifas.filter(t => selectedRates[t.id]);
    const firstRate = selectedTarifaObjs[0] || {};
    const tariffDescription = selectedTarifaObjs.map(t => `${t.origen}-${t.destino} (${t.servicio})`).join(', ');

    return (
      <div className="space-y-5">
        {/* Block A: Header Summary */}
        <div className="card bg-surface-50 border border-surface-200 p-3">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 text-xs">
            <div><span className="text-surface-500">Nit o C.C.</span><p className="font-medium">{selectedClient?.nit}</p></div>
            <div><span className="text-surface-500">Cantidad</span><p className="font-medium">{totalQuantity}</p></div>
            <div><span className="text-surface-500">No. Cotización</span><p className="font-medium">{firstRate.cotizacion || '-'}</p></div>
            <div><span className="text-surface-500">Cliente</span><p className="font-medium truncate">{selectedClient?.nombre}</p></div>
            <div><span className="text-surface-500">Unidad Servicio</span><p>{firstRate.servicio || '-'}</p></div>
            <div><span className="text-surface-500">Origen</span><p>{firstRate.origen || '-'}</p></div>
            <div><span className="text-surface-500">Sede</span><p>{firstRate.sede || '-'}</p></div>
            <div className="col-span-2"><span className="text-surface-500">Descripción Tarifa</span><p className="truncate">{tariffDescription || '-'}</p></div>
            <div><span className="text-surface-500">Destino</span><p>{firstRate.destino || '-'}</p></div>
            <div><span className="text-surface-500">No. Poliza</span><p>{form.insurance_policy_no || '-'}</p></div>
            <div><span className="text-surface-500">Ven. Poliza</span><p>{form.insurance_policy_expiry || '-'}</p></div>
          </div>
        </div>

        {/* Block B: Datos de Personas */}
        <div className="card">
          <h3 className="text-base font-semibold mb-4 flex items-center gap-2"><User className="h-4 w-4 text-primary-600" /> Datos de Personas</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-4">
            <div>
              <label className="label">Orden de Servicio No.</label>
              <input type="text" value={form.service_order_no} onChange={(e) => updateForm('service_order_no', e.target.value)} className="input" placeholder="Ej: OS-2026-001" />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 p-3 border border-surface-200 rounded-lg">
              <h4 className="text-sm font-medium text-surface-600">Remitente</h4>
              <div className="grid grid-cols-2 gap-3">
                {renderSearchableCombobox('Remitente', form.shipper, shipperOptions, shipperSearch, setShipperSearch,
                  (s) => updateForm('shipper', s), showShipperDropdown, setShowShipperDropdown)}
              </div>
              {form.shipper && (
                <div className="grid grid-cols-2 gap-3 text-sm bg-surface-50 p-3 rounded-md">
                  <div><span className="text-surface-500 text-xs">Teléfono</span><p className="font-medium">{form.shipper.telefono}</p></div>
                  <div><span className="text-surface-500 text-xs">Tipo Doc.</span><p className="font-medium">{form.shipper.tipo_doc}: {form.shipper.num_doc}</p></div>
                  <div className="col-span-2"><span className="text-surface-500 text-xs">Dirección</span><p className="font-medium">{form.shipper.direccion}</p></div>
                </div>
              )}
            </div>
            <div className="space-y-3 p-3 border border-surface-200 rounded-lg">
              <h4 className="text-sm font-medium text-surface-600">Destinatario</h4>
              {renderSearchableCombobox('Destinatario', form.consignee, consigneeOptions, consigneeSearch, setConsigneeSearch,
                (d) => updateForm('consignee', d), showConsigneeDropdown, setShowConsigneeDropdown)}
              {form.consignee && (
                <div className="grid grid-cols-2 gap-3 text-sm bg-surface-50 p-3 rounded-md">
                  <div><span className="text-surface-500 text-xs">Teléfono</span><p className="font-medium">{form.consignee.telefono}</p></div>
                  <div><span className="text-surface-500 text-xs">Tipo Doc.</span><p className="font-medium">{form.consignee.tipo_doc}: {form.consignee.num_doc}</p></div>
                  <div className="col-span-2"><span className="text-surface-500 text-xs">Dirección</span><p className="font-medium">{form.consignee.direccion}</p></div>
                </div>
              )}
            </div>
          </div>
          <div className="mt-3 max-w-xs">
            {renderSelect('Facturar a', form.billing_account, [
              { id: 'CLI001', nombre: 'DISTRIBUIDORA ABC SAS' },
              { id: 'CLI002', nombre: 'COMERCIAL XYZ LTDA' },
              { id: 'CLI003', nombre: 'INVERSIONES MONSA SAS' },
            ], (v) => updateForm('billing_account', v), 'Seleccione cuenta', true)}
          </div>
        </div>

        {/* Block C: Datos de la Mercancía */}
        <div className="card">
          <h3 className="text-base font-semibold mb-4 flex items-center gap-2"><Package className="h-4 w-4 text-primary-600" /> Datos de la Mercancía</h3>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {renderSelect('Tipo de Empaque', form.packaging_type, API.tipos_empaque, (v) => updateForm('packaging_type', v))}
            <div><label className="label">Unidad de empaque</label><input type="text" value={form.packaging_unit} onChange={(e) => updateForm('packaging_unit', e.target.value)} className="input" placeholder="Ej: 50kg" /></div>
            <div><label className="label">Peso Aproximado (Tn)</label><input type="number" step="0.01" value={form.approx_weight_tons} onChange={(e) => updateForm('approx_weight_tons', e.target.value)} className="input" /></div>
            <div><label className="label">Volumen Promedio</label><input type="number" step="0.01" value={form.average_volume} onChange={(e) => updateForm('average_volume', e.target.value)} className="input" /></div>
            {renderSelect('Mercancía', form.commodity_type, API.mercancias, (v) => updateForm('commodity_type', v))}
            <div><label className="label">Valor Declarado</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500">$</span><input type="number" value={form.declared_value} onChange={(e) => updateForm('declared_value', e.target.value)} className="input pl-7" /></div></div>
            <div><label className="label">Embalaje Especial</label><textarea value={form.special_packaging} onChange={(e) => updateForm('special_packaging', e.target.value)} className="textarea" rows={2} /></div>
            {renderSelect('Modalidad Despacho *', form.dispatch_mode, API.modalidad_despacho, (v) => updateForm('dispatch_mode', v), 'Seleccione modalidad', true)}
          </div>
        </div>

        {/* Block D: Datos del Cargue */}
        <div className="card">
          <h3 className="text-base font-semibold mb-4 flex items-center gap-2"><Truck className="h-4 w-4 text-primary-600" /> Datos del Cargue</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div><label className="label">Condiciones especiales</label><textarea value={form.special_conditions} onChange={(e) => updateForm('special_conditions', e.target.value)} className="textarea" rows={2} /></div>
            <div><label className="label">Sellos de seguridad y/o precintos</label><textarea value={form.security_seals} onChange={(e) => updateForm('security_seals', e.target.value)} className="textarea" rows={2} /></div>
          </div>
          <div className="grid gap-4 md:grid-cols-3 mt-4">
            <div><label className="label">Fecha Mínima de Cargue</label><input type="date" value={form.min_load_date} onChange={(e) => updateForm('min_load_date', e.target.value)} className="input" /></div>
            <div><label className="label">Fecha Máxima de Cargue</label><input type="date" value={form.max_load_date} onChange={(e) => updateForm('max_load_date', e.target.value)} className="input" /></div>
            <div><label className="label">Fecha y Hora del Pedido</label><input type="text" value={form.order_timestamp} className="input" disabled /></div>
          </div>
        </div>

        {/* Block E: Datos Adicionales */}
        <div className="card">
          <h3 className="text-base font-semibold mb-4 flex items-center gap-2"><FileText className="h-4 w-4 text-primary-600" /> Datos Adicionales</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-2"><input type="checkbox" checked={form.escort_required} onChange={(e) => updateForm('escort_required', e.target.checked)} className="checkbox" /><label className="text-sm">Requiere Acompañamiento</label></div>
            <div className="flex items-center gap-2"><input type="checkbox" checked={form.specific_policy_required} onChange={(e) => updateForm('specific_policy_required', e.target.checked)} className="checkbox" /><label className="text-sm">Requiere Poliza Específica</label></div>
            {renderSelect('Agencia Encargada', form.assigned_agency, API.agencias, (v) => updateForm('assigned_agency', v))}
            <div><label className="label">Campo1 (Opcional)</label><input type="text" value={form.custom_field_1} onChange={(e) => updateForm('custom_field_1', e.target.value)} className="input" /></div>
          </div>
          <div className="mt-4">
            <label className="label">Observaciones</label>
            <textarea value={form.remarks} onChange={(e) => updateForm('remarks', e.target.value)} className="textarea" rows={3} placeholder="Instrucciones adicionales para el despachador..." />
          </div>
          <div className="grid gap-4 md:grid-cols-2 mt-4">
            <div><label className="label">No. Poliza</label><input type="text" value={form.insurance_policy_no} onChange={(e) => updateForm('insurance_policy_no', e.target.value)} className="input" /></div>
            <div><label className="label">Ven. Poliza</label><input type="date" value={form.insurance_policy_expiry} onChange={(e) => updateForm('insurance_policy_expiry', e.target.value)} className="input" /></div>
          </div>
        </div>
      </div>
    );
  };

  const canGoNext = step === 1 ? !!selectedClient : step === 2 ? selectedCount > 0 : true;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/comercial/pedidos')} className="btn-ghost btn-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="page-title">{id ? 'Editar Pedido' : 'Nuevo Pedido'}</h1>
            <p className="page-subtitle">Asistente de creación de pedidos - Paso {step} de 3</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {step === 3 && (
            <>
              <button onClick={() => setStep(2)} className="btn-secondary btn-sm"><ChevronLeft className="h-4 w-4" /> Atrás</button>
              <button onClick={handleSubmit} disabled={submitting} className="btn-primary btn-sm">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                {submitting ? 'Guardando...' : 'Aceptar'}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Step Indicator */}
      {renderStepIndicator()}

      {/* Step Content */}
      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-surface-200">
        <div>
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="btn-secondary btn-sm">
              <ChevronLeft className="h-4 w-4" /> {step === 2 ? 'Cambiar Cliente' : 'Atrás'}
            </button>
          )}
        </div>
        <div>
          {step < 3 && (
            <button onClick={step === 1 ? () => toast.error('Seleccione un cliente') : goToStep3}
              disabled={!canGoNext} className={classNames('btn-primary btn-sm', !canGoNext && 'opacity-50 cursor-not-allowed')}>
              Siguiente <ChevronRight className="h-4 w-4" />
            </button>
          )}
          {step === 2 && <p className="text-xs text-surface-400 mt-1 text-right">{selectedCount} tarifa(s) seleccionada(s)</p>}
        </div>
      </div>
    </div>
  );
}
