$ErrorActionPreference = "Stop"

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  throw "Cannot find npm. Please ensure Node.js is installed and added to your system PATH."
}

$portInUse = netstat -ano | Select-String ":5001\s+.*LISTENING"
if ($portInUse) {
  Write-Host "Port 5001 is already in use. Backend may already be running."
  Write-Host $portInUse
  Write-Host "Open http://localhost:5001 to verify, or stop the process before starting a new one."
  exit 0
}

Write-Host "Starting Backend..." -ForegroundColor Green
Set-Location "$PSScriptRoot\backend"
npm run dev
