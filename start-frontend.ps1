$ErrorActionPreference = "Stop"

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  throw "Cannot find npm. Please ensure Node.js is installed and added to your system PATH."
}

$portInUse = netstat -ano | Select-String ":3000\s+.*LISTENING"
if ($portInUse) {
  Write-Host "Port 3000 is already in use. Frontend may already be running."
  Write-Host $portInUse
  Write-Host "Open http://127.0.0.1:3000 to verify, or stop the process before starting a new one."
  exit 0
}

Write-Host "Starting Frontend..." -ForegroundColor Green
Set-Location "$PSScriptRoot\frontend"
npm run dev
