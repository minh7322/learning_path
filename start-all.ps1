$ErrorActionPreference = "Stop"

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  throw "Cannot find npm. Please ensure Node.js is installed and added to your system PATH."
}

Write-Host "Starting Backend..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit -ExecutionPolicy Bypass -File `"$PSScriptRoot\start-backend.ps1`"" -WindowStyle Normal

Write-Host "Starting Frontend..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit -ExecutionPolicy Bypass -File `"$PSScriptRoot\start-frontend.ps1`"" -WindowStyle Normal

Write-Host "Both services are starting in separate windows!" -ForegroundColor Cyan
