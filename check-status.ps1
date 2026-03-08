# QUICK STATUS CHECK - Kinder Brain Development
Write-Host "🔍 Project Status Check" -ForegroundColor Cyan

# Check if servers are running
try {
    $health = Invoke-RestMethod -Uri "http://localhost:3001/api/health" -TimeoutSec 2
    Write-Host "✅ Backend: $($health.status) - $($health.message)" -ForegroundColor Green
} catch {
    Write-Host "❌ Backend: Not running on port 3001" -ForegroundColor Red
}

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 2
    Write-Host "✅ Frontend: Running on port 3000" -ForegroundColor Green
} catch {
    Write-Host "❌ Frontend: Not running on port 3000" -ForegroundColor Red
}

# Check critical files
$criticalFiles = @(
    "src/App.tsx",
    "src/components/PricingCards.tsx", 
    "src/pages/Landing.tsx",
    "src/pages/admin/AdminDashboard.tsx",
    "server/index.ts",
    "server/prisma/schema.prisma",
    ".env"
)

Write-Host "`n📁 Critical Files Check:" -ForegroundColor Yellow
foreach ($file in $criticalFiles) {
    if (Test-Path $file) {
        Write-Host "  ✅ $file" -ForegroundColor Green
    } else {
        Write-Host "  ❌ $file" -ForegroundColor Red
    }
}

# Check admin dashboard specifically
Write-Host "`n👨‍💼 Admin Dashboard Check:" -ForegroundColor Yellow
if (Test-Path "src/pages/admin/AdminDashboard.tsx") {
    Write-Host "  ✅ Admin Dashboard found in admin/ subdirectory" -ForegroundColor Green
    
    # Check if it's properly imported in App.tsx
    $appContent = Get-Content "src/App.tsx" -Raw
    if ($appContent -match "AdminDashboard") {
        Write-Host "  ✅ Admin Dashboard imported in App.tsx" -ForegroundColor Green
    } else {
        Write-Host "  ⚠️  Admin Dashboard not imported in App.tsx" -ForegroundColor Yellow
    }
} else {
    Write-Host "  ❌ Admin Dashboard not found" -ForegroundColor Red
}

# Check Prisma status
Write-Host "`n🗄️ Database Status:" -ForegroundColor Yellow
try {
    cd server
    $prismaStatus = npx prisma --version 2>&1
    Write-Host "  ✅ Prisma CLI: $($prismaStatus | Select-String 'prisma')" -ForegroundColor Green
    cd ..
} catch {
    Write-Host "  ❌ Prisma not working" -ForegroundColor Red
}

# Check backups
Write-Host "`n💾 Latest Backups:" -ForegroundColor Yellow
if (Test-Path "backups") {
    Get-ChildItem "backups" | Sort-Object LastWriteTime -Descending | Select-Object -First 5 | ForEach-Object {
        Write-Host "  📁 $($_.Name)" -ForegroundColor White
    }
} else {
    Write-Host "  ⚠️  No backups directory found" -ForegroundColor Yellow
}

Write-Host "`n🚀 Startup Command: npm run dev:full" -ForegroundColor Cyan
