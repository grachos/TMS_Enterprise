# TMS Enterprise - Diagrama Entidad-Relación

## Versión 1.0.0 | 82 tablas | MySQL 8.0+

---

## 1. Diagrama ER Principal (Mermaid)

### 1.1 Core - Seguridad y Agencias

```mermaid
erDiagram
    agencias ||--o{ usuarios : tiene
    agencias ||--o{ parametros_sistema : configura
    agencias ||--o{ consecutivos : numeracion
    
    roles ||--o{ usuarios : asigna
    roles ||--o{ roles_permisos : contiene
    permisos ||--o{ roles_permisos : asignado_a
    modulos ||--o{ permisos : contiene
    acciones ||--o{ permisos : define
    
    usuarios ||--o{ auditoria : registra
    usuarios ||--o{ sesiones : tiene
    usuarios ||--o{ usuarios_permisos_especiales : permisos_extra
    
    usuarios {
        char36 id PK
        char36 agencia_id FK
        char36 email UK
        varchar password
        varchar nombre
        varchar apellido
        char36 rol_id FK
        boolean two_factor_enabled
        timestamp ultimo_acceso
    }
    
    agencias {
        char36 id PK
        varchar codigo UK
        varchar nombre
        varchar nit UK
        boolean activo
    }
    
    roles {
        char36 id PK
        varchar codigo UK
        varchar nombre
        int nivel
    }
```

### 1.2 Maestros - Catálogos

```mermaid
erDiagram
    paises ||--o{ departamentos : contiene
    departamentos ||--o{ ciudades : contiene
    
    tipos_documento_identidad ||--o{ terceros : identifica
    
    tipos_vehiculo ||--o{ vehiculos : clasifica
    tipos_vehiculo ||--o{ tarifas : aplica
    
    tipos_carga ||--o{ remesas : clasifica
    tipos_carga ||--o{ tarifas : aplica
    
    tipos_empaque ||--o{ remesas_remisiones : empaque
    
    unidades_medida ||--o{ remesas_remisiones : medida
    
    tipos_servicio ||--o{ cotizaciones : servicio
    tipos_servicio ||--o{ pedidos : servicio
    tipos_servicio ||--o{ remesas : servicio
    
    tipos_operacion ||--o{ cotizaciones : operacion
    tipos_operacion ||--o{ pedidos : operacion
    tipos_operacion ||--o{ remesas : operacion
    
    tipos_despacho ||--o{ manifiestos : tipo
    
    ciudades {
        char36 id PK
        char36 departamento_id FK
        varchar codigo
        varchar nombre
    }
```

### 1.3 Terceros - Clientes, Conductores, Propietarios

```mermaid
erDiagram
    terceros ||--|| clientes : es_cliente
    terceros ||--|| conductores : es_conductor
    terceros ||--|| propietarios : es_propietario
    terceros ||--o{ cuentas_bancarias : tiene_cuentas
    
    clientes ||--o{ sedes_cliente : tiene_sedes
    clientes ||--o{ comisiones_cliente : tiene_comisiones
    clientes ||--o{ cotizaciones : solicita
    clientes ||--o{ pedidos : ordena
    clientes ||--o{ remesas : recibe
    clientes ||--o{ facturas : recibe_facturas
    
    conductores ||--o{ remesas : asignado
    conductores ||--o{ manifiestos : conduce
    
    propietarios ||--o{ vehiculos : posee
    propietarios ||--o{ semirremolques : posee
    
    bancos ||--o{ cuentas_bancarias : banco
    tipos_cuenta_banco ||--o{ cuentas_bancarias : tipo
    
    terceros {
        char36 id PK
        char36 agencia_id FK
        enum tipo_persona
        char36 tipo_documento_id FK
        varchar numero_documento
        varchar nombre_completo
        char36 ciudad_id FK
        varchar email
    }
    
    clientes {
        char36 id PK
        char36 tercero_id FK
        varchar codigo_cliente
        int dias_credito
        decimal limite_credito
    }
```

### 1.4 Vehículos y Semirremolques

```mermaid
erDiagram
    vehiculos ||--o{ documentos_vehiculo : documentos
    vehiculos ||--o{ remesas : asignado
    vehiculos ||--o{ manifiestos : asignado
    
    semirremolques ||--o{ remesas : asignado
    semirremolques ||--o{ manifiestos : asignado
    
    propietarios ||--o{ vehiculos : propietario
    propietarios ||--o{ semirremolques : propietario
    
    vehiculos {
        char36 id PK
        char36 agencia_id FK
        char36 propietario_id FK
        char36 tipo_vehiculo_id FK
        varchar placa UK
        varchar marca
        int modelo
        decimal capacidad_carga_kg
        date soat_vigencia
        date rtm_vigencia
        boolean activo
    }
    
    semirremolques {
        char36 id PK
        char36 agencia_id FK
        varchar placa UK
        decimal capacidad_carga_kg
    }
```

### 1.5 Comercial - Tarifas, Cotizaciones, Pedidos

```mermaid
erDiagram
    tarifas ||--o{ pedidos_tarifas : usada_en
    tarifas_especiales ||--o{ pedidos_tarifas : usada_en
    
    tarifas {
        char36 id PK
        char36 agencia_id FK
        char36 ciudad_origen_id FK
        char36 ciudad_destino_id FK
        char36 tipo_vehiculo_id FK
        decimal valor_flete
        decimal porcentaje_anticipo
        date vigencia_desde
        date vigencia_hasta
        boolean activo
    }
    
    tarifas_especiales ||--o{ clientes : pertenece
    
    tarifas_especiales {
        char36 id PK
        char36 cliente_id FK
        char36 ciudad_origen_id FK
        char36 ciudad_destino_id FK
        decimal valor_flete
        date vigencia_desde
    }
    
    cotizaciones ||--o{ cotizaciones_detalle : contiene
    
    cotizaciones {
        char36 id PK
        char36 agencia_id FK
        varchar consecutivo
        char36 cliente_id FK
        decimal total
        enum estado
    }
    
    pedidos ||--o{ pedidos_tarifas : tiene_tarifa
    pedidos ||--o{ ordenes_cargue : genera
    pedidos ||--o{ remesas : contiene
    
    pedidos {
        char36 id PK
        char36 agencia_id FK
        varchar consecutivo
        char36 cliente_id FK
        char36 cotizacion_id FK
        enum estado
        decimal total
    }
```

### 1.6 Operativo - Remesas, Manifiestos, Tracking

```mermaid
erDiagram
    ordenes_cargue ||--o{ remesas : autoriza
    
    remesas ||--o{ remesas_remisiones : contiene_items
    remesas ||--o{ cumplidos : finaliza
    remesas ||--o{ seguros : asegurada
    remesas ||--o{ servicios_especiales : tiene
    remesas ||--o{ cargues_descargues : eventos
    remesas ||--o{ liquidaciones : liquidada
    
    manifiestos ||--o{ manifiestos_remesas : consolida
    manifiestos ||--o{ control_trafico : eventos
    manifiestos ||--o{ anticipos : anticipos
    manifiestos ||--o{ contabilidad_manifiesto : rentabilidad
    manifiestos ||--o{ mintransporte_log : envios_xml
    
    remesas ||--o{ manifiestos_remesas : consolidada_en
    
    remesas {
        char36 id PK
        char36 agencia_id FK
        varchar consecutivo
        char36 cliente_id FK
        char36 ciudad_origen_id FK
        char36 ciudad_destino_id FK
        varchar remitente_nombre
        varchar destinatario_nombre
        decimal peso_bruto_kg
        decimal valor_declarado
        char36 vehiculo_id FK
        char36 conductor_id FK
        enum estado
        timestamp fecha_despacho
        timestamp fecha_entrega
    }
    
    manifiestos {
        char36 id PK
        char36 agencia_id FK
        varchar consecutivo
        char36 ciudad_origen_id FK
        char36 ciudad_destino_id FK
        char36 tipo_despacho_id FK
        char36 vehiculo_id FK
        char36 conductor_id FK
        int total_remesas
        decimal total_peso_kg
        decimal total_ingresos
        decimal total_costos
        enum estado
    }
    
    cumplidos {
        char36 id PK
        char36 remesa_id FK
        timestamp fecha_entrega
        varchar persona_recibe
        enum estado
    }
```

### 1.7 Financiero - Anticipos, Liquidaciones, Facturación, Pagos

```mermaid
erDiagram
    anticipos ||--o{ manifiestos : asociado
    anticipos ||--o{ liquidaciones : descontado_en
    
    cumplidos ||--o{ liquidaciones : inicia
    
    liquidaciones ||--o{ facturas_detalle : incluida_en
    
    facturas ||--o{ facturas_detalle : contiene
    facturas ||--o{ notas_contables : ajustada_por
    facturas ||--o{ pagos_detalle : pagada_en
    
    pagos ||--o{ pagos_detalle : contiene
    
    anticipos {
        char36 id PK
        char36 manifiesto_id FK
        char36 transportador_id FK
        decimal valor_solicitado
        decimal valor_aprobado
        enum estado
    }
    
    liquidaciones {
        char36 id PK
        char36 cumplido_id FK
        char36 remesa_id FK
        char36 transportador_id FK
        decimal flete_base
        decimal anticipos_descontar
        decimal total_pagar
        enum estado
    }
    
    facturas {
        char36 id PK
        char36 agencia_id FK
        varchar consecutivo
        char36 cliente_id FK
        date fecha_emision
        decimal total
        decimal saldo_pendiente
        enum estado
    }
    
    pagos {
        char36 id PK
        varchar consecutivo
        char36 tercero_id FK
        decimal valor
        date fecha_pago
        enum estado
    }
```

### 1.8 Gestión Documental e Integraciones

```mermaid
erDiagram
    gestion_documental ||--o{ clientes : documentos
    gestion_documental ||--o{ conductores : documentos
    gestion_documental ||--o{ vehiculos : documentos
    gestion_documental ||--o{ remesas : documentos
    gestion_documental ||--o{ manifiestos : documentos
    gestion_documental ||--o{ facturas : documentos
    
    mintransporte_log ||--o{ manifiestos : registros_xml
```

---

## 2. Resumen de Tablas

| # | Esquema | Tablas | Descripción |
|---|---------|--------|-------------|
| 1 | Core | 10 | agencias, usuarios, roles, permisos, auditoria, sesiones, modulos, acciones, roles_permisos, usuarios_permisos_especiales |
| 2 | Catálogos | 16 | paises, departamentos, ciudades, tipos_documento_identidad, tipos_vehiculo, tipos_carga, tipos_empaque, unidades_medida, tipos_servicio, tipos_operacion, causales_anulacion, bancos, tipos_cuenta_banco, formas_pago, tipos_despacho, tipos_nota_contable |
| 3 | Maestros | 7 | terceros, clientes, sedes_cliente, comisiones_cliente, conductores, propietarios, cuentas_bancarias |
| 4 | Vehículos | 3 | vehiculos, semirremolques, documentos_vehiculo |
| 5 | Comercial | 6 | tarifas, tarifas_especiales, cotizaciones, cotizaciones_detalle, pedidos, pedidos_tarifas |
| 6 | Operativo | 9 | ordenes_cargue, remesas, remesas_remisiones, manifiestos, manifiestos_remesas, control_trafico, cargues_descargues, cumplidos, servicios_especiales |
| 7 | Financiero | 8 | anticipos, liquidaciones, facturas, facturas_detalle, notas_contables, contabilidad_manifiesto, pagos, pagos_detalle |
| 8 | Seguros | 1 | seguros |
| 9 | Integraciones | 2 | mintransporte_log, gestion_documental |
| 10 | Configuración | 2 | parametros_sistema, consecutivos |
| | **Total** | **64** | + vistas, funciones, triggers |

---

## 3. Convenciones de Nomenclatura

| Elemento | Convención | Ejemplo |
|----------|-----------|---------|
| Tablas | snake_plural | remesas, tipos_vehiculo |
| Columnas | snake_case | fecha_vencimiento, valor_flete |
| PK | id (CHAR(36) UUID) | id |
| FK | tabla_id | cliente_id, ciudad_origen_id |
| Índices | idx_tabla_columna | idx_remesas_estado |
| UK | uk_tabla_columna | uk_manif_remesa |
| Triggers | trg_accion_tabla | trg_auditoria_usuarios_insert |
| Vistas | v_nombre | v_remesas_activas |
| Funciones | verbo_nombre | generar_consecutivo |

---

## 4. Tipos de Datos

| Tipo MySQL | Uso |
|------------|-----|
| CHAR(36) | UUIDs (PK, FK) |
| VARCHAR(30-300) | Textos cortos y medios |
| TEXT | Textos largos |
| JSON | Datos flexibles, auditoría |
| DECIMAL(18,2) | Valores monetarios |
| DECIMAL(10,8) / (11,8) | Latitud / Longitud |
| DECIMAL(5,2) | Porcentajes |
| INT | Conteos, años |
| BIGINT | IDs de tablas de alto volumen |
| BOOLEAN | Flags |
| ENUM | Estados fijos |
| DATE | Fechas sin hora |
| TIMESTAMP | Fechas con hora |

---

## 5. Relaciones Clave

| Relación | Tipo | Descripción |
|----------|------|-------------|
| agencias → usuarios | 1:N | Una agencia tiene muchos usuarios |
| terceros → clientes | 1:1 | Todo cliente es un tercero |
| clientes → remesas | 1:N | Un cliente puede tener muchas remesas |
| pedidos → remesas | 1:N | Un pedido puede generar múltiples remesas |
| remesas → manifiestos | N:M | Muchas remesas se consolidan en un manifiesto |
| manifiestos → control_trafico | 1:N | Un manifiesto tiene muchos eventos de tracking |
| cumplidos → liquidaciones | 1:1 | Cada cumplido genera una liquidación |
| liquidaciones → facturas_detalle | N:1 | Varias liquidaciones en una factura |
| facturas → pagos_detalle | 1:N | Una factura puede recibir múltiples pagos parciales |

---

## 6. Índices Recomendados

### Tablas de Alto Volumen (>100K registros esperados)

```sql
-- remesas: índice compuesto para búsqueda por rango de fechas y estado
CREATE INDEX idx_remesas_busqueda ON remesas(agencia_id, estado, created_at DESC);

-- control_trafico: índice para timeline por manifiesto
CREATE INDEX idx_ct_timeline ON control_trafico(manifiesto_id, fecha_evento);

-- auditoria: índice para búsqueda por rango de fechas
CREATE INDEX idx_auditoria_fecha_accion ON auditoria(created_at, accion);

-- facturas: índice para estado de cartera
CREATE INDEX idx_facturas_cartera ON facturas(cliente_id, estado, fecha_vencimiento);
```

### Tablas de Referencia Frecuente

```sql
-- Búsqueda de terceros por documento
CREATE INDEX idx_terceros_busqueda ON terceros(tipo_documento_id, numero_documento);

-- Búsqueda de tarifas por ruta
CREATE INDEX idx_tarifas_ruta_tipo ON tarifas(ciudad_origen_id, ciudad_destino_id, tipo_vehiculo_id);
```
