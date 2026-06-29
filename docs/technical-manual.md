# Manual Técnico - TMS Enterprise

## 1. Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────┐
│                   Cliente Web                        │
│         React + Vite + TailwindCSS + PWA             │
├─────────────────────────────────────────────────────┤
│                    API REST                           │
│         Node.js + Express + JWT + RBAC               │
├─────────────────────────────────────────────────────┤
│               Capa de Persistencia                   │
│         Sequelize ORM + MySQL 8.0 + Redis Cache       │
└─────────────────────────────────────────────────────┘
```

### 1.1 Stack Tecnológico

| Capa | Tecnología | Versión |
|------|-----------|---------|
| Frontend | React + Vite | 18+ / 5+ |
| Estilos | TailwindCSS | 3+ |
| Estado | Redux Toolkit | 2+ |
| Backend | Node.js + Express | 18+ LTS / 4.18+ |
| ORM | Sequelize | 6.37+ |
| Base de Datos | MySQL | 8.0+ |
| Cache | Node-Cache (en memoria) | 2+ |
| Autenticación | JWT + bcrypt + TOTP | - |
| Mapas | Leaflet + OpenStreetMap | - |

## 2. Estructura del Proyecto

```
E:\DEV\Basic TMS\
├── backend/
│   ├── src/
│   │   ├── application/        # Casos de uso, servicios
│   │   │   └── services/       # Lógica de negocio
│   │   ├── domain/             # Entidades, reglas de negocio
│   │   │   └── entities/       # Entidades del dominio
│   │   ├── infrastructure/     # Persistencia, cache, APIs externas
│   │   │   ├── cache/          # Módulo de caché
│   │   │   └── database/       # Modelos, repositorios, seeds
│   │   ├── presentation/       # Controladores, middlewares, rutas
│   │   │   ├── controllers/    # Handlers HTTP
│   │   │   ├── middlewares/    # Auth, seguridad, validación
│   │   │   └── routes/         # Definición de rutas
│   │   ├── shared/             # Utilidades, errores, logger
│   │   └── config/             # Configuración global
│   ├── tests/
│   │   ├── unit/               # Tests unitarios
│   │   └── integration/        # Tests de integración
│   └── uploads/                # Archivos subidos
├── frontend/
│   ├── src/
│   │   ├── components/         # Componentes React
│   │   │   ├── ui/             # Componentes reutilizables
│   │   │   ├── layout/         # Layouts, sidebar, header
│   │   │   └── ...             # Componentes por módulo
│   │   ├── pages/              # Páginas por módulo
│   │   ├── store/              # Slice de Redux
│   │   ├── api/                # Módulos Axios
│   │   ├── hooks/              # Custom hooks
│   │   └── utils/              # Utilidades
│   └── public/                 # Estáticos, PWA
├── database/
│   └── schema.sql              # Esquema completo DB
└── docs/
    ├── architecture/           # Documentación arquitectura
    ├── deployment/             # Guías de despliegue
    ├── user-manual.md          # Manual de usuario
    └── technical-manual.md     # Manual técnico
```

## 3. Base de Datos

### 3.1 Esquemas (10)

| Esquema | Tablas | Propósito |
|---------|--------|-----------|
| core | 5 | Agencias, sucursales, usuarios, roles, módulos |
| clientes | 2 | Clientes, contactos |
| operaciones | 6 | Remesas, remisiones, rutas, ciudades |
| transporte | 6 | Manifiestos, manifiesto_remesas, conductores, vehículos |
| seguimiento | 4 | Tracking GPS, eventos, novedades |
| facturacion | 5 | Facturas, conceptos, pagos, cartera |
| contabilidad | 4 | Liquidaciones, cuentas, anticipos, retenciones |
| archivos | 2 | Documentos adjuntos |
| seguridad | 3 | Auditoría, intentos login, tokens |
| config | 7 | Parámetros, catálogos, plantillas XML |

### 3.2 Convenciones

- **PKs**: UUID v4 (CHAR(36))
- **Timestamps**: `created_at`, `updated_at`, `deleted_at`
- **Soft delete**: `paranoid: true` en Sequelize
- **Estados**: ENUMs a nivel de base de datos
- **Índices**: 82+ índices compuestos en tablas críticas

### 3.3 Backup
```sql
mysqldump -u root -p tms_enterprise > backup_$(date +%Y%m%d).sql
```

## 4. API REST

### 4.1 Convenciones

| Aspecto | Convención |
|---------|------------|
| Base URL | `/api/v1` |
| Formato | JSON |
| Autenticación | Bearer JWT (access + refresh) |
| Paginación | `?page=1&limit=20` |
| Filtros | Query params: `?estado=activo&search=texto` |
| Ordenamiento | `?sort=created_at&order=DESC` |
| Errores | `{ error: true, message, code, details }` |
| Códigos HTTP | 200, 201, 400, 401, 403, 404, 409, 429, 500 |

### 4.2 Endpoints (80+)

Ver documentación Swagger en `/api/v1/docs` (servidor corriendo).

### 4.3 Middleware Chain

```
Request → Helmet → CORS → Rate Limit → Slow Down → HPP
  → Compression → JSON Parse → Cookie Parser → Sanitize
  → Morgan → Request Logger → Auth (JWT) → RBAC → Router
  → Controller → Service → Repository → DB
  → Response (JSON) → Audit Log → Cache
```

## 5. Despliegue

### 5.1 Prerrequisitos
- Node.js 18+ LTS
- MySQL 8.0+
- Nginx (recomendado para producción)
- PM2 (gestor de procesos)

### 5.2 Backend
```bash
cd backend
npm install --production
cp .env.example .env
# Configurar variables de entorno
npm run migrate
npm run seed
npm start  # o pm2 start server.js --name tms-api
```

### 5.3 Frontend
```bash
cd frontend
npm install
npm run build  # Genera /dist
# Servir con Nginx apuntando a /dist
```

### 5.4 Nginx Config (Producción)
```nginx
server {
    listen 80;
    server_name tmsenterprise.com;

    # Frontend estático
    location / {
        root /var/www/tms/frontend/dist;
        try_files $uri $uri/ /index.html;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # API
    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Archivos estáticos
    location /uploads/ {
        alias /var/www/tms/backend/uploads/;
        expires 1d;
    }
}
```

## 6. Mantenimiento

### 6.1 Comandos Útiles
```bash
# Logs en tiempo real
pm2 logs tms-api

# Monitoreo
pm2 monit

# Reinicio
pm2 restart tms-api

# Migraciones
npm run migrate
npm run migrate:rollback

# Respaldo BD
mysqldump -u root -p tms_enterprise > backup.sql
```

### 6.2 Tareas Programadas (node-cron)
- Backup diario de BD (03:00 AM)
- Limpieza de tokens expirados (diario)
- Marcación de facturas vencidas (diario)
- Generación de reportes (semanal)

### 6.3 Logs
| Archivo | Ubicación | Rotación |
|---------|-----------|----------|
| App logs | `backend/logs/` | Diaria, 30 días |
| Access logs | Morgan → Winston | Integrado |
| Auditoría | Tabla `auditoria` | Indefinido |
| Error logs | Winston error.log | 30 días |

## 7. Monitoreo

### 7.1 Health Check
```bash
curl https://api.tmsenterprise.com/api/v1/health
# Respuesta: { "status": "ok", "uptime": 12345, "environment": "production" }
```

### 7.2 Indicadores a Monitorear
- Tiempo de respuesta API (< 200ms objetivo)
- Tasa de error (< 1%)
- Uptime del servidor
- Conexiones BD activas
- Uso de memoria Node.js

## 8. Seguridad

- JWT expiry: 15 min (access), 7 días (refresh)
- bcrypt salt rounds: 12
- Rate limit: 100 req/min (global), 10 req/15min (auth)
- CSP estricto, X-Frame-Options DENY
- HSTS preload habilitado
- Auditoría completa de operaciones
- Soft delete en todas las tablas

## 9. Troubleshooting

### Error de conexión BD
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
→ Verificar que MySQL esté corriendo: `net start MySQL80`

### Token expirado
```
Error: jwt expired
```
→ El frontend renueva automáticamente con refresh token

### Rate limit excedido
```
429: Too many requests
```
→ Esperar 1 minuto (o 15 min para login)

### Puerto en uso
```
Error: listen EADDRINUSE :::3000
```
→ `netstat -ano | findstr :3000` → `taskkill /PID <PID> /F`

## 10. Pruebas

```bash
# Backend
cd backend
npm test              # Unit tests
npm run test:coverage # Coverage report
npx jest --watch      # Watch mode

# Frontend
cd frontend
npx vitest            # Unit + component tests
npx vitest --coverage # Coverage report
```
