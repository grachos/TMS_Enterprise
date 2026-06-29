-- ============================================================
-- TMS ENTERPRISE - COMPLETE DATABASE SCHEMA
-- Version 1.0.0 | MySQL 8.0+
-- ============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ============================================================
-- 1. CORE / SEGURIDAD
-- ============================================================

-- 1.1 AGENCIAS (Multi-agencia)
CREATE TABLE agencias (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(200) NOT NULL,
    nit VARCHAR(20) NOT NULL UNIQUE,
    direccion VARCHAR(300),
    ciudad VARCHAR(100),
    departamento VARCHAR(100),
    telefono VARCHAR(50),
    email VARCHAR(200),
    logo_url TEXT,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    INDEX idx_agencias_codigo (codigo),
    INDEX idx_agencias_nit (nit),
    INDEX idx_agencias_activo (activo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 1.2 MODULOS
CREATE TABLE modulos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(50) NOT NULL UNIQUE,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    icono VARCHAR(100),
    ruta VARCHAR(200),
    orden INT DEFAULT 0,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 1.3 ACCIONES (CRUD + workflow)
CREATE TABLE acciones (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(50) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 1.4 PERMISOS (por módulo + acción)
CREATE TABLE permisos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    modulo_id CHAR(36) NOT NULL,
    accion_id CHAR(36) NOT NULL,
    codigo VARCHAR(100) NOT NULL UNIQUE,
    descripcion VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (modulo_id) REFERENCES modulos(id) ON DELETE CASCADE,
    FOREIGN KEY (accion_id) REFERENCES acciones(id) ON DELETE CASCADE,
    INDEX idx_permisos_modulo (modulo_id),
    INDEX idx_permisos_codigo (codigo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 1.5 ROLES
CREATE TABLE roles (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(50) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    nivel INT DEFAULT 0,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_roles_codigo (codigo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 1.6 ROLES_PERMISOS
CREATE TABLE roles_permisos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    rol_id CHAR(36) NOT NULL,
    permiso_id CHAR(36) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permiso_id) REFERENCES permisos(id) ON DELETE CASCADE,
    UNIQUE KEY uk_rol_permiso (rol_id, permiso_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 1.7 USUARIOS
CREATE TABLE usuarios (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36),
    tercero_id CHAR(36),
    email VARCHAR(200) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    telefono VARCHAR(50),
    rol_id CHAR(36) NOT NULL,
    activo BOOLEAN DEFAULT TRUE,
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret VARCHAR(255),
    ultimo_acceso TIMESTAMP NULL,
    intentos_fallidos INT DEFAULT 0,
    bloqueado_hasta TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id) ON DELETE SET NULL,
    FOREIGN KEY (rol_id) REFERENCES roles(id),
    INDEX idx_usuarios_email (email),
    INDEX idx_usuarios_rol (rol_id),
    INDEX idx_usuarios_agencia (agencia_id),
    INDEX idx_usuarios_activo (activo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 1.8 USUARIOS_PERMISOS_ESPECIALES (permisos adicionales por usuario)
CREATE TABLE usuarios_permisos_especiales (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    usuario_id CHAR(36) NOT NULL,
    permiso_id CHAR(36) NOT NULL,
    concedido BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (permiso_id) REFERENCES permisos(id) ON DELETE CASCADE,
    UNIQUE KEY uk_usuario_permiso (usuario_id, permiso_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 1.9 AUDITORIA
CREATE TABLE auditoria (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    usuario_id CHAR(36),
    tabla_afectada VARCHAR(100) NOT NULL,
    registro_id CHAR(36),
    accion VARCHAR(20) NOT NULL,
    datos_anteriores JSON,
    datos_nuevos JSON,
    direccion_ip VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
    INDEX idx_auditoria_usuario (usuario_id),
    INDEX idx_auditoria_tabla (tabla_afectada),
    INDEX idx_auditoria_registro (registro_id),
    INDEX idx_auditoria_accion (accion),
    INDEX idx_auditoria_fecha (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 1.10 SESIONES
CREATE TABLE sesiones (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    usuario_id CHAR(36) NOT NULL,
    refresh_token VARCHAR(500) NOT NULL,
    direccion_ip VARCHAR(45),
    user_agent TEXT,
    expira_en TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    revoked_at TIMESTAMP NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    INDEX idx_sesiones_usuario (usuario_id),
    INDEX idx_sesiones_token (refresh_token(255))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 2. TABLAS MAESTRAS / CATALOGOS
-- ============================================================

-- 2.1 PAISES
CREATE TABLE paises (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(5) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.2 DEPARTAMENTOS
CREATE TABLE departamentos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    pais_id CHAR(36) NOT NULL,
    codigo VARCHAR(10) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (pais_id) REFERENCES paises(id),
    INDEX idx_deptos_pais (pais_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.3 CIUDADES
CREATE TABLE ciudades (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    departamento_id CHAR(36) NOT NULL,
    codigo VARCHAR(10) NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    codigo_postal VARCHAR(10),
    activo BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (departamento_id) REFERENCES departamentos(id),
    INDEX idx_ciudades_depto (departamento_id),
    INDEX idx_ciudades_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.4 TIPOS_DOCUMENTO_IDENTIDAD
CREATE TABLE tipos_documento_identidad (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.5 TIPOS_VEHICULO
CREATE TABLE tipos_vehiculo (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    capacidad_carga_kg DECIMAL(12,2),
    capacidad_volumen_m3 DECIMAL(10,2),
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.6 TIPOS_CARGA
CREATE TABLE tipos_carga (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    requiere_especial BOOLEAN DEFAULT FALSE,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.7 TIPOS_EMPAQUE
CREATE TABLE tipos_empaque (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.8 UNIDADES_MEDIDA
CREATE TABLE unidades_medida (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    categoria ENUM('peso', 'volumen', 'longitud', 'unidad') NOT NULL,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.9 TIPOS_SERVICIO
CREATE TABLE tipos_servicio (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(30) NOT NULL UNIQUE,
    nombre VARCHAR(150) NOT NULL,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.10 TIPOS_OPERACION
CREATE TABLE tipos_operacion (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(30) NOT NULL UNIQUE,
    nombre VARCHAR(150) NOT NULL,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.11 CAUSALES_ANULACION
CREATE TABLE causales_anulacion (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(30) NOT NULL UNIQUE,
    nombre VARCHAR(200) NOT NULL,
    modulo_aplicable VARCHAR(50),
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.12 BANCOS
CREATE TABLE bancos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(200) NOT NULL,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.13 TIPOS_CUENTA_BANCO
CREATE TABLE tipos_cuenta_banco (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.14 FORMAS_PAGO
CREATE TABLE formas_pago (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.15 TIPOS_DESPACHO
CREATE TABLE tipos_despacho (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2.16 TIPOS_NOTA_CONTABLE
CREATE TABLE tipos_nota_contable (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    tipo ENUM('debito', 'credito') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 3. TERCEROS / PERSONAS
-- ============================================================

-- 3.1 TERCEROS (base para clientes, conductores, propietarios)
CREATE TABLE terceros (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    tipo_persona ENUM('natural', 'juridica') NOT NULL,
    tipo_documento_id CHAR(36) NOT NULL,
    numero_documento VARCHAR(30) NOT NULL,
    digito_verificacion CHAR(1),
    nombre_completo VARCHAR(300) NOT NULL,
    nombre_comercial VARCHAR(300),
    direccion VARCHAR(300),
    ciudad_id CHAR(36),
    telefono VARCHAR(50),
    celular VARCHAR(50),
    email VARCHAR(200),
    website VARCHAR(200),
    contacto_nombre VARCHAR(200),
    contacto_cargo VARCHAR(100),
    contacto_telefono VARCHAR(50),
    contacto_email VARCHAR(200),
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (tipo_documento_id) REFERENCES tipos_documento_identidad(id),
    FOREIGN KEY (ciudad_id) REFERENCES ciudades(id),
    INDEX idx_terceros_documento (tipo_documento_id, numero_documento),
    INDEX idx_terceros_nombre (nombre_completo(100)),
    INDEX idx_terceros_agencia (agencia_id),
    INDEX idx_terceros_email (email),
    INDEX idx_terceros_activo (activo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3.2 CLIENTES
CREATE TABLE clientes (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    tercero_id CHAR(36) NOT NULL UNIQUE,
    codigo_cliente VARCHAR(30) NOT NULL,
    dias_credito INT DEFAULT 30,
    limite_credito DECIMAL(18,2) DEFAULT 0,
    descuento_aplica ENUM('si', 'no') DEFAULT 'no',
    descuento_porcentaje DECIMAL(5,2) DEFAULT 0,
    periodicidad_facturacion ENUM('semanal', 'quincenal', 'mensual', 'evento') DEFAULT 'mensual',
    cobro_iva ENUM('si', 'no') DEFAULT 'si',
    autorretenedor ENUM('si', 'no') DEFAULT 'no',
    regimen_tributario VARCHAR(100),
    lista_precios_id CHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (tercero_id) REFERENCES terceros(id) ON DELETE CASCADE,
    INDEX idx_clientes_codigo (codigo_cliente),
    INDEX idx_clientes_credito (dias_credito)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3.3 SEDES_CLIENTE (direcciones adicionales)
CREATE TABLE sedes_cliente (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    cliente_id CHAR(36) NOT NULL,
    codigo VARCHAR(30),
    nombre VARCHAR(200) NOT NULL,
    direccion VARCHAR(300) NOT NULL,
    ciudad_id CHAR(36) NOT NULL,
    telefono VARCHAR(50),
    contacto_nombre VARCHAR(200),
    contacto_telefono VARCHAR(50),
    latitud DECIMAL(10,8),
    longitud DECIMAL(11,8),
    es_principal BOOLEAN DEFAULT FALSE,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE,
    FOREIGN KEY (ciudad_id) REFERENCES ciudades(id),
    INDEX idx_sedes_cliente (cliente_id),
    INDEX idx_sedes_ciudad (ciudad_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3.4 COMISIONES_CLIENTE
CREATE TABLE comisiones_cliente (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    cliente_id CHAR(36) NOT NULL,
    tipo_comision ENUM('porcentaje', 'valor_fijo') NOT NULL,
    valor DECIMAL(12,2) NOT NULL,
    aplica_sobre ENUM('flete', 'total'),
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3.5 CONDUCTORES
CREATE TABLE conductores (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    tercero_id CHAR(36) NOT NULL UNIQUE,
    licencia_conduccion VARCHAR(30),
    categoria_licencia VARCHAR(10),
    fecha_vencimiento_licencia DATE,
    fecha_examen_medico DATE,
    fecha_vencimiento_curso DATE,
    numero_interno VARCHAR(30),
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (tercero_id) REFERENCES terceros(id) ON DELETE CASCADE,
    INDEX idx_conductores_licencia (licencia_conduccion),
    INDEX idx_conductores_activo (activo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3.6 PROPIETARIOS
CREATE TABLE propietarios (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    tercero_id CHAR(36) NOT NULL UNIQUE,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (tercero_id) REFERENCES terceros(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3.7 CUENTAS_BANCARIAS (para pagos a terceros)
CREATE TABLE cuentas_bancarias (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    tercero_id CHAR(36) NOT NULL,
    banco_id CHAR(36) NOT NULL,
    tipo_cuenta_id CHAR(36) NOT NULL,
    numero_cuenta VARCHAR(30) NOT NULL,
    titular VARCHAR(200) NOT NULL,
    documento_titular VARCHAR(30),
    es_principal BOOLEAN DEFAULT FALSE,
    activa BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tercero_id) REFERENCES terceros(id) ON DELETE CASCADE,
    FOREIGN KEY (banco_id) REFERENCES bancos(id),
    FOREIGN KEY (tipo_cuenta_id) REFERENCES tipos_cuenta_banco(id),
    INDEX idx_ctas_tercero (tercero_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 4. VEHICULOS
-- ============================================================

-- 4.1 VEHICULOS
CREATE TABLE vehiculos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    propietario_id CHAR(36),
    tipo_vehiculo_id CHAR(36) NOT NULL,
    placa VARCHAR(10) NOT NULL UNIQUE,
    numero_interno VARCHAR(30),
    marca VARCHAR(100),
    linea VARCHAR(100),
    modelo INT,
    color VARCHAR(50),
    capacidad_carga_kg DECIMAL(12,2),
    capacidad_volumen_m3 DECIMAL(10,2),
    numero_ejes INT,
    numero_pasajeros INT,
    soat_vigencia DATE,
    rtm_vigencia DATE,
    seguro_contractual VARCHAR(50),
    seguro_contractual_vigencia DATE,
    seguro_extracontractual VARCHAR(50),
    seguro_extracontractual_vigencia DATE,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (propietario_id) REFERENCES propietarios(id) ON DELETE SET NULL,
    FOREIGN KEY (tipo_vehiculo_id) REFERENCES tipos_vehiculo(id),
    INDEX idx_vehiculos_placa (placa),
    INDEX idx_vehiculos_agencia (agencia_id),
    INDEX idx_vehiculos_tipo (tipo_vehiculo_id),
    INDEX idx_vehiculos_activo (activo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4.2 SEMIRREMOLQUES
CREATE TABLE semirremolques (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    propietario_id CHAR(36),
    placa VARCHAR(10) NOT NULL UNIQUE,
    tipo VARCHAR(50),
    marca VARCHAR(100),
    capacidad_carga_kg DECIMAL(12,2),
    capacidad_volumen_m3 DECIMAL(10,2),
    numero_ejes INT,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (propietario_id) REFERENCES propietarios(id) ON DELETE SET NULL,
    INDEX idx_semirremolques_placa (placa),
    INDEX idx_semirremolques_agencia (agencia_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4.3 DOCUMENTOS_VEHICULO (histórico de documentos)
CREATE TABLE documentos_vehiculo (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    vehiculo_id CHAR(36) NOT NULL,
    tipo_documento ENUM('soat', 'rtm', 'seguro_contractual', 'seguro_extracontractual', 'tarjeta_operacion', 'otro') NOT NULL,
    numero VARCHAR(100),
    fecha_expedicion DATE,
    fecha_vencimiento DATE NOT NULL,
    archivo_url TEXT,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id) ON DELETE CASCADE,
    INDEX idx_docvehiculo_vehiculo (vehiculo_id),
    INDEX idx_docvehiculo_vencimiento (fecha_vencimiento)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 5. COMERCIAL
-- ============================================================

-- 5.1 TARIFAS
CREATE TABLE tarifas (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    ciudad_origen_id CHAR(36) NOT NULL,
    ciudad_destino_id CHAR(36) NOT NULL,
    tipo_vehiculo_id CHAR(36) NOT NULL,
    tipo_carga_id CHAR(36),
    nombre VARCHAR(200),
    valor_flete DECIMAL(18,2) NOT NULL,
    valor_km DECIMAL(10,2),
    porcentaje_anticipo DECIMAL(5,2) DEFAULT 0,
    valor_peajes DECIMAL(12,2) DEFAULT 0,
    km_estimados DECIMAL(10,2),
    vigencia_desde DATE NOT NULL,
    vigencia_hasta DATE,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (ciudad_origen_id) REFERENCES ciudades(id),
    FOREIGN KEY (ciudad_destino_id) REFERENCES ciudades(id),
    FOREIGN KEY (tipo_vehiculo_id) REFERENCES tipos_vehiculo(id),
    FOREIGN KEY (tipo_carga_id) REFERENCES tipos_carga(id),
    INDEX idx_tarifas_ruta (ciudad_origen_id, ciudad_destino_id),
    INDEX idx_tarifas_agencia (agencia_id),
    INDEX idx_tarifas_vigencia (vigencia_desde, vigencia_hasta),
    INDEX idx_tarifas_activo (activo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5.2 TARIFAS_ESPECIALES
CREATE TABLE tarifas_especiales (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    cliente_id CHAR(36) NOT NULL,
    tarifa_base_id CHAR(36),
    ciudad_origen_id CHAR(36) NOT NULL,
    ciudad_destino_id CHAR(36) NOT NULL,
    tipo_vehiculo_id CHAR(36) NOT NULL,
    tipo_carga_id CHAR(36),
    valor_flete DECIMAL(18,2) NOT NULL,
    porcentaje_anticipo DECIMAL(5,2) DEFAULT 0,
    markup_porcentaje DECIMAL(5,2) DEFAULT 0,
    vigencia_desde DATE NOT NULL,
    vigencia_hasta DATE,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE,
    FOREIGN KEY (tarifa_base_id) REFERENCES tarifas(id) ON DELETE SET NULL,
    FOREIGN KEY (ciudad_origen_id) REFERENCES ciudades(id),
    FOREIGN KEY (ciudad_destino_id) REFERENCES ciudades(id),
    FOREIGN KEY (tipo_vehiculo_id) REFERENCES tipos_vehiculo(id),
    FOREIGN KEY (tipo_carga_id) REFERENCES tipos_carga(id),
    INDEX idx_tarfesp_cliente (cliente_id),
    INDEX idx_tarfesp_ruta (ciudad_origen_id, ciudad_destino_id),
    INDEX idx_tarfesp_vigencia (vigencia_desde, vigencia_hasta)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5.3 COTIZACIONES
CREATE TABLE cotizaciones (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    cliente_id CHAR(36) NOT NULL,
    sede_id CHAR(36),
    fecha DATE NOT NULL,
    fecha_vencimiento DATE NOT NULL,
    origen_id CHAR(36) NOT NULL,
    destino_id CHAR(36) NOT NULL,
    tipo_servicio_id CHAR(36),
    tipo_operacion_id CHAR(36),
    tipo_carga_id CHAR(36),
    subtotal DECIMAL(18,2) DEFAULT 0,
    iva DECIMAL(18,2) DEFAULT 0,
    total DECIMAL(18,2) DEFAULT 0,
    notas TEXT,
    estado ENUM('borrador', 'enviada', 'aprobada', 'vencida', 'anulada') DEFAULT 'borrador',
    creado_por CHAR(36),
    aprobado_por CHAR(36),
    fecha_aprobacion TIMESTAMP NULL,
    motivo_anulacion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (sede_id) REFERENCES sedes_cliente(id) ON DELETE SET NULL,
    FOREIGN KEY (origen_id) REFERENCES ciudades(id),
    FOREIGN KEY (destino_id) REFERENCES ciudades(id),
    FOREIGN KEY (tipo_servicio_id) REFERENCES tipos_servicio(id),
    FOREIGN KEY (tipo_operacion_id) REFERENCES tipos_operacion(id),
    FOREIGN KEY (tipo_carga_id) REFERENCES tipos_carga(id),
    FOREIGN KEY (creado_por) REFERENCES usuarios(id),
    FOREIGN KEY (aprobado_por) REFERENCES usuarios(id),
    INDEX idx_cotizaciones_consecutivo (consecutivo),
    INDEX idx_cotizaciones_cliente (cliente_id),
    INDEX idx_cotizaciones_estado (estado),
    INDEX idx_cotizaciones_agencia (agencia_id),
    INDEX idx_cotizaciones_fecha (fecha)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5.4 COTIZACIONES_DETALLE
CREATE TABLE cotizaciones_detalle (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    cotizacion_id CHAR(36) NOT NULL,
    concepto VARCHAR(200) NOT NULL,
    cantidad INT DEFAULT 1,
    valor_unitario DECIMAL(18,2) NOT NULL,
    subtotal DECIMAL(18,2) NOT NULL,
    orden INT DEFAULT 0,
    FOREIGN KEY (cotizacion_id) REFERENCES cotizaciones(id) ON DELETE CASCADE,
    INDEX idx_cotdet_cotizacion (cotizacion_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5.5 PEDIDOS
CREATE TABLE pedidos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    cotizacion_id CHAR(36),
    cliente_id CHAR(36) NOT NULL,
    sede_id CHAR(36),
    fecha_pedido DATE NOT NULL,
    fecha_requerida DATE,
    origen_id CHAR(36) NOT NULL,
    destino_id CHAR(36) NOT NULL,
    tipo_servicio_id CHAR(36),
    tipo_operacion_id CHAR(36),
    tipo_carga_id CHAR(36),
    subtotal DECIMAL(18,2) DEFAULT 0,
    iva DECIMAL(18,2) DEFAULT 0,
    total DECIMAL(18,2) DEFAULT 0,
    notas TEXT,
    estado ENUM('borrador', 'pendiente_aprobacion', 'aprobado', 'en_ejecucion', 'completado', 'cerrado', 'anulado') DEFAULT 'borrador',
    creado_por CHAR(36),
    aprobado_por CHAR(36),
    fecha_aprobacion TIMESTAMP NULL,
    motivo_anulacion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (cotizacion_id) REFERENCES cotizaciones(id) ON DELETE SET NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (sede_id) REFERENCES sedes_cliente(id) ON DELETE SET NULL,
    FOREIGN KEY (origen_id) REFERENCES ciudades(id),
    FOREIGN KEY (destino_id) REFERENCES ciudades(id),
    FOREIGN KEY (tipo_servicio_id) REFERENCES tipos_servicio(id),
    FOREIGN KEY (tipo_operacion_id) REFERENCES tipos_operacion(id),
    FOREIGN KEY (tipo_carga_id) REFERENCES tipos_carga(id),
    FOREIGN KEY (creado_por) REFERENCES usuarios(id),
    FOREIGN KEY (aprobado_por) REFERENCES usuarios(id),
    INDEX idx_pedidos_consecutivo (consecutivo),
    INDEX idx_pedidos_cliente (cliente_id),
    INDEX idx_pedidos_estado (estado),
    INDEX idx_pedidos_agencia (agencia_id),
    INDEX idx_pedidos_fecha (fecha_pedido)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5.6 PEDIDOS_TARIFAS (tarifa específica del pedido)
CREATE TABLE pedidos_tarifas (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    pedido_id CHAR(36) NOT NULL,
    tarifa_id CHAR(36),
    tarifa_especial_id CHAR(36),
    valor_flete DECIMAL(18,2) NOT NULL,
    porcentaje_anticipo DECIMAL(5,2) DEFAULT 0,
    estado ENUM('pendiente', 'aprobada', 'anulada') DEFAULT 'pendiente',
    aprobado_por CHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
    FOREIGN KEY (tarifa_id) REFERENCES tarifas(id) ON DELETE SET NULL,
    FOREIGN KEY (tarifa_especial_id) REFERENCES tarifas_especiales(id) ON DELETE SET NULL,
    FOREIGN KEY (aprobado_por) REFERENCES usuarios(id),
    INDEX idx_pedtar_pedido (pedido_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 6. OPERACIONES
-- ============================================================

-- 6.1 ORDENES_CARGUE
CREATE TABLE ordenes_cargue (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    pedido_id CHAR(36) NOT NULL,
    fecha_orden DATE NOT NULL,
    fecha_programada_cargue DATETIME,
    fecha_programada_descargue DATETIME,
    bodega_origen VARCHAR(200),
    bodega_destino VARCHAR(200),
    notas TEXT,
    estado ENUM('pendiente', 'autorizada', 'en_carga', 'cargada', 'anulada') DEFAULT 'pendiente',
    creado_por CHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
    FOREIGN KEY (creado_por) REFERENCES usuarios(id),
    INDEX idx_ordcargue_consecutivo (consecutivo),
    INDEX idx_ordcargue_pedido (pedido_id),
    INDEX idx_ordcargue_estado (estado)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6.2 REMESAS (documento primario de envío)
CREATE TABLE remesas (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    pedido_id CHAR(36),
    orden_cargue_id CHAR(36),
    cliente_id CHAR(36) NOT NULL,
    sede_origen_id CHAR(36),
    sede_destino_id CHAR(36),
    ciudad_origen_id CHAR(36) NOT NULL,
    ciudad_destino_id CHAR(36) NOT NULL,
    tipo_operacion_id CHAR(36),
    tipo_servicio_id CHAR(36),
    codigo_empaque_id CHAR(36),

    -- Remitente (origen)
    remitente_nombre VARCHAR(300) NOT NULL,
    remitente_direccion VARCHAR(300),
    remitente_documento_tipo CHAR(36),
    remitente_documento_numero VARCHAR(30),
    remitente_telefono VARCHAR(50),
    remitente_celular VARCHAR(50),
    remitente_latitud DECIMAL(10,8),
    remitente_longitud DECIMAL(11,8),
    cita_cargue DATETIME,
    horas_acordadas_cargue INT,

    -- Destinatario (destino)
    destinatario_nombre VARCHAR(300) NOT NULL,
    destinatario_direccion VARCHAR(300),
    destinatario_documento_tipo CHAR(36),
    destinatario_documento_numero VARCHAR(30),
    destinatario_telefono VARCHAR(50),
    destinatario_celular VARCHAR(50),
    destinatario_latitud DECIMAL(10,8),
    destinatario_longitud DECIMAL(11,8),
    cita_descargue DATETIME,
    horas_acordadas_descargue INT,

    -- Carga
    naturaleza_carga VARCHAR(300),
    tipo_carga_id CHAR(36),
    peso_bruto_kg DECIMAL(12,2),
    peso_neto_kg DECIMAL(12,2),
    volumen_m3 DECIMAL(10,2),
    valor_declarado DECIMAL(18,2),
    numero_bultos INT,

    -- Seguro
    tomador_seguro VARCHAR(300),
    aseguradora_id CHAR(36),
    poliza_numero VARCHAR(50),
    poliza_vencimiento DATE,

    -- Asignación
    vehiculo_id CHAR(36),
    conductor_id CHAR(36),
    semirremolque_id CHAR(36),

    -- Control
    sellos VARCHAR(200),
    observaciones TEXT,
    estado ENUM('borrador', 'programado', 'asignado', 'cargando', 'en_transito', 'entregado', 'liquidado', 'anulado') DEFAULT 'borrador',
    fecha_despacho TIMESTAMP NULL,
    fecha_entrega TIMESTAMP NULL,
    creado_por CHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,

    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE SET NULL,
    FOREIGN KEY (orden_cargue_id) REFERENCES ordenes_cargue(id) ON DELETE SET NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (sede_origen_id) REFERENCES sedes_cliente(id) ON DELETE SET NULL,
    FOREIGN KEY (sede_destino_id) REFERENCES sedes_cliente(id) ON DELETE SET NULL,
    FOREIGN KEY (ciudad_origen_id) REFERENCES ciudades(id),
    FOREIGN KEY (ciudad_destino_id) REFERENCES ciudades(id),
    FOREIGN KEY (tipo_operacion_id) REFERENCES tipos_operacion(id),
    FOREIGN KEY (tipo_carga_id) REFERENCES tipos_carga(id),
    FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id) ON DELETE SET NULL,
    FOREIGN KEY (conductor_id) REFERENCES conductores(id) ON DELETE SET NULL,
    FOREIGN KEY (semirremolque_id) REFERENCES semirremolques(id) ON DELETE SET NULL,
    FOREIGN KEY (creado_por) REFERENCES usuarios(id),

    INDEX idx_remesas_consecutivo (consecutivo),
    INDEX idx_remesas_pedido (pedido_id),
    INDEX idx_remesas_cliente (cliente_id),
    INDEX idx_remesas_estado (estado),
    INDEX idx_remesas_agencia (agencia_id),
    INDEX idx_remesas_ruta (ciudad_origen_id, ciudad_destino_id),
    INDEX idx_remesas_fecha (created_at),
    INDEX idx_remesas_vehiculo (vehiculo_id),
    INDEX idx_remesas_conductor (conductor_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6.3 REMESAS_REMISIONES (ítems de carga)
CREATE TABLE remesas_remisiones (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    remesa_id CHAR(36) NOT NULL,
    remision_numero VARCHAR(50),
    cantidad INT NOT NULL,
    clase_empaque_id CHAR(36),
    mercancia_descripcion TEXT,
    peso_bruto_kg DECIMAL(12,2),
    peso_neto_kg DECIMAL(12,2),
    volumen_m3 DECIMAL(10,2),
    orden INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (remesa_id) REFERENCES remesas(id) ON DELETE CASCADE,
    FOREIGN KEY (clase_empaque_id) REFERENCES tipos_empaque(id),
    INDEX idx_remrem_remesa (remesa_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6.4 MANIFIESTOS
CREATE TABLE manifiestos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    ciudad_origen_id CHAR(36) NOT NULL,
    ciudad_destino_id CHAR(36) NOT NULL,
    tipo_despacho_id CHAR(36) NOT NULL,
    vehiculo_id CHAR(36) NOT NULL,
    conductor_id CHAR(36) NOT NULL,
    semirremolque_id CHAR(36),
    ruta_descripcion VARCHAR(500),

    -- Consolidación
    total_remesas INT DEFAULT 0,
    total_peso_kg DECIMAL(14,2) DEFAULT 0,
    total_volumen_m3 DECIMAL(12,2) DEFAULT 0,
    total_valor_declarado DECIMAL(20,2) DEFAULT 0,

    -- Financiero
    total_costos DECIMAL(18,2) DEFAULT 0,
    total_ingresos DECIMAL(18,2) DEFAULT 0,
    total_anticipos DECIMAL(18,2) DEFAULT 0,

    -- Control
    fecha_salida TIMESTAMP NULL,
    fecha_llegada TIMESTAMP NULL,
    kilometros_planificados DECIMAL(10,2),
    kilometros_reales DECIMAL(10,2),
    estado ENUM('borrador', 'consolidado', 'despachado', 'en_ruta', 'completado', 'facturado', 'pagado', 'anulado') DEFAULT 'borrador',

    -- Documentos
    xml_mintransporte_enviado BOOLEAN DEFAULT FALSE,
    xml_mintransporte_respuesta TEXT,

    creado_por CHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,

    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (ciudad_origen_id) REFERENCES ciudades(id),
    FOREIGN KEY (ciudad_destino_id) REFERENCES ciudades(id),
    FOREIGN KEY (tipo_despacho_id) REFERENCES tipos_despacho(id),
    FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id),
    FOREIGN KEY (conductor_id) REFERENCES conductores(id),
    FOREIGN KEY (semirremolque_id) REFERENCES semirremolques(id) ON DELETE SET NULL,
    FOREIGN KEY (creado_por) REFERENCES usuarios(id),

    INDEX idx_manifiestos_consecutivo (consecutivo),
    INDEX idx_manifiestos_estado (estado),
    INDEX idx_manifiestos_agencia (agencia_id),
    INDEX idx_manifiestos_ruta (ciudad_origen_id, ciudad_destino_id),
    INDEX idx_manifiestos_vehiculo (vehiculo_id),
    INDEX idx_manifiestos_fecha (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6.5 MANIFIESTOS_REMESAS (relación muchos a muchos)
CREATE TABLE manifiestos_remesas (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    manifiesto_id CHAR(36) NOT NULL,
    remesa_id CHAR(36) NOT NULL,
    orden INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (manifiesto_id) REFERENCES manifiestos(id) ON DELETE CASCADE,
    FOREIGN KEY (remesa_id) REFERENCES remesas(id) ON DELETE CASCADE,
    UNIQUE KEY uk_manif_remesa (manifiesto_id, remesa_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6.6 CONTROL_TRAFICO (tracking de eventos)
CREATE TABLE control_trafico (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    manifiesto_id CHAR(36) NOT NULL,
    latitud DECIMAL(10,8),
    longitud DECIMAL(11,8),
    ubicacion_descripcion VARCHAR(300),
    evento ENUM('salida', 'llegada', 'escala', 'cargue', 'descargue', 'novedad', 'alerta', 'finalizacion') NOT NULL,
    descripcion TEXT,
    fecha_evento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    registrado_por CHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (manifiesto_id) REFERENCES manifiestos(id) ON DELETE CASCADE,
    FOREIGN KEY (registrado_por) REFERENCES usuarios(id) ON DELETE SET NULL,
    INDEX idx_ct_manifiesto (manifiesto_id),
    INDEX idx_ct_fecha (fecha_evento),
    INDEX idx_ct_evento (evento)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6.7 CARGUES_DESCARGUES
CREATE TABLE cargues_descargues (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    remesa_id CHAR(36) NOT NULL,
    tipo ENUM('cargue', 'descargue') NOT NULL,
    fecha_inicio TIMESTAMP,
    fecha_fin TIMESTAMP,
    lugar VARCHAR(300),
    responsable_nombre VARCHAR(200),
    responsable_documento VARCHAR(30),
    observaciones TEXT,
    foto_url TEXT,
    firma_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (remesa_id) REFERENCES remesas(id) ON DELETE CASCADE,
    INDEX idx_cd_remesa (remesa_id),
    INDEX idx_cd_tipo (tipo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6.8 CUMPLIDOS
CREATE TABLE cumplidos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    remesa_id CHAR(36) NOT NULL,
    manifiesto_id CHAR(36),
    fecha_entrega TIMESTAMP NOT NULL,
    persona_recibe VARCHAR(200) NOT NULL,
    documento_recibe VARCHAR(30),
    firma_url TEXT,
    foto_entrega_url TEXT,
    novedades TEXT,
    estado ENUM('pendiente', 'cumplido', 'devuelto', 'anulado') DEFAULT 'pendiente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (remesa_id) REFERENCES remesas(id),
    FOREIGN KEY (manifiesto_id) REFERENCES manifiestos(id) ON DELETE SET NULL,
    INDEX idx_cumplidos_remesa (remesa_id),
    INDEX idx_cumplidos_estado (estado),
    INDEX idx_cumplidos_fecha (fecha_entrega)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6.9 SERVICIOS_ESPECIALES
CREATE TABLE servicios_especiales (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    remesa_id CHAR(36),
    manifiesto_id CHAR(36),
    codigo VARCHAR(30) NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    valor DECIMAL(18,2) NOT NULL,
    estado ENUM('activo', 'facturado', 'anulado') DEFAULT 'activo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (remesa_id) REFERENCES remesas(id) ON DELETE SET NULL,
    FOREIGN KEY (manifiesto_id) REFERENCES manifiestos(id) ON DELETE SET NULL,
    INDEX idx_svresp_remesa (remesa_id),
    INDEX idx_svresp_manifiesto (manifiesto_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 7. FINANCIERO
-- ============================================================

-- 7.1 ANTICIPOS
CREATE TABLE anticipos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    manifiesto_id CHAR(36) NOT NULL,
    transportador_id CHAR(36) NOT NULL, -- tercero transportador
    valor_solicitado DECIMAL(18,2) NOT NULL,
    valor_aprobado DECIMAL(18,2),
    porcentaje_anticipo DECIMAL(5,2),
    forma_pago_id CHAR(36),
    fecha_pago DATE,
    estado ENUM('solicitado', 'pendiente_aprobacion', 'aprobado', 'desembolsado', 'anulado') DEFAULT 'solicitado',
    solicitado_por CHAR(36),
    aprobado_por CHAR(36),
    motivo_rechazo TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (manifiesto_id) REFERENCES manifiestos(id),
    FOREIGN KEY (transportador_id) REFERENCES terceros(id),
    FOREIGN KEY (forma_pago_id) REFERENCES formas_pago(id),
    FOREIGN KEY (solicitado_por) REFERENCES usuarios(id),
    FOREIGN KEY (aprobado_por) REFERENCES usuarios(id),
    INDEX idx_anticipos_consecutivo (consecutivo),
    INDEX idx_anticipos_manifiesto (manifiesto_id),
    INDEX idx_anticipos_estado (estado),
    INDEX idx_anticipos_transportador (transportador_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7.2 LIQUIDACIONES
CREATE TABLE liquidaciones (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    cumplido_id CHAR(36) NOT NULL,
    remesa_id CHAR(36) NOT NULL,
    manifiesto_id CHAR(36),
    transportador_id CHAR(36) NOT NULL,

    -- Cálculos
    flete_base DECIMAL(18,2) NOT NULL,
    servicios_especiales DECIMAL(18,2) DEFAULT 0,
    sobrecostos DECIMAL(18,2) DEFAULT 0,
    anticipos_descontar DECIMAL(18,2) DEFAULT 0,
    descuentos DECIMAL(18,2) DEFAULT 0,
    retefuente DECIMAL(18,2) DEFAULT 0,
    reteica DECIMAL(18,2) DEFAULT 0,
    reteiva DECIMAL(18,2) DEFAULT 0,
    otros_descuentos DECIMAL(18,2) DEFAULT 0,
    subtotal DECIMAL(18,2) DEFAULT 0,
    total_pagar DECIMAL(18,2) DEFAULT 0,

    -- Control
    kilometros_planificados DECIMAL(10,2),
    kilometros_reales DECIMAL(10,2),
    estado ENUM('borrador', 'pendiente_aprobacion', 'aprobada', 'pagada', 'anulada') DEFAULT 'borrador',
    notas TEXT,
    creado_por CHAR(36),
    aprobado_por CHAR(36),
    fecha_aprobacion TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (cumplido_id) REFERENCES cumplidos(id),
    FOREIGN KEY (remesa_id) REFERENCES remesas(id),
    FOREIGN KEY (manifiesto_id) REFERENCES manifiestos(id) ON DELETE SET NULL,
    FOREIGN KEY (transportador_id) REFERENCES terceros(id),
    FOREIGN KEY (creado_por) REFERENCES usuarios(id),
    FOREIGN KEY (aprobado_por) REFERENCES usuarios(id),
    INDEX idx_liquidaciones_consecutivo (consecutivo),
    INDEX idx_liquidaciones_remesa (remesa_id),
    INDEX idx_liquidaciones_estado (estado),
    INDEX idx_liquidaciones_transportador (transportador_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7.3 FACTURAS
CREATE TABLE facturas (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    cliente_id CHAR(36) NOT NULL,
    fecha_emision DATE NOT NULL,
    fecha_vencimiento DATE NOT NULL,
    dias_credito INT DEFAULT 30,
    subtotal DECIMAL(18,2) DEFAULT 0,
    iva DECIMAL(18,2) DEFAULT 0,
    retefuente DECIMAL(18,2) DEFAULT 0,
    reteica DECIMAL(18,2) DEFAULT 0,
    total DECIMAL(18,2) DEFAULT 0,
    saldo_pendiente DECIMAL(18,2) DEFAULT 0,
    notas TEXT,
    estado ENUM('borrador', 'emitida', 'aprobada', 'enviada', 'pagada', 'conciliada', 'cancelada') DEFAULT 'borrador',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    INDEX idx_facturas_consecutivo (consecutivo),
    INDEX idx_facturas_cliente (cliente_id),
    INDEX idx_facturas_estado (estado),
    INDEX idx_facturas_fecha (fecha_emision),
    INDEX idx_facturas_vencimiento (fecha_vencimiento)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7.4 FACTURAS_DETALLE
CREATE TABLE facturas_detalle (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    factura_id CHAR(36) NOT NULL,
    liquidacion_id CHAR(36),
    concepto VARCHAR(300) NOT NULL,
    cantidad INT DEFAULT 1,
    valor_unitario DECIMAL(18,2) NOT NULL,
    subtotal DECIMAL(18,2) NOT NULL,
    iva DECIMAL(18,2) DEFAULT 0,
    total DECIMAL(18,2) NOT NULL,
    orden INT DEFAULT 0,
    FOREIGN KEY (factura_id) REFERENCES facturas(id) ON DELETE CASCADE,
    FOREIGN KEY (liquidacion_id) REFERENCES liquidaciones(id) ON DELETE SET NULL,
    INDEX idx_factdet_factura (factura_id),
    INDEX idx_factdet_liquidacion (liquidacion_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7.5 NOTAS_CONTABLES
CREATE TABLE notas_contables (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    tipo_nota_id CHAR(36) NOT NULL,
    factura_id CHAR(36),
    cliente_id CHAR(36) NOT NULL,
    fecha DATE NOT NULL,
    concepto TEXT NOT NULL,
    valor DECIMAL(18,2) NOT NULL,
    iva DECIMAL(18,2) DEFAULT 0,
    total DECIMAL(18,2) NOT NULL,
    estado ENUM('borrador', 'pendiente_aprobacion', 'aprobada', 'anulada') DEFAULT 'borrador',
    creado_por CHAR(36),
    aprobado_por CHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (tipo_nota_id) REFERENCES tipos_nota_contable(id),
    FOREIGN KEY (factura_id) REFERENCES facturas(id) ON DELETE SET NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (creado_por) REFERENCES usuarios(id),
    FOREIGN KEY (aprobado_por) REFERENCES usuarios(id),
    INDEX idx_notas_consecutivo (consecutivo),
    INDEX idx_notas_factura (factura_id),
    INDEX idx_notas_estado (estado)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7.6 CONTABILIDAD_MANIFIESTO (rentabilidad)
CREATE TABLE contabilidad_manifiesto (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    manifiesto_id CHAR(36) NOT NULL UNIQUE,
    total_ingresos DECIMAL(18,2) DEFAULT 0,
    total_costos_transporte DECIMAL(18,2) DEFAULT 0,
    total_combustible DECIMAL(18,2) DEFAULT 0,
    total_peajes DECIMAL(18,2) DEFAULT 0,
    total_anticipos DECIMAL(18,2) DEFAULT 0,
    total_comisiones DECIMAL(18,2) DEFAULT 0,
    total_otros_costos DECIMAL(18,2) DEFAULT 0,
    utilidad_bruta DECIMAL(18,2) DEFAULT 0,
    margen_porcentaje DECIMAL(5,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (manifiesto_id) REFERENCES manifiestos(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7.7 PAGOS
CREATE TABLE pagos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    consecutivo VARCHAR(30) NOT NULL,
    tercero_id CHAR(36) NOT NULL, -- quien recibe el pago
    valor DECIMAL(18,2) NOT NULL,
    fecha_pago DATE NOT NULL,
    forma_pago_id CHAR(36) NOT NULL,
    cuenta_bancaria_id CHAR(36),
    referencia VARCHAR(100),
    concepto TEXT,
    estado ENUM('pendiente', 'programado', 'pagado', 'conciliado', 'anulado') DEFAULT 'pendiente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (tercero_id) REFERENCES terceros(id),
    FOREIGN KEY (forma_pago_id) REFERENCES formas_pago(id),
    FOREIGN KEY (cuenta_bancaria_id) REFERENCES cuentas_bancarias(id) ON DELETE SET NULL,
    INDEX idx_pagos_tercero (tercero_id),
    INDEX idx_pagos_estado (estado),
    INDEX idx_pagos_fecha (fecha_pago)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7.8 PAGOS_DETALLE (asociación con documentos pagados)
CREATE TABLE pagos_detalle (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    pago_id CHAR(36) NOT NULL,
    documento_tipo ENUM('liquidacion', 'factura', 'anticipo', 'nota_contable') NOT NULL,
    documento_id CHAR(36) NOT NULL,
    valor_aplicado DECIMAL(18,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pago_id) REFERENCES pagos(id) ON DELETE CASCADE,
    INDEX idx_pagdet_pago (pago_id),
    INDEX idx_pagdet_documento (documento_tipo, documento_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 8. SEGUROS
-- ============================================================
CREATE TABLE seguros (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    remesa_id CHAR(36) NOT NULL,
    tomador VARCHAR(300) NOT NULL,
    aseguradora VARCHAR(200) NOT NULL,
    poliza_numero VARCHAR(50) NOT NULL,
    fecha_expedicion DATE,
    fecha_vencimiento DATE NOT NULL,
    valor_asegurado DECIMAL(18,2),
    cobertura VARCHAR(500),
    estado ENUM('activo', 'vencido', 'reclamado', 'anulado') DEFAULT 'activo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (remesa_id) REFERENCES remesas(id),
    INDEX idx_seguros_remesa (remesa_id),
    INDEX idx_seguros_poliza (poliza_numero),
    INDEX idx_seguros_vencimiento (fecha_vencimiento)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 9. INTEGRACIONES
-- ============================================================

-- 9.1 MINTRANSPORTE_LOG (historial de envíos)
CREATE TABLE mintransporte_log (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    manifiesto_id CHAR(36) NOT NULL,
    tipo ENUM('envio', 'consulta', 'validacion') NOT NULL,
    xml_enviado TEXT,
    xml_respuesta TEXT,
    estado ENUM('exitoso', 'fallido', 'pendiente') NOT NULL,
    codigo_error VARCHAR(100),
    mensaje_error TEXT,
    intentos INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (manifiesto_id) REFERENCES manifiestos(id) ON DELETE CASCADE,
    INDEX idx_mt_manifiesto (manifiesto_id),
    INDEX idx_mt_estado (estado),
    INDEX idx_mt_fecha (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9.2 GESTION_DOCUMENTAL (documentos electrónicos)
CREATE TABLE gestion_documental (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    entidad_tipo ENUM('cliente', 'conductor', 'vehiculo', 'remesa', 'manifiesto', 'factura', 'cumplido', 'general') NOT NULL,
    entidad_id CHAR(36),
    tipo_documento VARCHAR(50) NOT NULL,
    nombre_archivo VARCHAR(255) NOT NULL,
    archivo_url TEXT NOT NULL,
    tamano_bytes BIGINT,
    mime_type VARCHAR(100),
    version INT DEFAULT 1,
    metadatos JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    INDEX idx_gd_entidad (entidad_tipo, entidad_id),
    INDEX idx_gd_tipo (tipo_documento),
    INDEX idx_gd_agencia (agencia_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 10. CONFIGURACION
-- ============================================================

-- 10.1 PARAMETROS_SISTEMA
CREATE TABLE parametros_sistema (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36),
    codigo VARCHAR(50) NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    valor TEXT NOT NULL,
    tipo_dato ENUM('texto', 'numero', 'booleano', 'json') DEFAULT 'texto',
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id) ON DELETE CASCADE,
    UNIQUE KEY uk_param_agencia (agencia_id, codigo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10.2 CONSECUTIVOS (numeración por módulo)
CREATE TABLE consecutivos (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    agencia_id CHAR(36) NOT NULL,
    modulo VARCHAR(50) NOT NULL,
    prefijo VARCHAR(10) NOT NULL,
    anio INT NOT NULL,
    ultimo_numero INT DEFAULT 0,
    longitud INT DEFAULT 6,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    UNIQUE KEY uk_consecutivo (agencia_id, modulo, anio)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- FUNCTIONS
-- ============================================================

DELIMITER //

-- Generar consecutivo automático
CREATE FUNCTION generar_consecutivo(
    p_agencia_id CHAR(36),
    p_modulo VARCHAR(50),
    p_anio INT
) RETURNS VARCHAR(30)
DETERMINISTIC
BEGIN
    DECLARE v_prefijo VARCHAR(10);
    DECLARE v_ultimo INT;
    DECLARE v_longitud INT;
    DECLARE v_consecutivo VARCHAR(30);

    SELECT prefijo, ultimo_numero, longitud
    INTO v_prefijo, v_ultimo, v_longitud
    FROM consecutivos
    WHERE agencia_id = p_agencia_id AND modulo = p_modulo AND anio = p_anio
    FOR UPDATE;

    SET v_ultimo = v_ultimo + 1;

    UPDATE consecutivos
    SET ultimo_numero = v_ultimo
    WHERE agencia_id = p_agencia_id AND modulo = p_modulo AND anio = p_anio;

    SET v_consecutivo = CONCAT(
        v_prefijo, '-',
        p_anio, '-',
        LPAD(v_ultimo, v_longitud, '0')
    );

    RETURN v_consecutivo;
END//

DELIMITER ;

-- ============================================================
-- TRIGGERS
-- ============================================================

DELIMITER //

-- Trigger auditoría para usuarios
CREATE TRIGGER trg_auditoria_usuarios_insert
AFTER INSERT ON usuarios
FOR EACH ROW
BEGIN
    INSERT INTO auditoria (usuario_id, tabla_afectada, registro_id, accion, datos_nuevos)
    VALUES (NEW.id, 'usuarios', NEW.id, 'INSERT',
        JSON_OBJECT('email', NEW.email, 'nombre', NEW.nombre, 'rol_id', NEW.rol_id));
END//

CREATE TRIGGER trg_auditoria_usuarios_update
AFTER UPDATE ON usuarios
FOR EACH ROW
BEGIN
    INSERT INTO auditoria (usuario_id, tabla_afectada, registro_id, accion, datos_anteriores, datos_nuevos)
    VALUES (NEW.id, 'usuarios', NEW.id, 'UPDATE',
        JSON_OBJECT('email', OLD.email, 'activo', OLD.activo),
        JSON_OBJECT('email', NEW.email, 'activo', NEW.activo));
END//

-- Trigger crear consecutivo inicial para nuevas agencias
CREATE TRIGGER trg_crear_consecutivos_agencia
AFTER INSERT ON agencias
FOR EACH ROW
BEGIN
    INSERT INTO consecutivos (agencia_id, modulo, prefijo, anio, ultimo_numero, longitud) VALUES
    (NEW.id, 'cotizaciones', 'COT', YEAR(CURDATE()), 0, 6),
    (NEW.id, 'pedidos', 'PED', YEAR(CURDATE()), 0, 6),
    (NEW.id, 'ordenes_cargue', 'OC', YEAR(CURDATE()), 0, 6),
    (NEW.id, 'remesas', 'REM', YEAR(CURDATE()), 0, 6),
    (NEW.id, 'manifiestos', 'MF', YEAR(CURDATE()), 0, 6),
    (NEW.id, 'anticipos', 'ANT', YEAR(CURDATE()), 0, 6),
    (NEW.id, 'liquidaciones', 'LIQ', YEAR(CURDATE()), 0, 6),
    (NEW.id, 'facturas', 'FAC', YEAR(CURDATE()), 0, 6),
    (NEW.id, 'notas_contables', 'NC', YEAR(CURDATE()), 0, 6),
    (NEW.id, 'pagos', 'PAG', YEAR(CURDATE()), 0, 6);
END//

DELIMITER ;

-- ============================================================
-- VIEWS
-- ============================================================

-- Vista: Dashboard de remesas activas
CREATE VIEW v_remesas_activas AS
SELECT
    r.id,
    r.consecutivo,
    r.estado,
    c.nombre_completo AS cliente,
    co.nombre AS ciudad_origen,
    cd.nombre AS ciudad_destino,
    r.created_at,
    r.fecha_despacho,
    r.fecha_entrega,
    v.placa AS vehiculo_placa,
    cond.nombre_completo AS conductor
FROM remesas r
JOIN clientes cl ON r.cliente_id = cl.id
JOIN terceros c ON cl.tercero_id = c.id
JOIN ciudades co ON r.ciudad_origen_id = co.id
JOIN ciudades cd ON r.ciudad_destino_id = cd.id
LEFT JOIN vehiculos v ON r.vehiculo_id = v.id
LEFT JOIN conductores cond ON r.conductor_id = cond.id
LEFT JOIN terceros tcond ON cond.tercero_id = tcond.id
WHERE r.deleted_at IS NULL
AND r.estado IN ('programado', 'asignado', 'cargando', 'en_transito');

-- Vista: KPIs operativos
CREATE VIEW v_kpi_operativos AS
SELECT
    COUNT(DISTINCT CASE WHEN r.estado = 'en_transito' THEN r.id END) AS viajes_activos,
    COUNT(DISTINCT CASE WHEN r.estado IN ('programado', 'asignado') THEN r.id END) AS pendientes_despacho,
    COUNT(DISTINCT CASE WHEN r.estado = 'entregado' AND r.fecha_entrega >= CURDATE() THEN r.id END) AS entregas_hoy,
    COUNT(DISTINCT CASE WHEN r.estado = 'anulado' AND DATE(r.updated_at) = CURDATE() THEN r.id END) AS anulaciones_hoy,
    COUNT(DISTINCT v.id) AS vehiculos_activos
FROM remesas r
CROSS JOIN vehiculos v
WHERE r.deleted_at IS NULL
AND v.deleted_at IS NULL
AND v.activo = 1;

SET FOREIGN_KEY_CHECKS = 1;
