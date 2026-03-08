# Kinder Brain Development Project Analysis Script
# Save this as Analyze-Project.ps1 and run in your project root

Write-Host "=== Kinder Brain Development Project Analysis ===" -ForegroundColor Green
Write-Host "Analyzing project structure..." -ForegroundColor Yellow

# Check if we're in the project root
if (-not (Test-Path "package.json") -and -not (Test-Path "server")) {
    Write-Host "Error: Please run this script from the project root directory" -ForegroundColor Red
    exit 1
}

# 1. Check Frontend Structure
Write-Host "`n1. Frontend Structure Analysis:" -ForegroundColor Cyan
$frontendPaths = @(
    "src/components",
    "src/types",
    "src/services",
    "src/components/ParentDashboard",
    "src/App.tsx",
    "src/main.tsx",
    "vite.config.ts",
    "package.json"
)

foreach ($path in $frontendPaths) {
    if (Test-Path $path) {
        Write-Host "✓ $path" -ForegroundColor Green
    } else {
        Write-Host "✗ $path (Missing)" -ForegroundColor Red
    }
}

# 2. Check Backend Structure
Write-Host "`n2. Backend Structure Analysis:" -ForegroundColor Cyan
$backendPaths = @(
    "server/index.ts",
    "server/package.json",
    "server/tsconfig.json",
    "server/routes",
    "server/prisma/schema.prisma"
)

foreach ($path in $backendPaths) {
    if (Test-Path $path) {
        Write-Host "✓ $path" -ForegroundColor Green
    } else {
        Write-Host "✗ $path (Missing)" -ForegroundColor Red
    }
}

# 3. Check for Existing Parent Dashboard Components
Write-Host "`n3. Parent Dashboard Components Check:" -ForegroundColor Cyan
$parentDashboardPaths = @(
    "src/components/ParentDashboard",
    "src/components/ParentDashboard/ParentDashboard.tsx",
    "src/components/ParentDashboard/ParentDashboard.css",
    "src/types/parentTypes.ts",
    "src/services/parentApi.ts"
)

foreach ($path in $parentDashboardPaths) {
    if (Test-Path $path) {
        Write-Host "✓ $path" -ForegroundColor Green
        
        # If it's a file, show its size
        if (Test-Path $path -PathType Leaf) {
            $file = Get-Item $path
            Write-Host "  Size: $($file.Length) bytes, Modified: $($file.LastWriteTime)" -ForegroundColor Gray
        }
    } else {
        Write-Host "✗ $path (Missing)" -ForegroundColor Red
    }
}

# 4. Check Package.json for Dependencies
Write-Host "`n4. Dependency Analysis:" -ForegroundColor Cyan
if (Test-Path "package.json") {
    $packageJson = Get-Content "package.json" | ConvertFrom-Json
    Write-Host "Frontend Dependencies:" -ForegroundColor Yellow
    if ($packageJson.dependencies) {
        $packageJson.dependencies.PSObject.Properties | ForEach-Object {
            Write-Host "  ✓ $($_.Name): $($_.Value)" -ForegroundColor Green
        }
    }
    
    if (Test-Path "server/package.json") {
        $serverPackageJson = Get-Content "server/package.json" | ConvertFrom-Json
        Write-Host "Backend Dependencies:" -ForegroundColor Yellow
        if ($serverPackageJson.dependencies) {
            $serverPackageJson.dependencies.PSObject.Properties | ForEach-Object {
                Write-Host "  ✓ $($_.Name): $($_.Value)" -ForegroundColor Green
            }
        }
    }
}

# 5. Check for Prisma and Database Setup
Write-Host "`n5. Database and Prisma Analysis:" -ForegroundColor Cyan
if (Test-Path "server/prisma/schema.prisma") {
    Write-Host "✓ Prisma schema found" -ForegroundColor Green
    $schemaContent = Get-Content "server/prisma/schema.prisma" -Raw
    if ($schemaContent -match "model.*User") {
        Write-Host "✓ User model detected in schema" -ForegroundColor Green
    } else {
        Write-Host "✗ User model not found in schema" -ForegroundColor Red
    }
    
    if ($schemaContent -match "model.*Child") {
        Write-Host "✓ Child model detected in schema" -ForegroundColor Green
    } else {
        Write-Host "✗ Child model not found in schema" -ForegroundColor Yellow
    }
    
    if ($schemaContent -match "model.*Subscription") {
        Write-Host "✓ Subscription model detected in schema" -ForegroundColor Green
    } else {
        Write-Host "✗ Subscription model not found in schema" -ForegroundColor Yellow
    }
} else {
    Write-Host "✗ Prisma schema not found" -ForegroundColor Red
}

# 6. Check for API Routes
Write-Host "`n6. API Routes Analysis:" -ForegroundColor Cyan
if (Test-Path "server/routes") {
    $routeFiles = Get-ChildItem "server/routes" -Filter "*.ts" -Name
    if ($routeFiles) {
        Write-Host "Found route files:" -ForegroundColor Green
        foreach ($file in $routeFiles) {
            Write-Host "  ✓ $file" -ForegroundColor Green
        }
    } else {
        Write-Host "No route files found in server/routes/" -ForegroundColor Yellow
    }
} else {
    Write-Host "✗ server/routes/ directory not found" -ForegroundColor Red
}

# 7. Check for Environment Variables
Write-Host "`n7. Environment Configuration:" -ForegroundColor Cyan
$envFiles = @(".env", ".env.local", ".env.example")
foreach ($file in $envFiles) {
    if (Test-Path $file) {
        Write-Host "✓ $file found" -ForegroundColor Green
        
        # Check for important environment variables
        $envContent = Get-Content $file
        $importantVars = @("DATABASE_URL", "STRIPE_SECRET_KEY", "VITE_API_BASE")
        
        foreach ($var in $importantVars) {
            if ($envContent -match $var) {
                Write-Host "  ✓ $var is configured" -ForegroundColor Green
            } else {
                Write-Host "  ✗ $var not found" -ForegroundColor Yellow
            }
        }
    } else {
        Write-Host "✗ $file not found" -ForegroundColor Yellow
    }
}

# 8. Check Build Status
Write-Host "`n8. Build Status Check:" -ForegroundColor Cyan
if (Test-Path "dist" -PathType Container) {
    Write-Host "✓ Frontend build directory exists" -ForegroundColor Green
    $distFiles = Get-ChildItem "dist" | Measure-Object
    Write-Host "  $($distFiles.Count) files in dist/" -ForegroundColor Gray
}

if (Test-Path "server/dist" -PathType Container) {
    Write-Host "✓ Backend build directory exists" -ForegroundColor Green
    $serverDistFiles = Get-ChildItem "server/dist" | Measure-Object
    Write-Host "  $($serverDistFiles.Count) files in server/dist/" -ForegroundColor Gray
}

# 9. Recommendations
Write-Host "`n9. Implementation Recommendations:" -ForegroundColor Magenta
Write-Host "Based on the current structure, here's what to implement next:" -ForegroundColor Yellow

if (-not (Test-Path "src/components/ParentDashboard")) {
    Write-Host "• Create ParentDashboard component directory structure" -ForegroundColor White
}
if (-not (Test-Path "src/types/parentTypes.ts")) {
    Write-Host "• Create parentTypes.ts for TypeScript interfaces" -ForegroundColor White
}
if (-not (Test-Path "src/services/parentApi.ts")) {
    Write-Host "• Create parentApi.ts service for API calls" -ForegroundColor White
}
if (-not (Test-Path "server/routes/parentRoutes.ts")) {
    Write-Host "• Create parentRoutes.ts backend API routes" -ForegroundColor White
}
if (-not (Test-Path "server/routes/resourceRoutes.ts")) {
    Write-Host "• Create resourceRoutes.ts for resource access" -ForegroundColor White
}

Write-Host "`n=== Analysis Complete ===" -ForegroundColor Green