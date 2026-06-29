# AVANSAT TMS: Key Functionalities and Architecture
## A Comprehensive Transportation Management System Overview

---

## Slide 1: Title Slide

### AVANSAT TMS: Enhancing Transportation Logistics

**Subtitle:** Key Functionalities and Architectural Overview for Stakeholders

**Company:** Inversiones Monsa SAS

**System:** AVANSAT TMS — End-to-End Transportation Management

---

## Slide 2: What is AVANSAT TMS?

### A Purpose-Built Platform for Transportation Logistics

AVANSAT TMS is a comprehensive, web-based Transportation Management System developed for Inversiones Monsa SAS. It manages the full lifecycle of transportation operations — from client onboarding and rate configuration to shipment execution, financial settlement, and regulatory compliance.

The system is built around a modular architecture with role-based access, enabling specialized teams to manage their domains independently while maintaining a unified operational view.

**Core Value Proposition:**
- Centralizes all transportation operations in a single platform
- Enables end-to-end traceability from quotation to payment
- Supports regulatory compliance with MinTransporte (Colombia)
- Provides financial control through integrated invoicing and liquidation
- Scales across multiple agencies and business units

---

## Slide 3: Core Modules — Eight Functional Pillars

### The System Covers Every Stage of Transportation Operations

| Module | Key Functions |
|---|---|
| **Commercial Operations** | Tarifas, Tarifa Especial, Cotizaciones, Negocios, Pedidos |
| **Resource Management** | Terceros, Clientes, Conductores, Vehículos, Semi Remolques |
| **Operational Workflow** | Orden de Cargue, Remesas, Manifiestos, Anticipos |
| **Traffic Control** | Control Tráfico, Cargues y Descargues, Cumplidos |
| **Financial & Accounting** | Liquidaciones, Facturación, Notas Contables, Contab.Rent.Manifiesto |
| **Reporting & Analytics** | Informes de Gestión, Indicadores de Gestión |
| **System Configuration** | Tablas, Configuración, Seguridad, Backup Empresa |
| **External Integrations** | MinTransporte XML, Solicitud de Seguros, Gestion Documental, Pagos |

Each module supports full CRUD operations (Insert, List, Update, Delete) plus domain-specific workflows such as approval, cancellation, and closure.

---

## Slide 4: Commercial Operations — From Quote to Order

### The Revenue Engine: Rates, Quotations, and Orders

The commercial workflow begins with rate configuration and flows through quotation, negotiation, and order creation.

**Tarifas (Rate Management):** Defines standard freight rates with support for advance percentage modifications. Special rates (Tarifa Especial) allow client-specific pricing with custom configuration.

**Cotizaciones (Quotations):** Full quotation lifecycle — creation, approval/cancellation, listing, and update. Enables sales teams to respond to client requests with accurate pricing.

**Pedidos (Orders):** The central commercial document. Supports insertion, approval, update, cancellation, and closure. Includes a dedicated sub-module for order-level tariff management with approval workflows and reporting.

**Negocios (Business Deals):** Tracks negotiated business agreements with listing and closure capabilities.

**Semimasivo:** Enables bulk order insertion for high-volume clients.

---

## Slide 5: Shipment Execution — Remesas and Manifiestos

### The Operational Core: Tracking Every Shipment in Detail

**Remesas (Shipment Records)** are the primary operational document. Each remesa captures:

- **Origin & Destination:** City-level routing with geo-coordinates for pickup and delivery sites
- **Consignor & Consignee:** Full contact details, addresses, document IDs, and appointment times
- **Cargo Details:** Product type, packaging class, quantity, gross/net weight, and volume
- **Insurance:** Transport policy details including insurer, policy number, and expiration
- **Additional Info:** Vehicle and driver assignment, declared value, seals, and observations

**Manifiestos (Cargo Manifests)** consolidate multiple remesas into a single dispatch document:

- Requires selection of Origin City, Destination City, and Dispatch Type (Nacional / Urbano / Redondo)
- Captures vehicle plate, driver, and route information
- Aggregates cargo weight, volume, and type across all linked remesas
- Includes financial data: costs, revenues, and advance payments (Anticipos)
- Ensures regulatory compliance with Colombian transport law

---

## Slide 6: Financial Control — From Advance to Invoice

### Integrated Financial Management Across the Logistics Chain

AVANSAT TMS provides a complete financial workflow that connects operational execution to accounting:

**Anticipos (Advance Payments):** Managed with insertion, approval, and cancellation workflows. Configurable advance percentages per rate type ensure consistent payment policies.

**Liquidaciones (Liquidations):** Settlement of carrier payments upon delivery confirmation. Supports approval and cancellation with detailed reporting.

**Facturación (Invoicing):** Comprehensive invoicing module covering generation, approval, cancellation, and reconciliation. Produces client invoices linked directly to completed remesas and manifests.

**Notas Contables (Accounting Notes):** Manages credit/debit notes with approval workflows for adjustments and corrections.

**Contab.Rent.Manifiesto:** Tracks manifest-level revenue and cost accounting, enabling profitability analysis per dispatch.

All financial operations are traceable back to the originating shipment, providing a full audit trail from order to payment.

---

## Slide 7: Reporting and Compliance

### Data-Driven Decisions and Regulatory Adherence

**Informes de Gestión (Management Reports):** Provides operational visibility across all modules — shipment volumes, delivery performance, financial summaries, and resource utilization.

**Indicadores de Gestión (KPIs):** Real-time performance indicators for monitoring operational efficiency, financial health, and service quality.

**MinTransporte Integration:** AVANSAT TMS integrates directly with Colombia's Ministry of Transport regulatory systems:
- XML data exchange for manifest submission (XML MinTransporte)
- Electronic document management (Gestion Documental)
- Insurance request processing (Solicitud de Seguros)

**Control Tráfico:** Real-time tracking and update of shipments in transit, enabling proactive management of delays and route deviations.

**Cumplidos (Delivery Confirmations):** Records proof of delivery with full CRUD support, feeding directly into the liquidation and invoicing workflow.

---

## Slide 8: System Architecture and Technical Design

### A Web-Based, Modular, Client-Server Architecture

| Aspect | Description |
|---|---|
| **Deployment** | Web-based application, accessible via standard browser |
| **Architecture** | Client-server with frameset-based navigation (menuFrame + contentFrame) |
| **Dynamic Loading** | JavaScript-driven menus using DinamicDisplayer2 and AJAX techniques |
| **Database** | Relational database managing clients, resources, orders, shipments, and financials |
| **Security** | Role-based access control, user authentication, and audit trails |
| **Multi-Agency** | Supports multiple agencies (Sedes) under a single company instance |
| **Integrations** | MinTransporte XML, Siigo accounting, The Factory HKA, Eltransporte.com |

**Modernization Opportunities:**
- Migration from frameset to Single Page Application (SPA) architecture
- Mobile-responsive design for field operations
- Cloud-native deployment for scalability and reliability
- Advanced analytics and AI for predictive logistics planning

---

## Slide 9: Building a Modern TMS — Key Requirements

### What It Takes to Replicate and Improve AVANSAT TMS

A modern TMS built on the AVANSAT model requires eight core capability areas:

1. **Master Data Management** — Clients, carriers, vehicles, drivers, routes, and rate tables with full lifecycle management
2. **Commercial Workflow** — Rate engine, quotation management, order processing, and approval chains
3. **Shipment Execution** — Remesa/waybill creation, manifest generation, and multi-stop routing
4. **Financial Engine** — Advance payments, carrier liquidation, client invoicing, and accounting integration
5. **Compliance Layer** — Regulatory document generation, MinTransporte XML submission, and insurance management
6. **Reporting Suite** — Operational dashboards, financial reports, and configurable KPI monitoring
7. **Security Framework** — Role-based permissions, audit logging, and multi-tenant support
8. **Integration Hub** — APIs for accounting systems, government portals, insurance providers, and logistics marketplaces

The system should be built as a modern web application with RESTful APIs, a relational database, and a responsive frontend — enabling both desktop and mobile access for dispatchers, drivers, and clients.

---

## Slide 10: Summary and Strategic Outlook

### AVANSAT TMS: A Proven Foundation for Modern Logistics

AVANSAT TMS demonstrates that a comprehensive TMS must span the full logistics value chain — from commercial negotiation through operational execution to financial settlement and regulatory compliance. Its modular design allows specialized teams to work efficiently within their domains while maintaining end-to-end traceability.

**Key Strengths:**
- Complete operational coverage from quote to payment
- Deep financial control with integrated invoicing and liquidation
- Regulatory compliance built into core workflows
- Multi-agency and multi-client support

**Path Forward:**
- Modernize the frontend with a responsive SPA framework (React/Vue)
- Implement a RESTful API layer for third-party integrations
- Add real-time GPS tracking and mobile driver apps
- Leverage AI for route optimization and demand forecasting
- Move to cloud infrastructure for scalability and disaster recovery

AVANSAT TMS provides the functional blueprint. The next step is building it with modern technology to serve the logistics industry of tomorrow.
