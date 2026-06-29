# Fase 8: Optimización y Seguridad

## Seguridad (OWASP Top 10)

### A01 - Broken Access Control
- RBAC granular (12 roles, permisos por acción)
- `authMiddleware.js`: JWT verify + `authorize()` por rol + `requirePermission()` granular
- Auditoría en todas las operaciones de escritura

### A02 - Cryptographic Failures
- Passwords: bcrypt con salt rounds 12
- JWT: HS256 con secretos separados (access + refresh)
- TOTP para 2FA
- Headers HSTS (max-age 31536000, includeSubDomains, preload)

### A03 - Injection
- Sequelize ORM: parametrización automática de queries
- `sanitizeInput`: strips `< >` characters, trims all string inputs
- CSP estricto: `default-src 'self'`, `object-src 'none'`, `frame-src 'none'`

### A04 - Insecure Design
- Rate limiting: 100 req/min global, 10 req/15min auth
- `express-slow-down`: delays after 5 auth attempts
- CSRF protection via `csrf-csrf` double-submit cookie pattern

### A05 - Security Misconfiguration
- Helmet: X-Frame-Options DENY, X-Content-Type-Options nosniff
- CORS: origin whitelist, credentials habilitado
- No información de stack en errores de producción

### A06 - Vulnerable Components
- Dependencies auditadas regularmente
- Node >= 18 LTS
- Express con versiones parcheadas

### A07 - Auth Failures
- JWT expiry: 15 min (access), 7 days (refresh)
- Password change requiere contraseña actual
- Failed attempt tracking + account lockout
- Auth rate limit + slow down

### A08 - Data Integrity Failures
- UUID v4 como PK (no secuenciales)
- Soft delete en todas las tablas transaccionales
- Audit trail JSON por operación

### A09 - Logging Failures
- Winston con daily rotation (30 días retención)
- Morgan para HTTP access logs
- Auditoría por operación de escritura
- No logs de datos sensibles (passwords, tokens)

### A10 - SSRF
- Validación URLs entrantes
- Restricción de dominios en integraciones externas

## Optimización

### Base de Datos
- **82+ índices** compuestos en tablas críticas (remesas, manifiestos, facturas, auditoría)
- **Queries optimizadas**: consultas raw para KPIs de dashboard
- **Eager loading** con límite de 3 niveles de inclusión
- **Paginación**: default 20, máximo 100 registros

### Caching
- `node-cache` en memoria (TTL configurable por módulo)
  - Dashboard: 60s
  - Catálogos: 3600s (1 hora)
  - Remesas: 120s
  - Clientes/Usuarios: 300s
- Máximo 500 keys en caché
- Invalidación por patrón en escrituras

### Red
- **Compression**: nivel 6, threshold 1KB
- **Headers**: ETag, Last-Modified para archivos estáticos
- **Uploads**: max-age 1d con cache-control
- **HTTP/2** vía Nginx reverse proxy

### API
- Rate limit: 100 req/min global, 300 req/min autenticados
- Slow down progresivo en auth
- Proyección de campos en queries (`attributes` en Sequelize)
- HPP whitelist para parámetros permitidos

### Frontend (Build)
- Vite: tree-shaking, minificación automática
- Código legacy eliminado en build de producción
- Chunk splitting para rutas lazy

## Monitoreo
- Slow query threshold: 500ms (loggear)
- Uptime tracking en health check
- Auditoría completa de operaciones
- Logs rotados diariamente
