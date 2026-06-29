param(
    [switch]$NoFrontend,
    [switch]$NoBackend,
    [string]$DbPort = "3307"
)

$rootDir = Split-Path -Parent $PSCommandPath
$env:DB_PORT = $DbPort

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  TMS Enterprise - Inicio Rápido" -ForegroundColor Cyan
Write-Host "  DB Port: $DbPort" -ForegroundColor Gray
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar Node.js
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Node.js no encontrado" -ForegroundColor Red
    exit 1
}

# Verificar .env
$backendEnv = Join-Path $rootDir "backend\.env"
if (-not (Test-Path $backendEnv)) {
    Write-Host "ERROR: backend\.env no encontrado. Ejecute scripts\setup-local.ps1 primero." -ForegroundColor Red
    exit 1
}

# Asegurar DB_PORT en .env
$envContent = Get-Content $backendEnv -Raw
if ($envContent -notmatch "DB_PORT=$DbPort") {
    Add-Content $backendEnv "`nDB_PORT=$DbPort" -Force
}

# Iniciar Backend
if (-not $NoBackend) {
    Write-Host "Iniciando backend en puerto 3000..." -ForegroundColor Yellow
    $backendJob = Start-Job -ScriptBlock {
        param($dir, $port)
        Set-Location $dir
        $env:NODE_ENV = 'development'
        $env:DB_PORT = $port
        node server.js
    } -ArgumentList "$rootDir\backend", $DbPort
    Start-Sleep 5
    try {
        $health = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/health' -ErrorAction Stop
        Write-Host "  ✓ Backend corriendo en http://localhost:3000" -ForegroundColor Green
    } catch {
        Write-Host "  ⚠ Backend no responde, verifique conexión BD" -ForegroundColor Yellow
    }
}

# Iniciar Frontend
if (-not $NoFrontend) {
    Write-Host "Iniciando frontend en puerto 5173..." -ForegroundColor Yellow
    $frontendJob = Start-Process powershell -ArgumentList "-NoExit -Command Set-Location '$rootDir\frontend'; npm run dev" -WindowStyle Normal -PassThru
    Start-Sleep 3
    Write-Host "  ✓ Frontend corriendo en http://localhost:5173" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Sistema iniciado" -ForegroundColor Green
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "  Backend:  http://localhost:3000" -ForegroundColor Green
Write-Host "  API Docs: http://localhost:3000/api/v1/health" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Credenciales: admin@tms.com / admin123" -ForegroundColor Gray
Write-Host "Use 'Stop-Job' para detener el backend" -ForegroundColor Gray
