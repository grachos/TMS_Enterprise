const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');

function configureRoutes() {
  const router = express.Router();

  // Auth routes (public)
  const authRoutes = require('./auth.routes');
  router.use('/auth', authRoutes);

  // Protected routes
  router.use(authenticate);

  // Core / Master Data
  const agenciaRoutes = require('./agencia.routes');
  const terceroRoutes = require('./tercero.routes');
  const clienteRoutes = require('./cliente.routes');
  const conductorRoutes = require('./conductor.routes');
  const propietarioRoutes = require('./propietario.routes');
  const vehiculoRoutes = require('./vehiculo.routes');
  const remolqueRoutes = require('./remolque.routes');
  const sedeRoutes = require('./sede.routes');

  router.use('/agencias', agenciaRoutes);
  router.use('/terceros', terceroRoutes);
  router.use('/clientes', clienteRoutes);
  router.use('/conductores', conductorRoutes);
  router.use('/propietarios', propietarioRoutes);
  router.use('/vehiculos', vehiculoRoutes);

  const { TipoVehiculo } = require('../../infrastructure/database/models');
  router.get('/tipos-vehiculo', async (req, res, next) => {
    try {
      const tipos = await TipoVehiculo.findAll({ where: { activo: true }, order: [['nombre', 'ASC']] });
      res.json({ data: tipos });
    } catch (err) { next(err); }
  });

  router.use('/remolques', remolqueRoutes);
  router.use('/sedes', sedeRoutes);

  // Commercial
  const tarifaRoutes = require('./tarifa.routes');
  const tarifaEspecialRoutes = require('./tarifa-especial.routes');
  const cotizacionRoutes = require('./cotizacion.routes');
  const negocioRoutes = require('./negocio.routes');
  const pedidoRoutes = require('./pedido.routes');

  router.use('/tarifas', tarifaRoutes);
  router.use('/tarifas-especiales', tarifaEspecialRoutes);
  router.use('/cotizaciones', cotizacionRoutes);
  router.use('/negocios', negocioRoutes);
  router.use('/pedidos', pedidoRoutes);

  // Operations
  const ordenCargueRoutes = require('./orden-cargue.routes');
  const remesaRoutes = require('./remesa.routes');
  const manifiestoRoutes = require('./manifiesto.routes');
  const servicioEspecialRoutes = require('./servicio-especial.routes');
  const controlTraficoRoutes = require('./control-trafico.routes');
  const cargueDescargueRoutes = require('./cargue-descargue.routes');
  const cumplidoRoutes = require('./cumplido.routes');

  router.use('/ordenes-cargue', ordenCargueRoutes);
  router.use('/remesas', remesaRoutes);
  router.use('/manifiestos', manifiestoRoutes);
  router.use('/servicios-especiales', servicioEspecialRoutes);
  router.use('/control-trafico', controlTraficoRoutes);
  router.use('/cargues-descargues', cargueDescargueRoutes);
  router.use('/cumplidos', cumplidoRoutes);

  // Financial
  const anticipoRoutes = require('./anticipo.routes');
  const liquidacionRoutes = require('./liquidacion.routes');
  const facturacionRoutes = require('./facturacion.routes');
  const notaContableRoutes = require('./nota-contable.routes');
  const contabilidadManifiestoRoutes = require('./contabilidad-manifiesto.routes');
  const pagoRoutes = require('./pago.routes');

  router.use('/anticipos', anticipoRoutes);
  router.use('/liquidaciones', liquidacionRoutes);
  router.use('/facturacion', facturacionRoutes);
  router.use('/notas-contables', notaContableRoutes);
  router.use('/contabilidad-manifiestos', contabilidadManifiestoRoutes);
  router.use('/pagos', pagoRoutes);

  // Reports & KPIs
  const informeRoutes = require('./informe.routes');
  const indicadorRoutes = require('./indicador.routes');
  const dashboardRoutes = require('./dashboard.routes');

  router.use('/informes', informeRoutes);
  router.use('/indicadores', indicadorRoutes);
  router.use('/dashboard', dashboardRoutes);

  // Configuration
  const tablaRoutes = require('./tabla.routes');
  const configuracionRoutes = require('./configuracion.routes');
  const usuarioRoutes = require('./usuario.routes');
  const rolRoutes = require('./rol.routes');
  const permisoRoutes = require('./permiso.routes');

  router.use('/tablas', tablaRoutes);
  router.use('/configuracion', configuracionRoutes);
  router.use('/usuarios', usuarioRoutes);
  router.use('/roles', rolRoutes);
  router.use('/permisos', permisoRoutes);

  // Portals
  const portalClienteRoutes = require('./portal-cliente.routes');
  const portalConductorRoutes = require('./portal-conductor.routes');

  router.use('/portal/clientes', portalClienteRoutes);
  router.use('/portal/conductores', portalConductorRoutes);

  // Integrations
  const mintransporteRoutes = require('./mintransporte.routes');
  const seguroRoutes = require('./seguro.routes');
  const gestionDocumentalRoutes = require('./gestion-documental.routes');
  const backupRoutes = require('./backup.routes');

  router.use('/integraciones/mintransporte', mintransporteRoutes);
  router.use('/integraciones/seguros', seguroRoutes);
  router.use('/integraciones/gestion-documental', gestionDocumentalRoutes);
  router.use('/system/backup', backupRoutes);

  // System
  const auditoriaRoutes = require('./auditoria.routes');
  router.use('/system/auditoria', auditoriaRoutes);

  return router;
}

module.exports = { configureRoutes };
