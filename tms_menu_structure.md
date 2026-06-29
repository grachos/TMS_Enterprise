# AVANSAT TMS - Menu Structure (Inversiones Monsa SAS)

## Application Overview
The application is named "AVANSAT TMS - Inversiones Monsa SAS," a comprehensive TMS designed for managing various aspects of transportation logistics, including client management, resource allocation, order processing, and financial operations.

## Main Menu Items

- **Mesa de Apoyo**
- **Portal SAC**
- **Servicios Jurídicos**
- **Eltransporte.com**
- **Pendientes**

### Tarifas
- Insertar
- Listar
- Actualizar
- Eliminar
- Modificación Porcentaje Anticipos

### Tarifa Especial
- Insertar
- Listar
- Actualizar
- Eliminar
- Configuración

### Cotizaciones
- Insertar
- Aprobar/Anular
- Listar
- Actualizar

### Negocios
- Listar
- Cerrar

### Pedidos
- Insertar
- Aprobar
- Listar
- Actualizar
- Eliminar
- Anular
- Cerrar
- **Tarifa Pedidos**
  - Insertar
  - Listar
  - Aprobar/Anular
  - Informe

### Semimasivo
- Insertar

### Recursos
- **Terceros**
  - Insertar
  - Listar
  - Actualizar
  - Eliminar
  - Listar *
  - **Clientes**
    - Insertar
    - Listar
    - Actualizar
    - Eliminar
    - Imprimir Hoja de Vida
    - **Sedes**
      - Insertar
      - Listar
      - Actualizar
      - Eliminar
    - Comisiones
    - **Estado**
      - Habilitar
      - Inhabilitar
    - Pedidos/Cumplidos
    - Informes
  - **Conductores**
    - Insertar
    - Listar
    - Actualizar
    - Eliminar
    - Imprimir Hoja de Vida
    - Estado
      - Habilitar
      - Inhabilitar
  - **Propietarios**
    - Insertar
    - Listar
    - Actualizar
    - Eliminar
- **Vehiculos**
  - Insertar
  - Listar
  - Actualizar
  - Eliminar
  - Imprimir Hoja de Vida
  - Estado
    - Habilitar
    - Inhabilitar
- **Semi Remolques**
  - Insertar
  - Listar
  - Actualizar
  - Eliminar
- **Estado Recursos**
  - Listar

### Orden de Cargue
- Insertar
- Listar
- Actualizar
- Eliminar
- Anular
- Cerrar
- Imprimir

### Remesas
- Insertar
- Listar
- Actualizar
- Eliminar
- Anular
- Cerrar
- Imprimir
- Masivo

### Manifiestos
- Insertar
- Listar
- Actualizar
- Eliminar
- Anular
- Cerrar
- Imprimir

### Anticipos
- Insertar
- Listar
- Aprobar
- Anular
- Informe

### Servicios Especiales
- Insertar
- Listar
- Actualizar
- Eliminar
- Anular

### Control Trafico
- Listar
- Actualizar

### Cargues y Descargues
- Insertar
- Listar

### Cumplidos
- Insertar
- Listar
- Actualizar
- Eliminar
- Anular

### Liquidaciones
- Insertar
- Listar
- Aprobar
- Anular
- Informe

### Facturación
- Insertar
- Listar
- Aprobar
- Anular
- Cancelar
- Informe
- Conciliación

### Notas Contables
- Insertar
- Listar
- Aprobar
- Anular

### Contab.Rent.Manifiesto
- Insertar
- Listar

### Informes de Gestión
- Various reports

### Indicadores de Gestión
- Various KPIs

### Tablas
- Configuration tables

### Configuracion
- System configuration

### Seguridad
- User management
- Role-based permissions

### Backup Empresa
- Data backup

### Solicitud de Seguros
- Insurance requests

### Manuales
- User manuals

### tes MinTransporte
- MinTransporte integration

### XML MinTransporte
- XML data exchange with MinTransporte

### Gestion Documental
- Document management

### Pagos
- Payment management

---

## Key Form: Remesas (Shipment Records)

**Purpose:** To create and manage individual shipment records.

### Key Sections:

**REMESA O GUÍA:** General shipment details
- Remesa No.
- Date
- Agency
- Service Order
- Cargo Owner
- Sede
- Operation Type
- Packaging Code

**Origen/Destino:**
- Origin and Destination cities

**Sitio de Cargue:** Detailed consignor information
- Remitente
- Address
- Document Type/No.
- Phone
- Mobile
- Geo-coordinates
- Loading Appointment
- Agreed Loading Hours

**Sitio de Descargue:** Detailed consignee information
- Destinatario
- Address
- Document Type/No.
- Phone
- Mobile
- Geo-coordinates
- Unloading Appointment
- Agreed Unloading Hours

**Producto-Mercancía-Empaque:**
- Cargo nature
- Product packaging details
- Unit of measure

**Remisiones:** Table for multiple remission entries
- Remisión No.
- Quantity
- Package Class
- Merchandise Details
- Weight (Gross/Net)
- Volume

**Información de Póliza de Transporte:**
- Policyholder
- Insurer
- Policy No.
- Expiration Date

**Información Adicional:**
- Vehicle/driver details
- Declared value
- Insurance application
- Seals
- Observations

---

## Key Form: Manifiestos (Manifest Management)

**Purpose:** To create and manage cargo manifests.

**Initial Selection:** Requires selection of:
- Origin City
- Destination City
- Type of Dispatch (Nacional, Urbano, Redondo)

**Key Fields (after selection):**
- Manifest Number
- Date
- Vehicle Details (Plate, Driver)
- Route Information
- Associated Remesas/Shipments
- Cargo Details (Weight, Volume, Type)
- Financial Information (Costs, Revenues, Anticipos)
- Compliance and Regulatory Data
