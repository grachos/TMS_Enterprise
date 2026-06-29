$rootDir = Split-Path -Parent (Split-Path -Parent $PSCommandPath)

# Kill any existing node on port 3000
$proc = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
if ($proc) { Get-Process -Id $proc.OwningProcess -ErrorAction SilentlyContinue | Stop-Process -Force }

Set-Location "$rootDir\backend"
$env:NODE_ENV = 'development'
$env:DB_PORT = '3307'

# Start server in background
$psJob = Start-Job -ScriptBlock {
  param($dir)
  Set-Location $dir
  $env:NODE_ENV = 'development'
  $env:DB_PORT = '3307'
  node server.js
} -ArgumentList "$rootDir\backend"

# Wait for startup
Start-Sleep 6

# Test health
try {
  $health = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/health'
  Write-Host "`n=== HEALTH CHECK ===" -ForegroundColor Green
  $health | ConvertTo-Json
} catch {
  Write-Host "Health check FAILED: $_" -ForegroundColor Red
  Receive-Job $psJob
  exit 1
}

# Test login
try {
  $login = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/auth/login' -Method Post `
    -Body '{"email":"admin@tms.com","password":"admin123"}' `
    -ContentType 'application/json'
  Write-Host "`n=== LOGIN ===" -ForegroundColor Green
  $login | ConvertTo-Json -Depth 3
  Write-Host "`n✅ LOGIN EXITOSO" -ForegroundColor Green
} catch {
  Write-Host "Login FAILED:" -ForegroundColor Red
  $_.Exception.Response | ConvertTo-Json -Depth 3
  Receive-Job $psJob
}

# Keep server running for user
Write-Host "`nServidor corriendo en http://localhost:3000" -ForegroundColor Cyan
Write-Host "Job ID: $($psJob.Id)" -ForegroundColor Gray
