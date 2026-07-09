# PowerShell script to start the frontend without typing folder names manually.
$scriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location "$scriptRoot\sawitmon-frontend"
if (-Not (Test-Path node_modules)) {
    Write-Host 'Installing frontend dependencies...'
    npm install
}
Write-Host 'Starting frontend dev server...'
npm run dev
