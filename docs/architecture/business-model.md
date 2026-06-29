# TMS Enterprise - Modelo de Negocio

## Versión 1.0.0 | Junio 2026

---

## Índice

1. [Proceso Comercial](#1-proceso-comercial)
2. [Proceso Operativo](#2-proceso-operativo)
3. [Proceso Financiero](#3-proceso-financiero)
4. [Proceso Documental](#4-proceso-documental)
5. [Proceso de Transporte](#5-proceso-de-transporte)
6. [Proceso Administrativo](#6-proceso-administrativo)
7. [Proceso de Liquidación](#7-proceso-de-liquidación)
8. [Proceso de Facturación](#8-proceso-de-facturación)
9. [Casos de Uso por Módulo](#9-casos-de-uso-por-módulo)
10. [Historias de Usuario](#10-historias-de-usuario)
11. [Matriz RBAC](#11-matriz-rbac)
12. [Reglas de Negocio](#12-reglas-de-negocio)

---

## 1. Proceso Comercial

### 1.1 Flujo Comercial

```mermaid
sequenceDiagram
    participant C as Cliente
    participant V as Comercial
    participant S as Sistema
    
    C->>V: Solicita cotización
    V->>S: Consulta tarifas base
    V->>S: Crea cotización
    V->>S: Envía cotización a cliente
    C->>V: Aprueba cotización
    V->>S: Aprueba cotización
    S->>S: Genera pedido automáticamente
    V->>S: Asigna tarifa de pedido
    C->>V: Confirma pedido
    V->>S: Cierra negocio
```

### 1.2 Módulos Comerciales

#### 1.2.1 Tarifas (Rate Management)
**Propósito**: Definir la tabla de fletes general que servirá como base para cotizaciones y pedidos.

**Tipos de Tarifa**:
- Por origen-destino (ruta)
- Por tipo de vehículo
- Por tipo de carga (peligrosa, refrigerada, general)
- Por kilómetro recorrido
- Por peso/volumen
- Tarifa plana

**Reglas de Negocio**:
- Una tarifa pertenece a una agencia
- Las tarifas tienen vigencia (fecha inicio - fecha fin)
- Se puede modificar el porcentaje de anticipo por tarifa
- Las tarifas pueden tener sobrecostos por servicios especiales
- Histórico de cambios de tarifa obligatorio

**Atributos Clave**:
- Origen, destino, tipo vehículo, tipo carga
- Valor flete, km recorridos, peajes
- % anticipo, % comisión
- Vigencia, estado (activo/inactivo)

#### 1.2.2 Tarifa Especial
**Propósito**: Precios personalizados por cliente, que sobreescriben las tarifas generales.

**Reglas de Negocio**:
- Una tarifa especial siempre está asociada a un cliente
- Prioridad sobre tarifa general
- Puede tener condiciones especiales (volumen mínimo, exclusividad)
- Configuración de markup/markdown sobre tarifa base

#### 1.2.3 Cotizaciones
**Propósito**: Documento comercial que formaliza una oferta de servicio al cliente.

**Estados**: Borrador → Enviada → Aprobada → Vencida → Anulada

**Reglas de Negocio**:
- Una cotización expira después de N días (configurable)
- Requiere aprobación del comercial senior si > $X
- Al aprobarse, genera automáticamente un pedido
- Se puede anular solo si no tiene pedido asociado

#### 1.2.4 Negocios
**Propósito**: Registro de acuerdos comerciales cerrados con clientes.

**Reglas de Negocio**:
- Un negocio se crea cuando se cierra un trato
- Puede agrupar múltiples pedidos
- Permite tracking de rentabilidad por negocio

#### 1.2.5 Pedidos
**Propósito**: Orden de servicio que formaliza la solicitud de transporte.

**Estados**: Borrador → Pendiente Aprobación → Aprobado → En Ejecución → Completado → Cerrado → Anulado

**Reglas de Negocio**:
- Un pedido requiere al menos una remesa para ejecutarse
- Puede tener múltiples remesas (despachos parciales)
- Tiene tarifa de pedido específica (hereda de tarifa o personalizada)
- Requiere aprobación antes de pasar a operaciones
- No se puede anular si tiene remesas en tránsito

#### 1.2.6 Semimasivo
**Propósito**: Carga masiva de pedidos para clientes de alto volumen.

**Reglas de Negocio**:
- Validación de datos masivos (formato CSV/Excel)
- Procesamiento en lote con validación asíncrona
- Notificación de errores por lote

---

## 2. Proceso Operativo

### 2.1 Flujo Operativo

```mermaid
stateDiagram-v2
    [*] --> OrdenCargue
    OrdenCargue --> Remesa: Autorizado
    Remesa --> Manifiesto: Consolidado
    Manifiesto --> ControlTrafico: Despachado
    ControlTrafico --> Cumplido: Entregado
    Cumplido --> [*]: Finalizado
    
    OrdenCargue --> Anulado
    Remesa --> Anulado
    Manifiesto --> Anulado
```

### 2.2 Módulos Operativos

#### 2.2.1 Orden de Cargue
**Propósito**: Documento que autoriza y programa la carga de mercancía.

**Estados**: Pendiente → Autorizada → En Carga → Cargada → Anulada

**Reglas de Negocio**:
- Se genera a partir de un pedido aprobado
- Define ventana de carga (fecha/hora)
- Asigna bodega o muelle de carga
- Requiere verificar disponibilidad del vehículo

#### 2.2.2 Remesas (Guías / Waybills)
**Propósito**: Documento primario del envío individual.

**Estados**: 
```
Borrador → Programado → Asignado → Cargando → En Tránsito → Entregado → Liquidado
    ↓          ↓          ↓          ↓           ↓
 Anulado    Anulado    Anulado     Anulado     Anulado
```

**Reglas de Negocio**:
- Tiene datos de origen y destino con geo-coordenadas
- Captura información del remitente y destinatario (RUT, teléfono, dirección)
- Registra detalle de carga: producto, empaque, peso bruto/neto, volumen
- Asocia póliza de seguro de transporte
- Requiere datos del vehículo y conductor asignado
- Puede tener múltiples ítems de carga (remisiones)
- Valor declarado obligatorio para seguro
- Sello y precintos de seguridad

**Campos del Formulario** (derivado de AVANSAT):
```
Remesa No. | Fecha | Agencia | Orden Servicio
Cliente | Sede | Tipo Operación | Código Empaque
Origen/Destino:
  - Ciudad Origen | Ciudad Destino
  - Remitente: Nombre, Dir, Doc, Tel, Cel, GPS, Cita Cargue, Horas
  - Destinatario: Nombre, Dir, Doc, Tel, Cel, GPS, Cita Descargue, Horas
Producto:
  - Naturaleza | Empaque | Unidad Medida
  - Remisiones: #, Cant, Clase, Mercancía, Peso Bruto/Neto, Volumen
Póliza: Tomador | Aseguradora | Póliza No. | Vencimiento
Info Adicional: Vehículo | Conductor | VR Declarado | Solicitud Seguro | Sellos | Observaciones
```

#### 2.2.3 Manifiestos
**Propósito**: Documento que consolida múltiples remesas en un despacho.

**Estados**: Borrador → Consolidado → Despachado → En Ruta → Completado → Facturado → Pagado → Anulado

**Tipos de Despacho**: Nacional, Urbano, Redondo

**Reglas de Negocio**:
- Requiere seleccionar ciudad origen, destino y tipo de despacho
- Consolida remesas con mismo origen-destino
- Asigna vehículo y conductor principal
- Calcula pesos y volúmenes consolidados
- Incluye datos financieros: costos, ingresos, anticipos
- Genera XML para MinTransporte
- Soporta despachos parciales
- Requiere documentos reglamentarios (SOAT, Revisión Técnico Mecánica)

#### 2.2.4 Control de Tráfico
**Propósito**: Monitoreo en tiempo real de los viajes en ejecución.

**Funcionalidades**:
- Mapa con posición de vehículos (Leaflet + GPS)
- Timeline del viaje con eventos
- Alertas de desviación de ruta
- Comunicación conductores (chat integrado)
- Registro de novedades
- ETAs dinámicos

**Reglas de Negocio**:
- Actualización de posición cada 30 segundos (vía GPS telemática)
- Alerta si desviación > 5km de ruta planificada
- Tiempo de conducción continuo máximo permitido
- Cambio de estado solo autorizado por roles específicos

#### 2.2.5 Cargues y Descargues
**Propósito**: Registro de eventos de carga y descarga.

**Reglas de Negocio**:
- Registro fotográfico obligatorio
- Firma digital del transportador
- Verificación de cantidad vs remisión
- Novedades de carga (averías, faltantes, sobrantes)

#### 2.2.6 Cumplidos (Delivery Confirmation)
**Propósito**: Confirmación formal de entrega de mercancía.

**Estados**: Pendiente → Cumplido → Devuelto → Anulado

**Reglas de Negocio**:
- Requiere firma del destinatario (digital o escaneada)
- Registro fotográfico de entrega
- Descarga documentos de soporte (PDF, imágenes)
- Al cumplirse, activa proceso de liquidación
- Si hay devolución, genera nota de devolución

#### 2.2.7 Servicios Especiales
**Propósito**: Servicios adicionales no estándar.

**Ejemplos**:
- Carga peligrosa (sobrecosto)
- Refrigeración
- Seguro adicional
- Almacenamiento temporal
- Cross-docking
- Entrega nocturna
- Express

---

## 3. Proceso Financiero

### 3.1 Flujo Financiero

```mermaid
sequenceDiagram
    participant O as Operaciones
    participant T as Tesorería
    participant C as Contabilidad
    participant F as Facturación
    
    O->>T: Solicita anticipo provisto
    T->>O: Aprueba anticipo
    O->>C: Envía cumplido + soportes
    C->>C: Calcula liquidación
    C->>F: Envía liquidación aprobada
    F->>C: Genera factura
    C->>C: Registra nota contable si aplica
    T->>T: Procesa pago a transportador
    C->>C: Contabiliza rentabilidad
```

### 3.2 Módulos Financieros

#### 3.2.1 Anticipos
**Propósito**: Adelantos de dinero a transportadores antes del viaje.

**Estados**: Solicitud → Pendiente Aprobación → Aprobado → Desembolsado → Anulado

**Reglas de Negocio**:
- El porcentaje de anticipo se define en la tarifa
- Requiere aprobación de tesorería
- Se descuenta en la liquidación final
- Límite máximo por transportador según riesgo
- Soporta múltiples anticipos por viaje
- Registro contable automático

#### 3.2.2 Liquidaciones
**Propósito**: Cálculo final del flete a pagar al transportador.

**Estados**: Borrador → Pendiente Aprobación → Aprobada → Pagada → Anulada

**Reglas de Negocio**:
- Se inicia cuando el cumplido es registrado
- Calcula: Flete Base + Servicios Especiales - Anticipos - Descuentos
- Valida kilómetros reales vs planificados
- Aplica tarifas acordadas
- Genera comprobante de liquidación
- Al aprobarse, pasa a facturación

#### 3.2.3 Facturación
**Propósito**: Facturación a clientes por servicios prestados.

**Estados**: Borrador → Emitida → Aprobada → Enviada → Pagada → Conciliada → Cancelada

**Reglas de Negocio**:
- Se genera automáticamente al liquidar
- Agrupa múltiples liquidaciones en una factura
- Soporta periodicidad (semanal, quincenal, mensual)
- Configuración de días de crédito por cliente
- Integración con SIIGO (exportación contable)
- Notas crédito/débito
- Retención en la fuente (según configuración)

#### 3.2.4 Notas Contables
**Propósito**: Ajustes contables (débito/crédito).

**Tipos**: Nota Débito, Nota Crédito

**Reglas de Negocio**:
- Asociada a una factura o liquidación
- Requiere justificación documentada
- Aprobación de contabilidad
- Afecta saldos de factura

#### 3.2.5 Contabilidad por Manifiesto
**Propósito**: Cálculo de rentabilidad por despacho.

**Fórmula**: Utilidad = Ingresos - (Costos Transporte + Combustible + Peajes + Anticipos + Comisiones)

**Reglas de Negocio**:
- Costos asociados automáticamente por manifiesto
- Ingresos desde facturación
- Márgenes de rentabilidad configurables
- Reportes por ruta, cliente, transportador

#### 3.2.6 Pagos
**Propósito**: Gestión de pagos a transportadores y proveedores.

**Estados**: Pendiente → Programado → Pagado → Conciliado

**Reglas de Negocio**:
- Programa pagos por lote
- Soporta múltiples formas de pago (transferencia, cheque, efectivo)
- Conciliación bancaria
- Retención de impuestos
- Histórico de pagos

---

## 4. Proceso Documental

### 4.1 Gestión Documental
**Propósito**: Almacenamiento y gestión de documentos electrónicos.

**Tipos de Documentos**:
- Hojas de vida (conductores, vehículos)
- Documentos de identidad (cédula, RUT, NIT)
- Licencias de conducción
- SOAT, Revisión Técnico-Mecánica
- Pólizas de seguro
- Remisiones
- Facturas electrónicas
- Comprobantes de pago
- Fotos de carga/descarga
- Firmas digitales

**Reglas de Negocio**:
- Versión de documentos (control de cambios)
- Expiración automática (SOAT, licencias)
- Clasificación por tipo y entidad
- OCR para extracción de datos
- Integración con Google Drive / Dropbox opcional

### 4.2 Integración MinTransporte
**Propósito**: Cumplimiento regulatorio Ministerio de Transporte Colombia.

**Documentos a Generar**:
- Manifiesto de Carga (XML)
- Registro Nacional de Despachos (RND)
- Información de transporte de carga

**Reglas de Negocio**:
- Generación XML automática al crear manifiesto
- Validación de esquema XSD antes de envío
- Firma digital requerida
- Retención de documentos por 5 años
- Reintentos automáticos en fallo de envío

### 4.3 Seguros
**Propósito**: Gestión de pólizas de seguro de transporte.

**Reglas de Negocio**:
- Cada remesa requiere póliza activa
- Validación de vigencia al crear remesa
- Cobertura mínima según valor declarado
- Notificación de vencimiento de pólizas
- Histórico de reclamaciones

---

## 5. Proceso de Transporte

### 5.1 Flujo Completo de Transporte

```mermaid
graph LR
    A[Programación] -->|Asignar vehículo y conductor| B[Cargue]
    B -->|Verificar documentación| C[Despacho]
    C -->|Tracking GPS| D[Tránsito]
    D -->|Novedades| E[Descargue]
    E -->|Firma| F[Entrega]
    F -->|Documentos| G[Cierre]
```

### 5.2 Reglas de Transporte
- Un vehículo solo puede estar en un viaje activo
- Un conductor requiere licencia vigente y capacitación
- Documentación obligatoria: SOAT, RTM, Seguro, Licencia Conductor
- Horas de conducción máximas: 8 horas continuas / 16 horas diarias
- Descanso obligatorio: 12 horas entre jornadas
- Peso máximo por eje según normativa

---

## 6. Proceso Administrativo

### 6.1 Seguridad y Roles (RBAC)

**12 Roles Identificados**:

| Rol | Descripción | Nivel |
|-----|------------|-------|
| super_admin | Acceso total al sistema | 10 |
| admin | Administración general | 9 |
| comercial | Gestión tarifas, cotizaciones, pedidos | 7 |
| despachador | Asignación de recursos y despachos | 7 |
| operaciones | Ejecución operativa | 6 |
| facturacion | Facturación y notas contables | 6 |
| contabilidad | Liquidaciones y contabilidad | 6 |
| tesoreria | Anticipos y pagos | 6 |
| gerencia | Lectura y reportes globales | 5 |
| auditor | Auditoría de operaciones | 4 |
| cliente | Portal de autogestión | 2 |
| conductor | App móvil de viajes | 1 |

### 6.2 Configuración
- Parámetros generales del sistema
- Parámetros por agencia
- Preferencias de usuario
- Formatos de documentos (numeración, plantillas)
- Configuración de impuestos y retenciones
- Configuración de integraciones

### 6.3 Tablas Maestras
- Ciudades / Departamentos (Colombia)
- Tipo de documento de identidad
- Tipo de vehículo
- Tipo de carga
- Tipo de empaque
- Unidad de medida
- Tipo de servicio
- Causales de anulación
- Bancos
- Formas de pago

---

## 7. Proceso de Liquidación (Detallado)

### 7.1 Pasos de Liquidación

```
1. Recibir Cumplido con firma y soportes
2. Verificar datos del viaje (km reales, tiempos, novedades)
3. Calcular flete base según tarifa del pedido
4. Calcular servicios especiales (si aplica)
5. Descontar anticipos entregados
6. Aplicar descuentos o penalizaciones (si aplica)
7. Calcular retenciones (Rete Fuente, ICA, etc.)
8. Generar comprobante de liquidación
9. Someter a aprobación de contabilidad
10. Aprobada → Pasar a facturación
```

### 7.2 Fórmula de Liquidación

```
Valor Líquido = Flete Base
               + Servicios Especiales
               + Sobrecostos (peajes no incluidos, esperas)
               - Anticipos
               - Descuentos por novedades
               - Retenciones (Rete Fuente, ICA, RETEIVA)
               = Total a Pagar al Transportador
```

### 7.3 Reglas de Liquidación
- No se liquida sin cumplido registrado
- Kilometraje real vs planificado con tolerancia del 5%
- Penalización por retraso en entrega (configurable)
- Bonificación por entrega anticipada (configurable)
- El transportador debe tener cuenta bancaria registrada

---

## 8. Proceso de Facturación (Detallado)

### 8.1 Flujo de Facturación

```mermaid
stateDiagram-v2
    [*] --> Borrador
    Borrador --> Emitida: Generar factura
    Emitida --> Aprobada: Verificar datos
    Aprobada --> Enviada: Enviar a cliente
    Enviada --> Pagada: Recibir pago
    Pagada --> Conciliada: Conciliar banco
    Emitida --> Anulada: Error
    Aprobada --> Anulada: Cliente rechaza
    Enviada --> Anulada: No pago
```

### 8.2 Fórmula de Facturación

```
Valor Factura = Suma(Liquidaciones del período)
               + Servicios adicionales
               - Notas Crédito
               + Notas Débito
               = Total Factura (con IVA si aplica)
```

### 8.3 Reglas de Facturación
- Periodicidad configurable por cliente
- Facturación electrónica (FE) obligatoria
- Integración con SIIGO / DIAN
- Retención en la fuente según configuración
- Días de crédito por cliente
- Límite de crédito configurable
- Cobranza automática (recordatorios a N días)

---

## 9. Casos de Uso por Módulo

### 9.1 Módulo: Tarifas

| CU-001 | Gestión de Tarifas |
|--------|-------------------|
| **Actor** | Comercial, Admin |
| **Descripción** | CRUD de tarifas de flete |
| **Precondición** | Usuario autenticado con permiso tarifas:write |
| **Flujo Principal** | 1. Usuario selecciona Insertar Tarifa<br>2. Sistema muestra formulario<br>3. Usuario ingresa origen, destino, tipo vehículo, valor<br>4. Sistema valida datos<br>5. Sistema guarda y muestra confirmación |
| **Postcondición** | Tarifa creada y disponible para cotizaciones |

### 9.2 Módulo: Cotizaciones

| CU-002 | Aprobar Cotización |
|--------|-------------------|
| **Actor** | Comercial Senior, Admin |
| **Descripción** | Aprobar o rechazar una cotización enviada |
| **Precondición** | Cotización en estado "Enviada" |
| **Flujo Principal** | 1. Usuario lista cotizaciones pendientes<br>2. Sistema muestra cotizaciones en estado Enviada<br>3. Usuario selecciona cotización<br>4. Sistema muestra detalle<br>5. Usuario aprueba o anula<br>6. Sistema cambia estado y notifica al creador |
| **Postcondición** | Cotización aprobada → Crea pedido automático |

### 9.3 Módulo: Remesas

| CU-003 | Crear Remesa desde Pedido |
|--------|--------------------------|
| **Actor** | Despachador, Operaciones |
| **Descripción** | Crear una remesa asociada a un pedido aprobado |
| **Precondición** | Pedido aprobado, vehículo disponible, conductor disponible |
| **Flujo Principal** | 1. Usuario selecciona "Nueva Remesa"<br>2. Sistema solicita pedido asociado<br>3. Usuario busca y selecciona pedido<br>4. Sistema precarga datos del pedido<br>5. Usuario completa datos: origen, destino, carga, transportador<br>6. Sistema valida disponibilidad de recursos<br>7. Usuario guarda remesa |
| **Postcondición** | Remesa creada en estado "Programada" |

### 9.4 Módulo: Manifiestos

| CU-004 | Consolidar Manifiesto |
|--------|----------------------|
| **Actor** | Despachador |
| **Descripción** | Consolidar múltiples remesas en un manifiesto |
| **Precondición** | Remesas en estado "Programada" con mismo origen-destino |
| **Flujo Principal** | 1. Usuario selecciona ciudades origen y destino<br>2. Sistema lista remesas disponibles para consolidar<br>3. Usuario selecciona remesas a incluir<br>4. Sistema calcula peso y volumen total<br>5. Usuario asigna vehículo y conductor<br>6. Usuario completa datos financieros<br>7. Sistema genera manifiesto y XML MinTransporte |
| **Postcondición** | Manifiesto en estado "Consolidado" |

### 9.5 Módulo: Anticipos

| CU-005 | Solicitar y Aprobar Anticipo |
|--------|----------------------------|
| **Actor** | Operaciones → Tesorería |
| **Descripción** | Solicitar anticipo para un viaje y aprobarlo |
| **Precondición** | Manifiesto en estado "Consolidado" |
| **Flujo Principal** | 1. Operaciones solicita anticipo para manifiesto<br>2. Sistema verifica % máximo según tarifa<br>3. Tesorería revisa solicitud<br>4. Tesorería aprueba o rechaza<br>5. Si aprueba, sistema registra compromiso de pago |
| **Postcondición** | Anticipo aprobado, pendiente de desembolso |

---

## 10. Historias de Usuario

### HU-001: Gestión de Tarifas
**Como** comercial  
**Quiero** poder crear y modificar tarifas de flete  
**Para** ofrecer precios competitivos a los clientes

**Criterios de Aceptación**:
- [ ] Puedo crear una tarifa con origen, destino, tipo vehículo y valor
- [ ] Puedo modificar el % de anticipo por tarifa
- [ ] Las tarifas tienen vigencia (fecha inicio - fin)
- [ ] Puedo desactivar una tarifa sin eliminarla
- [ ] El sistema guarda histórico de cambios
- [ ] Las tarifas especiales por cliente tienen prioridad sobre generales

### HU-002: Creación de Remesa
**Como** despachador  
**Quiero** crear una remesa con todos los datos del envío  
**Para** programar el transporte de mercancía

**Criterios de Aceptación**:
- [ ] Puedo crear remesa desde un pedido existente
- [ ] El formulario captura: remitente, destinatario, origen, destino
- [ ] Puedo agregar múltiples ítems de carga (remisiones)
- [ ] El sistema valida disponibilidad de vehículo y conductor
- [ ] Puedo asociar póliza de seguro
- [ ] El sistema asigna número consecutivo automático
- [ ] Puedo guardar como borrador

### HU-003: Control de Tráfico
**Como** operaciones  
**Quiero** ver en un mapa los viajes activos en tiempo real  
**Para** monitorear el progreso y anticipar retrasos

**Criterios de Aceptación**:
- [ ] El mapa muestra la posición de cada vehículo activo
- [ ] Puedo ver el detalle del viaje al hacer clic
- [ ] El sistema muestra alertas de desviación de ruta
- [ ] Puedo cambiar el estado del viaje
- [ ] Veo ETAs actualizados
- [ ] El timeline muestra eventos del viaje

### HU-004: Liquidación de Flete
**Como** contabilidad  
**Quiero** liquidar el flete al transportador cuando se complete el viaje  
**Para** proceder con el pago y la facturación al cliente

**Criterios de Aceptación**:
- [ ] La liquidación se inicia automáticamente al registrar cumplido
- [ ] El sistema calcula flete base + servicios - anticipos
- [ ] Puedo ajustar valores manualmente con justificación
- [ ] La liquidación requiere aprobación
- [ ] Al aprobar, genera asiento contable
- [ ] Puedo imprimir comprobante de liquidación

### HU-005: Portal Cliente
**Como** cliente  
**Quiero** consultar el estado de mis envíos y descargar documentos  
**Para** tener visibilidad de mis operaciones de transporte

**Criterios de Aceptación**:
- [ ] Puedo iniciar sesión con usuario y contraseña
- [ ] Veo listado de mis pedidos y remesas
- [ ] Puedo ver el estado de cada envío
- [ ] Puedo descargar facturas y remisiones
- [ ] Recibo notificaciones de cambios de estado
- [ ] Puedo ver histórico de envíos
- [ ] El portal es responsive (móvil/tablet/desktop)

### HU-006: Generación XML MinTransporte
**Como** administrador  
**Quiero** que el sistema genere automáticamente el XML del manifiesto  
**Para** cumplir con la normativa del Ministerio de Transporte

**Criterios de Aceptación**:
- [ ] El XML se genera automáticamente al crear manifiesto
- [ ] El XML cumple con el esquema XSD oficial
- [ ] El sistema envía el XML al MinTransporte
- [ ] Registro la respuesta (éxito/fallo)
- [ ] Reintentos automáticos en caso de fallo
- [ ] Histórico de envíos

---

## 11. Matriz RBAC

### 11.1 Permisos por Módulo y Rol

| Módulo | Acción | super_admin | admin | comercial | despachador | operaciones | facturacion | contabilidad | tesoreria | gerencia | auditor | cliente | conductor |
|--------|--------|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Tarifas** | Ver | ✓ | ✓ | ✓ | - | - | - | - | - | ✓ | ✓ | - | - |
| | Crear/Editar | ✓ | ✓ | ✓ | - | - | - | - | - | - | - | - | - |
| | Eliminar | ✓ | ✓ | - | - | - | - | - | - | - | - | - | - |
| | Aprobar | ✓ | ✓ | ✓ | - | - | - | - | - | - | - | - | - |
| **Cotizaciones** | Ver | ✓ | ✓ | ✓ | - | - | - | - | - | ✓ | ✓ | - | - |
| | Crear | ✓ | ✓ | ✓ | - | - | - | - | - | - | - | - | - |
| | Aprobar | ✓ | ✓ | ✓ | - | - | - | - | - | - | - | - | - |
| **Pedidos** | Ver | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | - |
| | Crear | ✓ | ✓ | ✓ | - | - | - | - | - | - | - | ✓ | - |
| | Aprobar | ✓ | ✓ | ✓ | - | - | - | - | - | - | - | - | - |
| | Cerrar | ✓ | ✓ | ✓ | ✓ | ✓ | - | - | - | - | - | - | - |
| **Recursos** | Ver | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | - | - |
| | Crear/Editar | ✓ | ✓ | - | ✓ | ✓ | - | - | - | - | - | - | - |
| | Habilitar/Deshab. | ✓ | ✓ | - | - | - | - | - | - | - | - | - | - |
| **Orden Cargue** | Ver | ✓ | ✓ | ✓ | ✓ | ✓ | - | - | - | ✓ | ✓ | ✓ | - |
| | Crear | ✓ | ✓ | - | ✓ | ✓ | - | - | - | - | - | - | - |
| | Cerrar | ✓ | ✓ | - | ✓ | ✓ | - | - | - | - | - | - | - |
| **Remesas** | Ver | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| | Crear | ✓ | ✓ | - | ✓ | ✓ | - | - | - | - | - | - | ✓ |
| | Anular | ✓ | ✓ | - | ✓ | ✓ | - | - | - | - | - | - | - |
| **Manifiestos** | Ver | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| | Crear | ✓ | ✓ | - | ✓ | ✓ | - | - | - | - | - | - | - |
| | Cerrar | ✓ | ✓ | - | ✓ | ✓ | - | - | - | - | - | - | - |
| | Despachar | ✓ | ✓ | - | ✓ | ✓ | - | - | - | - | - | - | - |
| **Control Tráfico** | Ver | ✓ | ✓ | ✓ | ✓ | ✓ | - | - | - | ✓ | ✓ | ✓ | ✓ |
| | Actualizar | ✓ | ✓ | - | - | ✓ | - | - | - | - | - | - | - |
| **Anticipos** | Ver | ✓ | ✓ | - | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | - | ✓ |
| | Crear | ✓ | ✓ | - | ✓ | ✓ | - | - | - | - | - | - | - |
| | Aprobar | ✓ | ✓ | - | - | - | - | - | ✓ | - | - | - | - |
| **Liquidaciones** | Ver | ✓ | ✓ | - | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| | Crear | ✓ | ✓ | - | - | - | - | ✓ | - | - | - | - | - |
| | Aprobar | ✓ | ✓ | - | - | - | - | ✓ | - | - | - | - | - |
| **Facturación** | Ver | ✓ | ✓ | ✓ | - | - | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | - |
| | Crear | ✓ | ✓ | - | - | - | ✓ | - | - | - | - | - | - |
| | Aprobar | ✓ | ✓ | - | - | - | ✓ | - | - | - | - | - | - |
| | Anular | ✓ | ✓ | - | - | - | ✓ | ✓ | - | - | - | - | - |
| **Notas Contables** | Ver | ✓ | ✓ | - | - | - | ✓ | ✓ | ✓ | ✓ | ✓ | - | - |
| | Crear | ✓ | ✓ | - | - | - | ✓ | ✓ | - | - | - | - | - |
| **Pagos** | Ver | ✓ | ✓ | - | - | - | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| | Crear | ✓ | ✓ | - | - | - | - | - | ✓ | - | - | - | - |
| **Reportes** | Ver | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| **Configuración** | Ver | ✓ | ✓ | - | - | - | - | - | - | - | ✓ | - | - |
| | Editar | ✓ | ✓ | - | - | - | - | - | - | - | - | - | - |
| **Seguridad** | Ver | ✓ | ✓ | - | - | - | - | - | - | - | - | - | - |
| | Editar | ✓ | ✓ | - | - | - | - | - | - | - | - | - | - |
| **MinTransporte** | Ver | ✓ | ✓ | - | ✓ | ✓ | - | - | - | ✓ | ✓ | - | - |
| | Enviar | ✓ | ✓ | - | - | ✓ | - | - | - | - | - | - | - |
| **Seguros** | Ver | ✓ | ✓ | ✓ | ✓ | ✓ | - | - | - | ✓ | ✓ | - | - |
| | Gestionar | ✓ | ✓ | - | - | ✓ | - | - | - | - | - | - | - |
| **Gestión Doc.** | Ver | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| | Subir | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | - | - | ✓ | ✓ |

---

## 12. Reglas de Negocio (Completas)

### 12.1 Reglas Transversales

| ID | Regla | Descripción | Módulo |
|----|-------|-------------|--------|
| RN-001 | Soft Delete | Ningún registro se elimina físicamente | Todos |
| RN-002 | Auditoría | Todo cambio CRUD debe quedar registrado en auditoría | Todos |
| RN-003 | Consecutivos | Los documentos (remesa, manifiesto, factura) usan numeración consecutiva por agencia y año | Todos |
| RN-004 | Zona Horaria | Todas las fechas se almacenan en UTC, se muestran en zona horaria Colombia | Todos |
| RN-005 | Moneda | Todos los valores monetarios en COP, almacenados en enteros (centavos) | Financiero |
| RN-006 | Integridad Referencial | No se puede eliminar un registro padre si tiene hijos activos | Todos |

### 12.2 Reglas Comerciales

| ID | Regla | Descripción |
|----|-------|-------------|
| RN-010 | Vigencia Tarifa | Las tarifas expiradas no pueden usarse en nuevas cotizaciones |
| RN-011 | Prioridad Tarifa | Tarifa especial por cliente tiene prioridad sobre tarifa general |
| RN-012 | Expiración Cotización | Una cotización no aprobada vence a los N días configurados |
| RN-013 | Pedido sin Remesa | Un pedido no puede cerrarse si tiene remesas pendientes |

### 12.3 Reglas Operativas

| ID | Regla | Descripción |
|----|-------|-------------|
| RN-020 | Vehículo Único | Un vehículo no puede estar en dos viajes activos simultáneamente |
| RN-021 | Conductor Único | Un conductor no puede estar asignado a dos viajes activos |
| RN-022 | Documentación Obligatoria | No se puede despachar sin SOAT, RTM y seguro vigentes |
| RN-023 | Peso Máximo | El peso total del manifiesto no puede exceder la capacidad del vehículo |
| RN-024 | Geo-coordenadas Obligatorias | Direcciones de origen y destino requieren coordenadas GPS |
| RN-025 | Firma Digital | El cumplido requiere firma digital del receptor |

### 12.4 Reglas Financieras

| ID | Regla | Descripción |
|----|-------|-------------|
| RN-030 | Anticipo Máximo | El anticipo no puede exceder el % configurado en la tarifa |
| RN-031 | Liquidación sin Cumplido | No se puede liquidar sin cumplido registrado |
| RN-032 | Facturación sin Liquidación | No se puede facturar sin liquidaciones aprobadas |
| RN-033 | Rentabilidad Mínima | Alerta si margen de rentabilidad < 10% |
| RN-034 | Crédito Cliente | No facturar si cliente excede límite de crédito |

### 12.5 Reglas de Integración

| ID | Regla | Descripción |
|----|-------|-------------|
| RN-040 | XML Obligatorio | Todo manifiesto debe generar XML MinTransporte antes del despacho |
| RN-041 | Póliza Vigente | Toda remesa debe tener póliza de seguro vigente |
| RN-042 | Documentos Antes de Despacho | Todos los documentos deben estar completos antes de cambiar estado a "Despachado" |

---

## 13. Glosario de Términos

| Término | Definición |
|---------|------------|
| **Remesa** | Documento de envío individual (guía/waybill) |
| **Manifiesto** | Documento que consolida varias remesas para un despacho |
| **Cumplido** | Confirmación de entrega de mercancía |
| **Liquidación** | Cálculo del valor a pagar al transportador |
| **Anticipo** | Adelanto de dinero al transportador antes del viaje |
| **OTIF** | On Time In Full - Indicador de entregas a tiempo y completas |
| **Sede** | Dirección física de un cliente (origen o destino) |
| **Tercero** | Persona natural o jurídica registrada en el sistema |
| **Orden de Cargue** | Autorización formal para iniciar el proceso de carga |
| **SobreCosto** | Costo adicional no incluido en la tarifa base |
