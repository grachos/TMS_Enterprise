# Guía de Despliegue en Hostinger

> ⚠ **Antes del deploy en producción, ejecute el entorno local primero:**
> ```powershell
> .\scripts\setup-local.ps1    # Configuración única (dependencias, BD, .env)
> .\start-dev.ps1              # Iniciar backend (puerto 3000) + frontend (puerto 5173)
> ```
> Valide la aplicación en http://localhost:5173 antes de pasar a producción.

## Requisitos del Plan

### Recomendado: VPS Hostinger
- **Plan**: KVM 2 (2 vCPU, 4GB RAM, 100GB SSD)
- **SO**: Ubuntu 22.04 LTS
- **Node.js**: 20.x LTS
- **MySQL**: 8.0+
- **Nginx**: Última versión estable
- **PM2**: Gestor de procesos Node.js

### Mínimo: Hostinger Shared
- **Plan**: Business Shared Hosting
- **Node.js**: Soporte vía Hostinger Node.js Selector
- **MySQL**: 1-2 bases de datos
- **Limitaciones**: Sin SSH root, sin PM2 cluster

---

## 1. Preparación del Proyecto

### 1.1 Variables de Entorno

```bash
# backend/.env
NODE_ENV=production
PORT=3000
API_PREFIX=/api/v1

DB_HOST=localhost
DB_PORT=3306
DB_NAME=tms_enterprise
DB_USER=tms_user
DB_PASSWORD=secure_password_here

JWT_SECRET=your-256-bit-secret-key-change-in-production
JWT_REFRESH_SECRET=your-256-bit-refresh-secret-key
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

CORS_ORIGIN=https://tms.tudominio.com
RATE_LIMIT_MAX=100
LOG_LEVEL=warn
```

### 1.2 Compilar Frontend

```bash
cd frontend
npm install
npm run build
# Se genera frontend/dist/
```

---

## 2. Despliegue Manual (VPS)

### 2.1 Conectar via SSH

```bash
ssh usuario@tms.tudominio.com
```

### 2.2 Instalar Dependencias del Sistema

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx mysql-server nodejs npm git
sudo npm install -g pm2
```

### 2.3 Configurar MySQL

```bash
sudo mysql_secure_installation
sudo mysql -u root -p

CREATE DATABASE tms_enterprise CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'tms_user'@'localhost' IDENTIFIED BY 'secure_password_here';
GRANT ALL PRIVILEGES ON tms_enterprise.* TO 'tms_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 2.4 Subir Código

```bash
# Opción 1: Git (recomendado)
git clone https://github.com/tuempresa/tms-enterprise.git /var/www/tms
cd /var/www/tms

# Opción 2: FTP
# Subir archivos a /var/www/tms via FileZilla/WinSCP
```

### 2.5 Instalar Dependencias Backend

```bash
cd /var/www/tms/backend
npm install --production
cp .env.example .env
nano .env  # Configurar variables de producción
```

### 2.6 Ejecutar Migraciones

```bash
cd /var/www/tms/backend
npm run migrate
npm run seed  # Datos iniciales
```

### 2.7 Iniciar con PM2

```bash
cd /var/www/tms/backend
pm2 start server.js --name tms-api -i max
pm2 save
pm2 startup systemd  # Iniciar automáticamente al boot
```

### 2.8 Configurar Nginx como Reverse Proxy

```nginx
# /etc/nginx/sites-available/tms
server {
    listen 80;
    server_name tms.tudominio.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name tms.tudominio.com;

    # SSL (Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/tms.tudominio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tms.tudominio.com/privkey.pem;

    # Static files (Frontend)
    root /var/www/tms/frontend/dist;
    index index.html;

    # SPA - Todas las rutas al index
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API Proxy
    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Uploads
    location /uploads/ {
        alias /var/www/tms/backend/uploads/;
    }

    # Cache estático
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff2?)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 2.9 Habilitar Sitio

```bash
sudo ln -s /etc/nginx/sites-available/tms /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 2.10 SSL con Let's Encrypt

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d tms.tudominio.com
```

---

## 3. Script de Despliegue Automático

### deploy.sh

```bash
#!/bin/bash

echo "🚀 Iniciando despliegue de TMS Enterprise..."

# Variables
REPO_DIR="/var/www/tms"
BRANCH="main"

# 1. Actualizar código
echo "📦 Actualizando código..."
cd $REPO_DIR
git pull origin $BRANCH

# 2. Backend
echo "🔧 Instalando dependencias backend..."
cd $REPO_DIR/backend
npm install --production
npm run migrate

# 3. Frontend
echo "🎨 Construyendo frontend..."
cd $REPO_DIR/frontend
npm install
npm run build

# 4. Reiniciar servicios
echo "🔄 Reiniciando servicios..."
pm2 restart tms-api
sudo systemctl reload nginx

echo "✅ Despliegue completado!"
```

---

## 4. Pipeline CI/CD (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Hostinger

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Build Frontend
        run: |
          cd frontend
          npm ci
          npm run build
          
      - name: Deploy via SSH
        uses: appleboy/ssh-action@v1.0.0
        with:
          host: ${{ secrets.HOSTINGER_HOST }}
          username: ${{ secrets.HOSTINGER_USER }}
          key: ${{ secrets.HOSTINGER_SSH_KEY }}
          script: |
            cd /var/www/tms
            git pull origin main
            cd backend && npm install --production && npm run migrate
            cd ../frontend && npm install && npm run build
            pm2 restart tms-api
```

---

## 5. Monitoreo

### PM2 Monitoring
```bash
pm2 monit
pm2 logs tms-api
pm2 status
```

### Nginx Logs
```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Aplicación Logs
```bash
tail -f /var/www/tms/backend/logs/combined.log
tail -f /var/www/tms/backend/logs/error.log
```

---

## 6. Backup

### Script de Backup Automático

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/tms"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="tms_enterprise"

mkdir -p $BACKUP_DIR

# Backup MySQL
mysqldump -u tms_user -p'password' $DB_NAME | gzip > $BACKUP_DIR/db_$DATE.sql.gz

# Backup Uploads
tar -czf $BACKUP_DIR/uploads_$DATE.tar.gz /var/www/tms/backend/uploads/

# Backup Config
cp /var/www/tms/backend/.env $BACKUP_DIR/env_$DATE.backup

# Retener solo 30 días
find $BACKUP_DIR -name "*.gz" -mtime +30 -delete
find $BACKUP_DIR -name "*.backup" -mtime +30 -delete

echo "Backup completado: $DATE"
```

### Cron Job (diario a las 2 AM)
```bash
0 2 * * * /var/www/tms/scripts/backup.sh >> /var/log/tms-backup.log 2>&1
```

---

## 7. URLs del Sistema

| Recurso | URL |
|---------|-----|
| Frontend | https://tms.tudominio.com |
| API | https://tms.tudominio.com/api/v1 |
| API Docs | https://tms.tudominio.com/api/v1/docs |
| Health Check | https://tms.tudominio.com/api/v1/health |

---

## 8. Troubleshooting

### "502 Bad Gateway"
```bash
# Verificar que la API esté corriendo
pm2 status
# Verificar logs de Nginx
sudo tail -f /var/log/nginx/error.log
```

### "Cannot connect to database"
```bash
# Verificar MySQL
sudo systemctl status mysql
# Verificar credenciales
mysql -u tms_user -p -e "SELECT 1"
```

### "413 Request Entity Too Large"
```nginx
# En nginx configuration
client_max_body_size 50M;
```

### Permisos de archivos
```bash
sudo chown -R www-data:www-data /var/www/tms
sudo chmod -R 755 /var/www/tms
sudo chmod -R 775 /var/www/tms/backend/uploads
```
