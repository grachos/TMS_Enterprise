param(
    [string]$Host = "",
    [string]$User = "root",
    [int]$Port = 22,
    [string]$RemotePath = "/var/www/tms",
    [switch]$SkipBuild,
    [switch]$SkipMigrations
)

$ErrorActionPreference = "Stop"
$rootDir = Split-Path -Parent (Split-Path -Parent $PSCommandPath)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  TMS Enterprise - Deploy Hostinger" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Validar conexión SSH
if (-not $Host) {
    $Host = Read-Host "Ingrese la IP/Dominio del servidor Hostinger"
}
Write-Host "Conectando a $User@$Host:$Port..." -ForegroundColor Yellow

# 1. Build frontend
if (-not $SkipBuild) {
    Write-Host "[1/4] Build frontend..." -ForegroundColor Yellow
    Set-Location (Join-Path $rootDir "frontend")
    npm run build
    Write-Host "  ✓ Frontend build completado" -ForegroundColor Green
}

# 2. Sync backend + frontend dist
Write-Host "[2/4] Sincronizando archivos al servidor..." -ForegroundColor Yellow

$excludeList = @(
    "--exclude=node_modules"
    "--exclude=.env"
    "--exclude=logs"
    "--exclude=uploads"
    "--exclude=tests"
    "--exclude=.git"
)

$remoteBackend = "$RemotePath/backend"
$remoteFrontend = "$RemotePath/frontend"

# Backend
Set-Location $rootDir
$backendRsync = "rsync -avz -e 'ssh -p $Port' $excludeList --include='backend/**' --exclude='*' ./ $User@`"$Host`":$RemotePath/"
Write-Host "  Sincronizando backend..." -ForegroundColor Gray
Invoke-Expression $backendRsync

# Frontend dist
$frontendRsync = "rsync -avz -e 'ssh -p $Port' ./frontend/dist/ $User@`"$Host`":$remoteFrontend/dist/"
Write-Host "  Sincronizando frontend (build)..." -ForegroundColor Gray
Invoke-Expression $frontendRsync

Write-Host "  ✓ Archivos sincronizados" -ForegroundColor Green

# 3. Instalar dependencias + migraciones
Write-Host "[3/4] Configurando servidor remoto..." -ForegroundColor Yellow

$commands = @(
    "cd $remoteBackend && npm install --omit=dev",
    "cd $remoteBackend && cp .env.production .env || true"
)

if (-not $SkipMigrations) {
    $commands += "cd $remoteBackend && npm run migrate"
}

$sshCmd = "ssh -p $Port $User@$Host `"$($commands -join ' && ')`""
Invoke-Expression $sshCmd
Write-Host "  ✓ Servidor configurado" -ForegroundColor Green

# 4. Reiniciar servicios
Write-Host "[4/4] Reiniciando servicios..." -ForegroundColor Yellow
$restartCmd = "ssh -p $Port $User@$Host 'pm2 restart tms-backend && pm2 restart tms-frontend || pm2 start ecosystem.config.js --env production'"
Invoke-Expression $restartCmd
Write-Host "  ✓ Servicios reiniciados" -ForegroundColor Green

# 5. Health check
Write-Host "[5/5] Verificando despliegue..." -ForegroundColor Yellow
Start-Sleep 3
try {
    $health = Invoke-WebRequest -Uri "http://$Host/api/v1/health" -TimeoutSec 10
    if ($health.StatusCode -eq 200) {
        Write-Host "  ✓ Health check OK" -ForegroundColor Green
    }
} catch {
    Write-Host "  ⚠ Health check falló. Verifique el servidor manualmente." -ForegroundColor Yellow
}

Set-Location $rootDir
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DEPLOY COMPLETADO" -ForegroundColor Green
Write-Host "  https://$Host" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
