# Starts the desktop app:
#   powershell -ExecutionPolicy Bypass -File .\start.ps1
Set-Location $PSScriptRoot
npm run electron:dev
