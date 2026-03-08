# COMPLETE RESTORATION SCRIPT for backup_MVP_COMPLETE_20251117_151231
# Use this to restore your entire project to this backup state

Write-Host "🔄 RESTORING COMPLETE PROJECT FROM BACKUP" -ForegroundColor Red
Write-Host "Backup: backup_MVP_COMPLETE_20251117_151231" -ForegroundColor Yellow
Write-Host "Timestamp: 11/17/2025 15:18:23" -ForegroundColor Yellow

# Safety confirmation
$confirm = Read-Host "
🚨 This will OVERWRITE all current files. Type 'RESTORE-MVP' to continue"
if ($confirm -ne 'RESTORE-MVP') {
    Write-Host "❌ Restoration cancelled" -ForegroundColor Yellow
    exit 1
}

Write-Host "
✅ Starting complete restoration..." -ForegroundColor Green

# Stop any running processes
Write-Host "Stopping any running servers..." -ForegroundColor Yellow
taskkill /f /im node.exe 2>$null

# Restore frontend
if (Test-Path "backup_MVP_COMPLETE_20251117_151231\src") {
    Write-Host "Restoring frontend (src/)..." -ForegroundColor Green
    Remove-Item -Path "src" -Recurse -Force -ErrorAction SilentlyContinue
    Copy-Item -Path "backup_MVP_COMPLETE_20251117_151231\src" -Destination "src" -Recurse -Force
    Write-Host "✅ Frontend restored - components, pages, styles, services" -ForegroundColor Green
}

# Restore backend
if (Test-Path "backup_MVP_COMPLETE_20251117_151231\server") {
    Write-Host "Restoring backend (server/)..." -ForegroundColor Green
    Remove-Item -Path "server" -Recurse -Force -ErrorAction SilentlyContinue
    Copy-Item -Path "backup_MVP_COMPLETE_20251117_151231\server" -Destination "server" -Recurse -Force
    Write-Host "✅ Backend restored - API, controllers, database schema" -ForegroundColor Green
}

# Restore configuration files
Write-Host "Restoring configuration files..." -ForegroundColor Green
$configFiles = @(
    "package.json", "package-lock.json", "vite.config.ts", "tsconfig.json",
    "tsconfig.node.json", "index.html", "tailwind.config.js"
)

foreach ($file in $configFiles) {
    if (Test-Path "backup_MVP_COMPLETE_20251117_151231\$file") {
        Copy-Item -Path "backup_MVP_COMPLETE_20251117_151231\$file" -Destination "$file" -Force
        Write-Host "✅ $file" -ForegroundColor Gray
    }
}

# Restore environment files
Get-ChildItem -Path "backup_MVP_COMPLETE_20251117_151231" -Filter ".env*" | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination "$($_.Name)" -Force
    Write-Host "✅ $($_.Name)" -ForegroundColor Gray
}

# Restore public assets
if (Test-Path "backup_MVP_COMPLETE_20251117_151231\public") {
    Write-Host "Restoring public assets..." -ForegroundColor Green
    Remove-Item -Path "public" -Recurse -Force -ErrorAction SilentlyContinue
    Copy-Item -Path "backup_MVP_COMPLETE_20251117_151231\public" -Destination "public" -Recurse -Force
    Write-Host "✅ Public assets restored" -ForegroundColor Green
}

Write-Host "
🎉 RESTORATION COMPLETE!" -ForegroundColor Green
Write-Host "All files have been restored to the backup state." -ForegroundColor White
Write-Host "" -ForegroundColor White
Write-Host "🚀 NEXT STEPS:" -ForegroundColor Cyan
Write-Host "1. Install dependencies: npm install" -ForegroundColor White
Write-Host "2. Start frontend: npm run dev" -ForegroundColor White
Write-Host "3. Start backend: cd server && npm run dev" -ForegroundColor White
Write-Host "4. Test that Stripe payments and email capture work" -ForegroundColor White
Write-Host "" -ForegroundColor White
Write-Host "📋 VERIFICATION CHECKLIST:" -ForegroundColor Yellow
Write-Host "✅ Landing page loads with correct styling" -ForegroundColor White
Write-Host "✅ Pricing cards display properly" -ForegroundColor White
Write-Host "✅ Free plan button scrolls to email capture" -ForegroundColor White
Write-Host "✅ Paid plans go to Stripe checkout" -ForegroundColor White
Write-Host "✅ Admin dashboard components exist" -ForegroundColor White
