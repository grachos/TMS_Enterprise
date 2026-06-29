param(
    [string]$DbPassword = "root123",
    [string]$DbName = "tms_enterprise"
)

$ErrorActionPreference = "Stop"
$rootDir = Split-Path -Parent (Split-Path -Parent $PSCommandPath)
$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  TMS Enterprise - Setup Local" -ForegroundColor Cyan
Write-Host "  $timestamp" -ForegroundColor Gray
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# ==============================
# CHECK PREREQUISITES
# ==============================
Write-Host "[1/6] Verificando prerequisitos..." -ForegroundColor Yellow

$hasNode = Get-Command node -ErrorAction SilentlyContinue
$hasNpm = Get-Command npm -ErrorAction SilentlyContinue
$hasMysql = Get-Command mysql -ErrorAction SilentlyContinue

if (-not $hasNode) {
    Write-Host "  ERROR: Node.js no encontrado. Instale Node.js 18+ LTS desde https://nodejs.org" -ForegroundColor Red
    exit 1
}
$nodeVersion = node -v
Write-Host "  ✓ Node.js $nodeVersion" -ForegroundColor Green

if (-not $hasNpm) {
    Write-Host "  ERROR: npm no encontrado." -ForegroundColor Red
    exit 1
}
$npmVersion = npm -v
Write-Host "  ✓ npm v$npmVersion" -ForegroundColor Green

if (-not $hasMysql) {
    Write-Host "  ⚠ MySQL CLI no encontrado. Asegúrese de tener MySQL 8.0+ instalado y corriendo." -ForegroundColor Yellow
    Write-Host "    Descargar: https://dev.mysql.com/downloads/installer/" -ForegroundColor Yellow
} else {
    Write-Host "  ✓ MySQL CLI disponible" -ForegroundColor Green
}

# ==============================
# CHECK .ENV FILES
# ==============================
Write-Host "[2/6] Configurando variables de entorno..." -ForegroundColor Yellow

$backendEnv = Join-Path $rootDir "backend\.env"
if (-not (Test-Path $backendEnv)) {
    $exampleEnv = Join-Path $rootDir "backend\.env.example"
    if (Test-Path $exampleEnv) {
        Copy-Item $exampleEnv $backendEnv
        Write-Host "  ✓ .env creado desde .env.example (revise las credenciales)" -ForegroundColor Green
    } else {
        Write-Host "  ⚠ No se encontró .env.example. Cree backend\.env manualmente." -ForegroundColor Yellow
    }
} else {
    Write-Host "  ✓ backend\.env ya existe" -ForegroundColor Green
}

$frontendEnv = Join-Path $rootDir "frontend\.env"
if (-not (Test-Path $frontendEnv)) {
    @"
VITE_API_URL=http://localhost:3000/api/v1
VITE_APP_NAME=TMS Enterprise
VITE_APP_VERSION=1.0.0
VITE_MAP_PROVIDER=openstreetmap
"@ | Set-Content $frontendEnv -Encoding UTF8
    Write-Host "  ✓ frontend\.env creado" -ForegroundColor Green
} else {
    Write-Host "  ✓ frontend\.env ya existe" -ForegroundColor Green
}

# ==============================
# INSTALL DEPENDENCIES
# ==============================
Write-Host "[3/6] Instalando dependencias del backend..." -ForegroundColor Yellow
Set-Location (Join-Path $rootDir "backend")
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "  ERROR: Falló npm install en backend" -ForegroundColor Red
    exit 1
}
Write-Host "  ✓ Dependencias backend instaladas" -ForegroundColor Green

Write-Host "[4/6] Instalando dependencias del frontend..." -ForegroundColor Yellow
Set-Location (Join-Path $rootDir "frontend")
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "  ERROR: Falló npm install en frontend" -ForegroundColor Red
    exit 1
}
Write-Host "  ✓ Dependencias frontend instaladas" -ForegroundColor Green

# ==============================
# DATABASE SETUP
# ==============================
Write-Host "[5/6] Inicializando base de datos..." -ForegroundColor Yellow
Set-Location $rootDir

# Intentar crear BD si mysql CLI está disponible
if ($hasMysql) {
    try {
        $createDb = "CREATE DATABASE IF NOT EXISTS $DbName CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
        mysql -u root -p$DbPassword -e $createDb 2>$null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "  ✓ Base de datos '$DbName' creada/verificada" -ForegroundColor Green

            # Importar schema
            $schemaFile = Join-Path $rootDir "database\schema.sql"
            if (Test-Path $schemaFile) {
                mysql -u root -p$DbPassword $DbName -e "source $schemaFile" 2>$null
                Write-Host "  ✓ Schema importado" -ForegroundColor Green
            }

            # Ejecutar seed via backend
            Set-Location (Join-Path $rootDir "backend")
            npm run seed 2>$null
            Write-Host "  ✓ Seed data cargada" -ForegroundColor Green
        }
    } catch {
        Write-Host "  ⚠ No se pudo configurar la BD automáticamente. Hágalo manualmente:" -ForegroundColor Yellow
        Write-Host "    1. mysql -u root -p -e 'CREATE DATABASE $DbName;'" -ForegroundColor Gray
        Write-Host "    2. mysql -u root -p $DbName < database\schema.sql" -ForegroundColor Gray
        Write-Host "    3. cd backend && npm run seed" -ForegroundColor Gray
    }
} else {
    Write-Host "  ⚠ MySQL CLI no disponible. Configure la BD manualmente." -ForegroundColor Yellow
}

# ==============================
# CREATE SHORTCUTS
# ==============================
Write-Host "[6/6] Creando accesos directos..." -ForegroundColor Yellow

# Start script
$startScript = @"
`$rootDir = Split-Path -Parent `$PSCommandPath

Start-Process powershell -ArgumentList "-NoExit -Command cd '$rootDir\backend'; npm run dev" -WindowStyle Normal
Start-Process powershell -ArgumentList "-NoExit -Command cd '$rootDir\frontend'; npm run dev" -WindowStyle Normal

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  TMS Enterprise iniciado" -ForegroundColor Cyan
Write-Host "  Backend:  http://localhost:3000" -ForegroundColor Green
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
"@

$startFile = Join-Path $rootDir "start-dev.ps1"
Set-Content $startFile $startScript -Encoding UTF8
Write-Host "  ✓ start-dev.ps1 creado" -ForegroundColor Green

# ==============================
# SUMMARY
# ==============================
Set-Location $rootDir
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SETUP COMPLETADO" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Para iniciar el entorno de desarrollo:" -ForegroundColor White
Write-Host "  ---------------------------------------" -ForegroundColor Gray
Write-Host "  .\start-dev.ps1" -ForegroundColor Green
Write-Host ""
Write-Host "  Backend:  http://localhost:3000" -ForegroundColor Green
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "  API Docs: http://localhost:3000/api/v1/docs" -ForegroundColor Green
Write-Host ""
Write-Host "  Credenciales por defecto:" -ForegroundColor Gray
Write-Host "  Email:    admin@tms.com" -ForegroundColor Gray
Write-Host "  Password: admin123" -ForegroundColor Gray
Write-Host "========================================" -ForegroundColor Cyan
