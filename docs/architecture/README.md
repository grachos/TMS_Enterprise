# TMS Enterprise - Documento de Arquitectura

## Versión 1.0.0 | Junio 2026

---

## 1. Resumen Ejecutivo

TMS Enterprise es un sistema de gestión de transporte (TMS) de nivel empresarial diseñado para reemplazar y superar las capacidades de AVANSAT TMS. Construido con arquitectura moderna desacoplada (React + Node.js + MySQL), el sistema administra el ciclo de vida completo del transporte: desde la configuración de tarifas y cotizaciones hasta la ejecución de envíos, liquidación financiera y cumplimiento regulatorio.

### Principios de Diseño

1. **Modularidad**: Cada módulo de negocio es independiente y desacoplado
2. **Trazabilidad**: Trazabilidad de punta a punta desde cotización hasta pago
3. **Control Financiero**: Integración contable y financiera completa
4. **Cumplimiento Normativo**: Integración nativa con MinTransporte Colombia
5. **Escalabilidad**: Arquitectura preparada para crecimiento horizontal
6. **Seguridad**: OWASP Top 10, RBAC, auditoría completa

---

## 2. Stack Tecnológico

### Frontend (SPA)
| Componente | Tecnología | Versión |
|------------|------------|---------|
| Framework | React | 18.x |
| Build | Vite | 5.x |
| CSS | TailwindCSS | 3.x |
| Routing | React Router | 6.x |
| State | Redux Toolkit | 2.x |
| HTTP | Axios | 1.x |
| Charts | Recharts | 2.x |
| Maps | Leaflet + OpenStreetMap | 1.x |
| Forms | React Hook Form + Zod | 7.x / 3.x |
| PWA | Workbox | 7.x |
| Icons | Lucide React | 0.312.x |

### Backend (API REST)
| Componente | Tecnología | Versión |
|------------|------------|---------|
| Runtime | Node.js | 20.x LTS |
| Framework | Express | 4.x |
| ORM | Sequelize | 6.x |
| DB Driver | MySQL2 | 3.x |
| Auth | JWT + Bcrypt | 9.x / 5.x |
| Validation | Zod | 3.x |
| Logging | Winston | 3.x |
| API Docs | Swagger/OpenAPI | 6.x |
| Security | Helmet + CORS + RateLimit | 7.x |
| Real-time | Socket.io | 4.x |
| Process | PM2 | 5.x |

### Base de Datos
| Componente | Versión |
|------------|---------|
| MySQL | 8.0+ |
| Engine | InnoDB |
| Charset | UTF-8 mb4 |

### Infraestructura (Hostinger)
| Componente | Opción |
|------------|--------|
| Frontend | Hostinger Static (CDN) |
| Backend | Hostinger VPS (Node.js) |
| Database | Hostinger MySQL |
| SSL | Let's Encrypt |
| Email | Hostinger Email / SMTP |

---

## 3. Arquitectura por Capas

```
┌─────────────────────────────────────────────────────┐
│                   CLIENT LAYER                       │
│              (React SPA - Hostinger Static)          │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │  Auth    │  │  Modules │  │   PWA    │          │
│  │  Layer   │  │  (22)    │  │  Offline │          │
│  └──────────┘  └──────────┘  └──────────┘          │
├─────────────────────────────────────────────────────┤
│                 API GATEWAY LAYER                    │
│             (Express - Hostinger VPS)                │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ Rate     │  │   JWT    │  │   CORS   │          │
│  │ Limiter  │  │   Auth   │  │ Security │          │
│  └──────────┘  └──────────┘  └──────────┘          │
├─────────────────────────────────────────────────────┤
│               APPLICATION LAYER                      │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │Controllers│  │ Services │  │Validators│          │
│  └──────────┘  └──────────┘  └──────────┘          │
├─────────────────────────────────────────────────────┤
│               DOMAIN / BUSINESS LAYER                │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ Entities │  │   DTOs   │  │  Rules   │          │
│  └──────────┘  └──────────┘  └──────────┘          │
├─────────────────────────────────────────────────────┤
│               DATA ACCESS LAYER                      │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │Repositori│  │ Sequelize│  │  Raw SQL │          │
│  │  es      │  │   ORM    │  │  Queries │          │
│  └──────────┘  └──────────┘  └──────────┘          │
├─────────────────────────────────────────────────────┤
│                 DATA LAYER                           │
│              (MySQL 8+ - Hostinger)                  │
│                                                      │
│  80+ tablas normalizadas, índices, FK, triggers      │
└─────────────────────────────────────────────────────┘
```

---

## 4. Patrones de Diseño Implementados

| Patrón | Aplicación | Beneficio |
|--------|------------|-----------|
| **Controller → Service → Repository** | Toda la API | Separación clara de responsabilidades |
| **DTO Pattern** | Request/Response | Contrato API explícito y versionable |
| **Repository Pattern** | Acceso a datos | Abstracción DB, facilita testing |
| **Strategy Pattern** | Cálculo de tarifas | Algoritmos intercambiables por tipo |
| **State Pattern** | Estados de documentos (Remesa, Manifiesto) | Máquina de estados explícita |
| **Chain of Responsibility** | Flujos de aprobación | Aprobación multi-paso flexible |
| **Observer Pattern** | Eventos / Notificaciones | Desacoplamiento de side-effects |
| **Factory Pattern** | Creación de documentos | Creación compleja centralizada |
| **Middleware Pipeline** | Express | Procesamiento secuencial de requests |
| **Singleton** | DB Connection, Logger | Recursos compartidos |

---

## 5. Módulos del Sistema (22 Funcionales + 3 Portal)

Basados en el análisis de AVANSAT TMS, se identificaron y mejoraron los siguientes módulos:

### Módulos Maestros
1. **Agencias** - Multi-agencia / multi-sede
2. **Terceros** - Personas naturales y jurídicas
3. **Clientes** - Gestión comercial de clientes
4. **Conductores** - Registro y habilitación
5. **Propietarios** - Vehículos en propiedad
6. **Vehículos** - Flota vehicular
7. **Semirremolques** - Remolques y trailers
8. **Sedes** - Direcciones múltiples por cliente

### Módulos Comerciales
9. **Tarifas** - Tabla de fletes general
10. **Tarifas Especiales** - Precios por cliente
11. **Cotizaciones** - Ciclo de cotización
12. **Pedidos** - Órdenes de servicio

### Módulos Operativos
13. **Orden de Cargue** - Autorización de carga
14. **Remesas** - Guías / envíos individuales
15. **Manifiestos** - Consolidación de carga
16. **Control de Tráfico** - Tracking en ruta
17. **Cargues y Descargues** - Eventos operativos
18. **Cumplidos** - Confirmación de entrega
19. **Servicios Especiales** - Servicios adicionales

### Módulos Financieros
20. **Anticipos** - Adelantos a transportadores
21. **Liquidaciones** - Liquidación de fletes
22. **Facturación** - Facturación a clientes
23. **Notas Contables** - Notas débito/crédito
24. **Contab. por Manifiesto** - Rentabilidad
25. **Pagos** - Gestión de pagos

### Módulos Transversales
26. **Reportes / KPIs** - Indicadores de gestión
27. **Seguridad / RBAC** - Control de acceso
28. **Configuración** - Parámetros del sistema
29. **Auditoría** - Trazabilidad de cambios

### Integraciones
30. **MinTransporte XML** - Envío regulatorio
31. **Seguros** - Pólizas de transporte
32. **Gestión Documental** - Documentos asociados

### Portales
33. **Portal Cliente** - Autogestión
34. **Portal Conductor** - App móvil
35. **Mesa de Apoyo / SAC** - Soporte

---

## 6. Flujo de Datos Transaccional

```mermaid
graph TD
    A[Cotización] -->|Aprobada| B[Pedido]
    B --> C[Orden de Cargue]
    C --> D[Remesa]
    D -->|Consolidación| E[Manifiesto]
    E --> F[Control Tráfico]
    F --> G[Cumplido]
    G --> H[Liquidación]
    H --> I[Facturación]
    I --> J[Pago]
    
    K[Anticipo] --> E
    L[Servicios Especiales] --> E
    M[Seguros] --> D
    N[MinTransporte] --> E
```

---

## 7. Estados de Documentos (State Machines)

### Remesa
```
Borrador → Programado → Asignado → Cargando → En Tránsito → Entregado → Liquidado
    ↓          ↓           ↓          ↓           ↓
 Anulado    Anulado     Anulado    Anulado     Anulado
```

### Manifiesto
```
Borrador → Consolidado → Despachado → En Ruta → Completado → Facturado → Pagado
    ↓           ↓            ↓           ↓
 Anulado    Anulado      Anulado     Anulado
```

### Factura
```
Borrador → Emitida → Aprobada → Enviada → Pagada → Conciliada
    ↓          ↓         ↓
 Anulado    Anulado   Anulado
```

---

## 8. Seguridad

### Autenticación
- JWT Access Token (15 min expiración)
- Refresh Token (7 días, rotación)
- 2FA opcional (TOTP)
- Bloqueo por intentos fallidos (5 intentos)

### Autorización (RBAC)
- 12 roles definidos
- Permisos granulares por módulo + acción (CRUD)
- Middleware de autorización por ruta
- Verificación de permisos en backend y frontend

### Protecciones
- Helmet (security headers)
- CORS whitelist
- Rate limiting (100 req/min)
- Input validation (Zod)
- SQL injection prevention (ORM parametrizado)
- XSS sanitization
- CSRF tokens
- File upload validation

### Auditoría
- Registro de todas las operaciones CRUD
- IP, usuario, timestamp, acción, datos modificados
- Logs estructurados (Winston)
- Retención: 90 días online, 1 año archive

---

## 9. Diagrama de Despliegue (Hostinger)

```mermaid
graph TB
    subgraph "Hostinger VPS"
        API[Node.js API<br/>PM2 Cluster]
        STATIC[Static Files<br/>dist/]
        MYSQL[(MySQL 8.0)]
    end
    
    subgraph "DNS"
        DOMAIN[tms.empresa.com]
    end
    
    subgraph "Clientes"
        WEB[Browser]
        MOBILE[Mobile App]
    end
    
    DOMAIN --> WEB
    DOMAIN --> MOBILE
    WEB --> STATIC
    WEB --> API
    MOBILE --> API
    API --> MYSQL
    API -->|XML| MIN[MinTransporte API]
    API -->|SMTP| EMAIL[Email Service]
    API -->|API| SEG[Insurance API]
    API -->|WebSocket| GPS[GPS Tracking]
```

---

## 10. Checklist de Validación - Fase 1

- [x] Arquitectura de alto nivel definida
- [x] Stack tecnológico seleccionado
- [x] Patrones de diseño identificados
- [x] Estructura del proyecto creada
- [x] 35 módulos funcionales mapeados
- [x] Flujo transaccional documentado
- [x] Máquinas de estado definidas
- [x] Estrategia de seguridad diseñada
- [x] RBAC con 12 roles definidos
- [x] Arquitectura de despliegue en Hostinger
- [x] 80+ endpoints REST diseñados
- [x] Estructura de frontend creada
- [x] Estilos base (TailwindCSS) configurados
- [x] PWA ready
- [x] Variables de entorno documentadas

---

## 11. Próximos Pasos (Fase 2)

1. Modelo de negocio detallado por módulo
2. Diagramas de procesos (BPMN)
3. Reglas de negocio y validaciones
4. Historias de usuario por módulo
5. Matriz de permisos RBAC detallada
6. Preparación para modelo de datos

---

## 12. Riesgos Identificados

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|-------------|---------|------------|
| Complejidad de migración de datos | Alta | Alto | Migración por fases, ETL scripts |
| Integración MinTransporte | Media | Alto | Sandbox testing, validación XML |
| Curva de aprendizaje RBAC | Media | Medio | Documentación, seed data |
| Performance en listas grandes | Media | Alto | Paginación, índices, caché |
| Disponibilidad Hostinger Shared | Baja | Medio | Recomendar VPS, monitoreo |
