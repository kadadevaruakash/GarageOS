# Quick script to check if the server is running
Write-Host "Checking if GarageOS server is running..." -ForegroundColor Cyan

$port = 3000
$connection = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue

if ($connection) {
    Write-Host "✓ Server is running on port $port" -ForegroundColor Green
    Write-Host "Open http://localhost:$port in your browser" -ForegroundColor Yellow
} else {
    Write-Host "✗ Server is NOT running on port $port" -ForegroundColor Red
    Write-Host ""
    Write-Host "To start the server, run:" -ForegroundColor Cyan
    Write-Host "  npm run dev" -ForegroundColor White
    Write-Host ""
    Write-Host "Then wait for the message: '✓ Ready in X seconds'" -ForegroundColor Yellow
}

