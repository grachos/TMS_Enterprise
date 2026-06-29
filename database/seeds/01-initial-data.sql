-- ============================================================
-- TMS ENTERPRISE - SEED DATA
-- Version 1.0.0
-- ============================================================

-- 1. PAISES
INSERT INTO paises (id, codigo, nombre) VALUES
(UUID(), 'CO', 'Colombia');

-- 2. TIPOS DOCUMENTO IDENTIDAD
INSERT INTO tipos_documento_identidad (id, codigo, nombre) VALUES
(UUID(), 'CC', 'Cédula de Ciudadanía'),
(UUID(), 'CE', 'Cédula de Extranjería'),
(UUID(), 'NIT', 'Número de Identificación Tributaria'),
(UUID(), 'TI', 'Tarjeta de Identidad'),
(UUID(), 'PAS', 'Pasaporte');

-- 3. TIPOS VEHICULO
INSERT INTO tipos_vehiculo (id, codigo, nombre, capacidad_carga_kg, capacidad_volumen_m3) VALUES
(UUID(), 'SENCILLO', 'Sencillo', 4000, 20),
(UUID(), 'DOBLE_TROQUE', 'Doble Troque', 5000, 25),
(UUID(), 'TRACTOMULA', 'Tractomula 2 Ejes', 15000, 60),
(UUID(), 'TRACTOMULA_3', 'Tractomula 3 Ejes', 25000, 80),
(UUID(), 'TRACTOMULA_4', 'Tractomula 4 Ejes', 35000, 100),
(UUID(), 'FURGON', 'Furgón', 3000, 15),
(UUID(), 'CAMIONETA', 'Camioneta', 1000, 5),
(UUID(), 'VOLQUETA', 'Volqueta', 10000, 30);

-- 4. TIPOS CARGA
INSERT INTO tipos_carga (id, codigo, nombre, requiere_especial) VALUES
(UUID(), 'GENERAL', 'Carga General', FALSE),
(UUID(), 'PELIGROSA', 'Carga Peligrosa', TRUE),
(UUID(), 'REFRIGERADA', 'Carga Refrigerada', TRUE),
(UUID(), 'PERECEDERA', 'Carga Perecedera', TRUE),
(UUID(), 'GRANO', 'Granos', FALSE),
(UUID(), 'LIQUIDO', 'Líquidos', TRUE),
(UUID(), 'SOBREMEDIDA', 'Sobredimensionada', TRUE),
(UUID(), 'ANIMALES', 'Animales Vivos', TRUE);

-- 5. TIPOS EMPAQUE
INSERT INTO tipos_empaque (id, codigo, nombre) VALUES
(UUID(), 'ESTIBA', 'Estiba / Pallet'),
(UUID(), 'CAJA', 'Caja'),
(UUID(), 'CANASTA', 'Canasta'),
(UUID(), 'TAMBOR', 'Tambor'),
(UUID(), 'BOLSA', 'Bolsa'),
(UUID(), 'CONTENEDOR', 'Contenedor'),
(UUID(), 'GRANEL', 'A Granel'),
(UUID(), 'SIN_EMPAQUE', 'Sin Empaque');

-- 6. UNIDADES MEDIDA
INSERT INTO unidades_medida (id, codigo, nombre, categoria) VALUES
(UUID(), 'KG', 'Kilogramo', 'peso'),
(UUID(), 'TON', 'Tonelada', 'peso'),
(UUID(), 'LB', 'Libra', 'peso'),
(UUID(), 'M3', 'Metro Cúbico', 'volumen'),
(UUID(), 'LT', 'Litro', 'volumen'),
(UUID(), 'M', 'Metro', 'longitud'),
(UUID(), 'UN', 'Unidad', 'unidad');

-- 7. TIPOS SERVICIO
INSERT INTO tipos_servicio (id, codigo, nombre) VALUES
(UUID(), 'NACIONAL', 'Transporte Nacional'),
(UUID(), 'URBANO', 'Transporte Urbano'),
(UUID(), 'INTERNACIONAL', 'Transporte Internacional'),
(UUID(), 'EXPRESS', 'Express'),
(UUID(), 'REDONDO', 'Viaje Redondo'),
(UUID(), 'ESPECIAL', 'Servicio Especial');

-- 8. TIPOS OPERACION
INSERT INTO tipos_operacion (id, codigo, nombre) VALUES
(UUID(), 'CARGA_COMPLETA', 'Carga Completa'),
(UUID(), 'CARGA_SUELTA', 'Carga Suelta'),
(UUID(), 'PAQUETEO', 'Paqueteo / Mensajería'),
(UUID(), 'DISTRIBUCION', 'Distribución'),
(UUID(), 'RECOLECCION', 'Recolección');

-- 9. TIPOS DESPACHO
INSERT INTO tipos_despacho (id, codigo, nombre) VALUES
(UUID(), 'NACIONAL', 'Nacional'),
(UUID(), 'URBANO', 'Urbano'),
(UUID(), 'REDONDO', 'Redondo');

-- 10. FORMAS PAGO
INSERT INTO formas_pago (id, codigo, nombre) VALUES
(UUID(), 'TRANSFERENCIA', 'Transferencia Bancaria'),
(UUID(), 'CHEQUE', 'Cheque'),
(UUID(), 'EFECTIVO', 'Efectivo'),
(UUID(), 'TARJETA_CREDITO', 'Tarjeta de Crédito'),
(UUID(), 'TARJETA_DEBITO', 'Tarjeta Débito');

-- 11. BANCOS
INSERT INTO bancos (id, codigo, nombre) VALUES
(UUID(), 'BCOLOMBIA', 'Bancolombia'),
(UUID(), 'DAVIVIENDA', 'Davivienda'),
(UUID(), 'BBVA', 'BBVA Colombia'),
(UUID(), 'BOGOTA', 'Banco de Bogotá'),
(UUID(), 'POPULAR', 'Banco Popular'),
(UUID(), 'OCCIDENTE', 'Banco de Occidente'),
(UUID(), 'AVVILLAS', 'Banco AV Villas'),
(UUID(), 'AGRARIO', 'Banco Agrario'),
(UUID(), 'ITAU', 'Itaú Colombia'),
(UUID(), 'NEQUI', 'Nequi'),
(UUID(), 'DALE', 'Dale');

-- 12. TIPOS CUENTA BANCO
INSERT INTO tipos_cuenta_banco (id, codigo, nombre) VALUES
(UUID(), 'AHORROS', 'Cuenta de Ahorros'),
(UUID(), 'CORRIENTE', 'Cuenta Corriente');

-- 13. TIPOS NOTA CONTABLE
INSERT INTO tipos_nota_contable (id, codigo, nombre, tipo) VALUES
(UUID(), 'ND', 'Nota Débito', 'debito'),
(UUID(), 'NC', 'Nota Crédito', 'credito');

-- 14. CAUSALES ANULACION
INSERT INTO causales_anulacion (id, codigo, nombre) VALUES
(UUID(), 'CLIENTE_DESISTE', 'El cliente desistió del servicio'),
(UUID(), 'ERROR_DATOS', 'Error en datos del documento'),
(UUID(), 'DUPLICADO', 'Documento duplicado'),
(UUID(), 'RECURSO_NO_DISP', 'Recurso no disponible'),
(UUID(), 'CLIENTE_INCUMPLE', 'Cliente incumple condiciones');

-- 15. ACCIONES
INSERT INTO acciones (id, codigo, nombre) VALUES
(UUID(), 'VER', 'Ver'),
(UUID(), 'CREAR', 'Crear'),
(UUID(), 'EDITAR', 'Editar'),
(UUID(), 'ELIMINAR', 'Eliminar'),
(UUID(), 'APROBAR', 'Aprobar'),
(UUID(), 'ANULAR', 'Anular'),
(UUID(), 'CERRAR', 'Cerrar'),
(UUID(), 'IMPRIMIR', 'Imprimir'),
(UUID(), 'EXPORTAR', 'Exportar');

-- 16. ROLES
INSERT INTO roles (id, codigo, nombre, descripcion, nivel) VALUES
(UUID(), 'super_admin', 'Super Administrador', 'Acceso total al sistema', 10),
(UUID(), 'admin', 'Administrador', 'Administración general del sistema', 9),
(UUID(), 'comercial', 'Comercial', 'Gestión de tarifas, cotizaciones y pedidos', 7),
(UUID(), 'despachador', 'Despachador', 'Asignación de recursos y despachos', 7),
(UUID(), 'operaciones', 'Operaciones', 'Ejecución operativa de viajes', 6),
(UUID(), 'facturacion', 'Facturación', 'Facturación y notas contables', 6),
(UUID(), 'contabilidad', 'Contabilidad', 'Liquidaciones y control contable', 6),
(UUID(), 'tesoreria', 'Tesorería', 'Anticipos y pagos', 6),
(UUID(), 'gerencia', 'Gerencia', 'Consultas y reportes globales', 5),
(UUID(), 'auditor', 'Auditor', 'Auditoría de operaciones', 4),
(UUID(), 'cliente', 'Cliente', 'Portal de autogestión', 2),
(UUID(), 'conductor', 'Conductor', 'App móvil de viajes', 1);

-- 17. MODULOS (principales)
INSERT INTO modulos (id, codigo, nombre, icono, ruta, orden) VALUES
(UUID(), 'dashboard', 'Dashboard', 'LayoutDashboard', '/dashboard', 1),
(UUID(), 'tarifas', 'Tarifas', 'DollarSign', '/comercial/tarifas', 10),
(UUID(), 'tarifas_especiales', 'Tarifas Especiales', 'DollarSign', '/comercial/tarifas-especiales', 11),
(UUID(), 'cotizaciones', 'Cotizaciones', 'FileText', '/comercial/cotizaciones', 12),
(UUID(), 'pedidos', 'Pedidos', 'Package', '/comercial/pedidos', 13),
(UUID(), 'clientes', 'Clientes', 'Building2', '/recursos/clientes', 20),
(UUID(), 'conductores', 'Conductores', 'UserCircle', '/recursos/conductores', 21),
(UUID(), 'vehiculos', 'Vehículos', 'Car', '/recursos/vehiculos', 22),
(UUID(), 'ordenes_cargue', 'Ordenes de Cargue', 'ClipboardList', '/operativo/ordenes-cargue', 30),
(UUID(), 'remesas', 'Remesas', 'FileSpreadsheet', '/operativo/remesas', 31),
(UUID(), 'manifiestos', 'Manifiestos', 'Route', '/operativo/manifiestos', 32),
(UUID(), 'control_trafico', 'Control de Tráfico', 'MapPin', '/operativo/control-trafico', 33),
(UUID(), 'cumplidos', 'Cumplidos', 'ShieldCheck', '/operativo/cumplidos', 34),
(UUID(), 'anticipos', 'Anticipos', 'DollarSign', '/financiero/anticipos', 40),
(UUID(), 'liquidaciones', 'Liquidaciones', 'Receipt', '/financiero/liquidaciones', 41),
(UUID(), 'facturacion', 'Facturación', 'FileText', '/financiero/facturacion', 42),
(UUID(), 'notas_contables', 'Notas Contables', 'BookOpen', '/financiero/notas-contables', 43),
(UUID(), 'pagos', 'Pagos', 'DollarSign', '/financiero/pagos', 44),
(UUID(), 'informes', 'Informes', 'BarChart3', '/reportes/informes', 50),
(UUID(), 'indicadores', 'Indicadores', 'BarChart3', '/reportes/indicadores', 51),
(UUID(), 'usuarios', 'Usuarios', 'Users', '/configuracion/usuarios', 60),
(UUID(), 'roles', 'Roles', 'ShieldCheck', '/configuracion/roles', 61),
(UUID(), 'configuracion', 'Configuración', 'Settings', '/configuracion/general', 62),
(UUID(), 'mintransporte', 'MinTransporte', 'FileText', '/integraciones/mintransporte', 70),
(UUID(), 'seguros', 'Seguros', 'Shield', '/integraciones/seguros', 71),
(UUID(), 'gestion_documental', 'Gestión Documental', 'Image', '/integraciones/gestion-documental', 72),
(UUID(), 'portal_cliente', 'Portal Cliente', 'Building2', '/portal/cliente', 80),
(UUID(), 'portal_conductor', 'Portal Conductor', 'UserCircle', '/portal/conductor', 81);

-- 18. PARAMETROS DEL SISTEMA (globales, sin agencia)
INSERT INTO parametros_sistema (id, agencia_id, codigo, nombre, valor, tipo_dato, descripcion) VALUES
(UUID(), NULL, 'dias_validez_cotizacion', 'Días de validez de cotización', '15', 'numero', 'Número de días que una cotización permanece válida'),
(UUID(), NULL, 'porcentaje_retefuente', 'Porcentaje Retención en la Fuente', '3.5', 'numero', 'Porcentaje de retención en la fuente'),
(UUID(), NULL, 'porcentaje_ica', 'Porcentaje ICA', '0.5', 'numero', 'Porcentaje de Impuesto de Industria y Comercio'),
(UUID(), NULL, 'porcentaje_iva', 'Porcentaje IVA', '19', 'numero', 'Porcentaje de IVA'),
(UUID(), NULL, 'intentos_maximos_login', 'Intentos máximos de login', '5', 'numero', 'Intentos fallidos antes de bloquear usuario'),
(UUID(), NULL, 'tiempo_bloqueo_login', 'Tiempo de bloqueo (minutos)', '30', 'numero', 'Minutos de bloqueo por intentos fallidos'),
(UUID(), NULL, 'alertar_vencimiento_soat', 'Alertar vencimiento SOAT (días)', '15', 'numero', 'Días antes del vencimiento para alertar'),
(UUID(), NULL, 'alertar_vencimiento_rtm', 'Alertar vencimiento RTM (días)', '15', 'numero', 'Días antes del vencimiento para alertar'),
(UUID(), NULL, 'margen_rentabilidad_minimo', 'Margen de rentabilidad mínimo %', '10', 'numero', 'Porcentaje mínimo de rentabilidad por viaje'),
(UUID(), NULL, 'tolerancia_km_porcentaje', 'Tolerancia kilómetros %', '5', 'numero', 'Porcentaje de tolerancia km reales vs planificados');

-- Insertar parámetros que necesitan UUID específico
SET @p_global = UUID();
INSERT INTO parametros_sistema (id, agencia_id, codigo, nombre, valor, tipo_dato, descripcion) VALUES
(@p_global, NULL, 'moneda_simbolo', 'Símbolo monetario', '$', 'texto', 'Símbolo de la moneda'),
(UUID(), NULL, 'moneda_codigo', 'Código de moneda', 'COP', 'texto', 'Código ISO de la moneda'),
(UUID(), NULL, 'formato_fecha', 'Formato de fecha', 'DD/MM/YYYY', 'texto', 'Formato de visualización de fechas'),
(UUID(), NULL, 'zona_horaria', 'Zona horaria', 'America/Bogota', 'texto', 'Zona horaria del sistema'),
(UUID(), NULL, 'logo_url', 'URL del logo', '/logo.png', 'texto', 'URL del logo de la empresa');
