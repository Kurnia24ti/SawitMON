# PowerShell script to start the backend without typing folder names manually.
$scriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location "$scriptRoot\sawitmon-backend"
if (-Not (Test-Path vendor)) {
    Write-Host 'Installing backend dependencies...'
    composer install
}
Write-Host 'Starting Laravel dev server...'
php artisan serve
