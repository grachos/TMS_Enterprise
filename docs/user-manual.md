# Manual de Usuario - TMS Enterprise

## 1. Acceso al Sistema

### 1.1 Inicio de Sesión
1. Abra el navegador en la URL del sistema
2. Ingrese su correo electrónico y contraseña
3. Haga clic en "Iniciar Sesión"
4. Si su organización tiene 2FA habilitado, ingrese el código de verificación

### 1.2 Recuperación de Contraseña
- En la página de login, haga clic en "¿Olvidó su contraseña?"
- Ingrese su correo electrónico
- Recibirá un enlace para restablecer la contraseña (válido por 1 hora)

## 2. Dashboard

El dashboard principal muestra indicadores clave:
- **Remesas del mes**: Total de remesas creadas en los últimos 30 días
- **Manifiestos del mes**: Total de manifiestos creados
- **Viajes activos**: Remesas actualmente en tránsito
- **Ingresos del mes**: Total facturado en el período
- **Gráfico de ingresos**: Evolución por mes
- **Remesas por estado**: Distribución de estados

## 3. Gestión de Remesas

### 3.1 Crear Remesa
1. Navegue a Operaciones > Remesas
2. Haga clic en "Nueva Remesa"
3. Complete los campos obligatorios:
   - Cliente (autocompletable)
   - Ciudad origen y destino
   - Remitente y destinatario
   - Peso y valor declarado
4. Agregue las remisiones (cantidad, descripción, peso)
5. Opcional: asigne vehículo y conductor
6. Haga clic en "Guardar"

### 3.2 Estados de Remesa
| Estado | Descripción |
|--------|-------------|
| Borrador | En creación, editable |
| Programado | Fecha de cargue asignada |
| Asignado | Vehículo y conductor asignados |
| Cargando | En proceso de cargue |
| En Tránsito | En ruta hacia destino |
| Entregado | Descargado en destino |
| Liquidado | Facturado y liquidado |
| Anulado | Cancelado |

### 3.3 Cambiar Estado
1. Abra la remesa
2. Haga clic en "Cambiar Estado"
3. Seleccione el nuevo estado
4. Agregue observaciones si aplica
5. Confirme

## 4. Gestión de Manifiestos

### 4.1 Crear Manifiesto (Wizard 4 pasos)

**Paso 1: Datos Básicos**
- Seleccione la ruta
- Fecha de salida estimada
- Vehículo y conductor

**Paso 2: Seleccionar Remesas**
- Seleccione remesas en estado "Programado" o "Asignado"
- El sistema valida capacidad del vehículo

**Paso 3: Confirmación**
- Revise el resumen de carga
- Peso total vs capacidad

**Paso 4: Finalizar**
- Guardar como borrador o abrir manifiesto

### 4.2 Generar XML MinTransporte
1. Abra el manifiesto
2. Haga clic en "Exportar XML"
3. Descargue el archivo para presentación ante MinTransporte

### 4.3 Consolidar Remesas
- Desde un manifiesto abierto, puede agregar remesas adicionales
- El sistema valida rutas compatibles y capacidad disponible

## 5. Control de Tráfico

### 5.1 Mapa en Tiempo Real
- Visualice todos los viajes activos en el mapa
- Cada marcador muestra:
  - Placa del vehículo
  - Nombre del conductor
  - Última ubicación reportada
  - Estado de la remesa
- Colores por estado:
  - 🟡 Asignado
  - 🟠 Cargando
  - 🔵 En tránsito
  - 🟢 Entregado

### 5.2 Panel de Viajes
- Lista de viajes activos con información detallada
- Filtrar por conductor, vehículo o ruta
- Ver historial de ubicaciones

## 6. Facturación

### 6.1 KPIs
- Total facturado (período seleccionable)
- Facturas pendientes vs pagadas
- Promedio de días de pago

### 6.2 Emitir Factura
1. Seleccione una remesa entregada
2. Revise los valores calculados
3. Emita la factura
4. Descargue PDF

### 6.3 Estados de Factura
- Pendiente
- Emitida
- Pagada
- Anulada
- Vencida

## 7. Perfiles de Usuario

### 7.1 Perfiles Disponibles

| Perfil | Acceso Principal |
|--------|-----------------|
| Super Admin | Configuración global, usuarios, auditoría |
| Admin | Gestión completa de la agencia |
| Comercial | Clientes, cotizaciones, remesas |
| Despachador | Manifiestos, asignación viajes |
| Operaciones | Control tráfico, conductores |
| Facturación | Facturación, cartera |
| Contabilidad | Liquidaciones, reportes |
| Tesorería | Pagos, cobranza |
| Gerencia | Dashboard, indicadores, reportes |
| Auditor | Consulta de operaciones, auditoría |
| Cliente | Portal cliente: remesas, facturas |
| Conductor | Portal conductor: viajes, cumplidos |

### 7.2 Portal Cliente
- Ver estado de sus remesas en tiempo real
- Descargar facturas
- Historial de operaciones

### 7.3 Portal Conductor
- Ver viajes asignados
- Reportar ubicación GPS
- Subir documentos de cumplido
- Ver historial de viajes

## 8. Indicadores de Gestión

KPIs disponibles:
- Viajes por período
- Cumplimiento de entregas
- Ingresos por cliente
- Eficiencia operativa
- Tiempos promedio de entrega

## 9. Reportes

Formatos disponibles: CSV, Excel, PDF
- Reporte de remesas
- Reporte de ingresos
- Reporte de clientes
- Reporte de conductores

## 10. Auditoría

Cada operación queda registrada:
- Quién realizó la acción
- Qué tabla y registro se modificó
- Valores anteriores y nuevos
- Fecha, hora y dirección IP
