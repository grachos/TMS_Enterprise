const { sequelize } = require('../../../config/database');
const { DataTypes } = require('sequelize');

// ─── CORE / SEGURIDAD ───
const Agencia = require('./Agencia')(sequelize, DataTypes);
const Modulo = require('./Modulo')(sequelize, DataTypes);
const Accion = require('./Accion')(sequelize, DataTypes);
const Permiso = require('./Permiso')(sequelize, DataTypes);
const Rol = require('./Rol')(sequelize, DataTypes);
const RolesPermiso = require('./RolesPermiso')(sequelize, DataTypes);
const Usuario = require('./Usuario')(sequelize, DataTypes);
const UsuariosPermisoEspecial = require('./UsuariosPermisoEspecial')(sequelize, DataTypes);
const Auditoria = require('./Auditoria')(sequelize, DataTypes);
const Sesion = require('./Sesion')(sequelize, DataTypes);

// ─── CATALOGOS ───
const Pais = require('./Pais')(sequelize, DataTypes);
const Departamento = require('./Departamento')(sequelize, DataTypes);
const Ciudad = require('./Ciudad')(sequelize, DataTypes);
const TipoDocumentoIdentidad = require('./TipoDocumentoIdentidad')(sequelize, DataTypes);
const TipoVehiculo = require('./TipoVehiculo')(sequelize, DataTypes);
const TipoCarga = require('./TipoCarga')(sequelize, DataTypes);
const TipoEmpaque = require('./TipoEmpaque')(sequelize, DataTypes);
const UnidadMedida = require('./UnidadMedida')(sequelize, DataTypes);
const TipoServicio = require('./TipoServicio')(sequelize, DataTypes);
const TipoOperacion = require('./TipoOperacion')(sequelize, DataTypes);
const CausalAnulacion = require('./CausalAnulacion')(sequelize, DataTypes);
const Banco = require('./Banco')(sequelize, DataTypes);
const TipoCuentaBanco = require('./TipoCuentaBanco')(sequelize, DataTypes);
const FormaPago = require('./FormaPago')(sequelize, DataTypes);
const TipoDespacho = require('./TipoDespacho')(sequelize, DataTypes);
const TipoNotaContable = require('./TipoNotaContable')(sequelize, DataTypes);

// ─── MAESTROS ───
const Tercero = require('./Tercero')(sequelize, DataTypes);
const Cliente = require('./Cliente')(sequelize, DataTypes);
const SedeCliente = require('./SedeCliente')(sequelize, DataTypes);
const ComisionCliente = require('./ComisionCliente')(sequelize, DataTypes);
const Conductor = require('./Conductor')(sequelize, DataTypes);
const Propietario = require('./Propietario')(sequelize, DataTypes);
const CuentaBancaria = require('./CuentaBancaria')(sequelize, DataTypes);

// ─── VEHICULOS ───
const Vehiculo = require('./Vehiculo')(sequelize, DataTypes);
const Semirremolque = require('./Semirremolque')(sequelize, DataTypes);
const DocumentoVehiculo = require('./DocumentoVehiculo')(sequelize, DataTypes);

// ─── COMERCIAL ───
const Tarifa = require('./Tarifa')(sequelize, DataTypes);
const TarifaEspecial = require('./TarifaEspecial')(sequelize, DataTypes);
const Cotizacion = require('./Cotizacion')(sequelize, DataTypes);
const CotizacionDetalle = require('./CotizacionDetalle')(sequelize, DataTypes);
const Pedido = require('./Pedido')(sequelize, DataTypes);
const PedidoTarifa = require('./PedidoTarifa')(sequelize, DataTypes);

// ─── OPERATIVO ───
const OrdenCargue = require('./OrdenCargue')(sequelize, DataTypes);
const Remesa = require('./Remesa')(sequelize, DataTypes);
const RemesaRemision = require('./RemesaRemision')(sequelize, DataTypes);
const Manifiesto = require('./Manifiesto')(sequelize, DataTypes);
const ManifiestoRemesa = require('./ManifiestoRemesa')(sequelize, DataTypes);
const ControlTrafico = require('./ControlTrafico')(sequelize, DataTypes);
const CargueDescargue = require('./CargueDescargue')(sequelize, DataTypes);
const Cumplido = require('./Cumplido')(sequelize, DataTypes);
const ServicioEspecial = require('./ServicioEspecial')(sequelize, DataTypes);

// ─── FINANCIERO ───
const Anticipo = require('./Anticipo')(sequelize, DataTypes);
const Liquidacion = require('./Liquidacion')(sequelize, DataTypes);
const Factura = require('./Factura')(sequelize, DataTypes);
const FacturaDetalle = require('./FacturaDetalle')(sequelize, DataTypes);
const NotaContable = require('./NotaContable')(sequelize, DataTypes);
const ContabilidadManifiesto = require('./ContabilidadManifiesto')(sequelize, DataTypes);
const Pago = require('./Pago')(sequelize, DataTypes);
const PagoDetalle = require('./PagoDetalle')(sequelize, DataTypes);

// ─── SEGUROS / INTEGRACIONES ───
const Seguro = require('./Seguro')(sequelize, DataTypes);
const MinTransporteLog = require('./MinTransporteLog')(sequelize, DataTypes);
const GestionDocumental = require('./GestionDocumental')(sequelize, DataTypes);

// ─── CONFIGURACION ───
const ParametroSistema = require('./ParametroSistema')(sequelize, DataTypes);
const Consecutivo = require('./Consecutivo')(sequelize, DataTypes);

// ══════════════════════════════════════════════
// RELACIONES
// ══════════════════════════════════════════════

// AGENCIA -> Usuarios, Vehiculos, Remesas, etc.
Agencia.hasMany(Usuario, { foreignKey: 'agencia_id' });
Agencia.hasMany(Vehiculo, { foreignKey: 'agencia_id' });
Agencia.hasMany(Remesa, { foreignKey: 'agencia_id' });
Agencia.hasMany(Manifiesto, { foreignKey: 'agencia_id' });
Agencia.hasMany(Factura, { foreignKey: 'agencia_id' });

// ROL -> Usuarios
Rol.hasMany(Usuario, { foreignKey: 'rol_id', as: 'usuarios' });
Rol.belongsToMany(Permiso, { through: RolesPermiso, foreignKey: 'rol_id', otherKey: 'permiso_id', as: 'permisos' });

// USUARIO -> roles, creaciones
Usuario.belongsTo(Agencia, { foreignKey: 'agencia_id', as: 'agencia' });
Usuario.belongsTo(Rol, { foreignKey: 'rol_id', as: 'rol' });
Usuario.belongsToMany(Permiso, { through: UsuariosPermisoEspecial, foreignKey: 'usuario_id', otherKey: 'permiso_id', as: 'permisosEspeciales' });

// MODULO -> Permisos
Modulo.hasMany(Permiso, { foreignKey: 'modulo_id' });
Permiso.belongsTo(Modulo, { foreignKey: 'modulo_id' });
Permiso.belongsTo(Accion, { foreignKey: 'accion_id' });

// PAIS -> DEPARTAMENTO -> CIUDAD
Pais.hasMany(Departamento, { foreignKey: 'pais_id' });
Departamento.belongsTo(Pais, { foreignKey: 'pais_id' });
Departamento.hasMany(Ciudad, { foreignKey: 'departamento_id' });
Ciudad.belongsTo(Departamento, { foreignKey: 'departamento_id' });

// TERCERO -> Cliente, Conductor, Propietario
Tercero.hasOne(Cliente, { foreignKey: 'tercero_id', as: 'cliente' });
Tercero.hasOne(Conductor, { foreignKey: 'tercero_id', as: 'conductor' });
Tercero.hasOne(Propietario, { foreignKey: 'tercero_id', as: 'propietario' });
Tercero.hasMany(CuentaBancaria, { foreignKey: 'tercero_id' });
Cliente.belongsTo(Tercero, { foreignKey: 'tercero_id', as: 'tercero' });
Conductor.belongsTo(Tercero, { foreignKey: 'tercero_id', as: 'tercero' });
Propietario.belongsTo(Tercero, { foreignKey: 'tercero_id', as: 'tercero' });

// CLIENTE -> Sedes, TarifasEspeciales, Remesas, Facturas
Cliente.hasMany(SedeCliente, { foreignKey: 'cliente_id' });
Cliente.hasMany(ComisionCliente, { foreignKey: 'cliente_id' });
Cliente.hasMany(TarifaEspecial, { foreignKey: 'cliente_id' });
Cliente.hasMany(Remesa, { foreignKey: 'cliente_id' });
Cliente.hasMany(Factura, { foreignKey: 'cliente_id' });
SedeCliente.belongsTo(Cliente, { foreignKey: 'cliente_id' });

// VEHICULO -> Remesas, Manifiestos
Vehiculo.hasMany(Remesa, { foreignKey: 'vehiculo_id' });
Vehiculo.hasMany(Manifiesto, { foreignKey: 'vehiculo_id' });
Vehiculo.hasMany(DocumentoVehiculo, { foreignKey: 'vehiculo_id' });
Remesa.belongsTo(Vehiculo, { foreignKey: 'vehiculo_id', as: 'vehiculo' });
Manifiesto.belongsTo(Vehiculo, { foreignKey: 'vehiculo_id', as: 'vehiculo' });
Vehiculo.belongsTo(TipoVehiculo, { foreignKey: 'tipo_vehiculo_id', as: 'tipoVehiculo' });
Semirremolque.hasMany(Remesa, { foreignKey: 'semirremolque_id' });

// CONDUCTOR -> Remesas, Manifiestos
Conductor.hasMany(Remesa, { foreignKey: 'conductor_id', as: 'remesas' });
Conductor.hasMany(Manifiesto, { foreignKey: 'conductor_id', as: 'manifiestos' });
Remesa.belongsTo(Conductor, { foreignKey: 'conductor_id', as: 'conductor' });
Manifiesto.belongsTo(Conductor, { foreignKey: 'conductor_id', as: 'conductor' });

// PEDIDO -> Remesas, OrdenCargue, Cliente
Pedido.belongsTo(Cliente, { foreignKey: 'cliente_id', as: 'cliente' });
Pedido.hasMany(Remesa, { foreignKey: 'pedido_id' });
Pedido.hasMany(OrdenCargue, { foreignKey: 'pedido_id' });
Pedido.hasOne(PedidoTarifa, { foreignKey: 'pedido_id' });
Cliente.hasMany(Pedido, { foreignKey: 'cliente_id' });

// REMESA -> Remisiones, Cumplidos, Seguros, Liquidaciones
Remesa.hasMany(RemesaRemision, { foreignKey: 'remesa_id' });
Remesa.hasOne(Cumplido, { foreignKey: 'remesa_id' });
Remesa.hasOne(Seguro, { foreignKey: 'remesa_id' });
Remesa.hasMany(CargueDescargue, { foreignKey: 'remesa_id' });
Remesa.belongsToMany(Manifiesto, { through: ManifiestoRemesa, foreignKey: 'remesa_id', otherKey: 'manifiesto_id' });

// MANIFIESTO -> Tracking, Anticipos, Contabilidad
Manifiesto.hasMany(ControlTrafico, { foreignKey: 'manifiesto_id' });
Manifiesto.hasMany(Anticipo, { foreignKey: 'manifiesto_id' });
Manifiesto.hasOne(ContabilidadManifiesto, { foreignKey: 'manifiesto_id' });
Manifiesto.hasMany(MinTransporteLog, { foreignKey: 'manifiesto_id' });
Manifiesto.belongsToMany(Remesa, { through: ManifiestoRemesa, foreignKey: 'manifiesto_id', otherKey: 'remesa_id' });

// CUMPLIDO -> Liquidacion
Cumplido.hasOne(Liquidacion, { foreignKey: 'cumplido_id' });

// LIQUIDACION -> FacturaDetalle
Liquidacion.hasMany(FacturaDetalle, { foreignKey: 'liquidacion_id' });

// FACTURA -> Detalle, NotasContables
Factura.hasMany(FacturaDetalle, { foreignKey: 'factura_id' });
Factura.hasMany(NotaContable, { foreignKey: 'factura_id' });

// PAGO -> Detalle
Pago.hasMany(PagoDetalle, { foreignKey: 'pago_id' });

// PARAMETROS
ParametroSistema.belongsTo(Agencia, { foreignKey: 'agencia_id' });
Consecutivo.belongsTo(Agencia, { foreignKey: 'agencia_id' });

module.exports = {
  sequelize,
  Agencia, Modulo, Accion, Permiso, Rol, RolesPermiso, Usuario, UsuariosPermisoEspecial, Auditoria, Sesion,
  Pais, Departamento, Ciudad, TipoDocumentoIdentidad, TipoVehiculo, TipoCarga, TipoEmpaque, UnidadMedida,
  TipoServicio, TipoOperacion, CausalAnulacion, Banco, TipoCuentaBanco, FormaPago, TipoDespacho, TipoNotaContable,
  Tercero, Cliente, SedeCliente, ComisionCliente, Conductor, Propietario, CuentaBancaria,
  Vehiculo, Semirremolque, DocumentoVehiculo,
  Tarifa, TarifaEspecial, Cotizacion, CotizacionDetalle, Pedido, PedidoTarifa,
  OrdenCargue, Remesa, RemesaRemision, Manifiesto, ManifiestoRemesa, ControlTrafico, CargueDescargue, Cumplido, ServicioEspecial,
  Anticipo, Liquidacion, Factura, FacturaDetalle, NotaContable, ContabilidadManifiesto, Pago, PagoDetalle,
  Seguro, MinTransporteLog, GestionDocumental,
  ParametroSistema, Consecutivo,
};
