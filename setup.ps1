# One-time setup. Run from the project folder:
#   powershell -ExecutionPolicy Bypass -File .\setup.ps1
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
foreach ($tool in 'node', 'npm') {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
        Write-Host "$tool is not installed. See Prerequisites in README.md." -ForegroundColor Red
        exit 1
    }
}
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host 'Setup failed. Read the first red error above.' -ForegroundColor Red
    exit 1
}
Write-Host 'Setup finished. Now run start.ps1.' -ForegroundColor Green
