# UNIVERSAL RESTORE SCRIPT - Kinder Brain Development
# Use this to restore any backup

param(
    [string]$BackupName = ""
)

if (-not $BackupName) {
    Write-Host "Available backups:" -ForegroundColor Cyan
    if (Test-Path "backups") {
        Get-ChildItem "backups" -File | Sort-Object LastWriteTime -Descending | ForEach-Object {
            Write-Host "  📁 $($_.BaseName)" -ForegroundColor White
        }
    } else {
        Write-Host "  No backups directory found" -ForegroundColor Yellow
    }
    Write-Host "`nUsage: .\restore-backup.ps1 -BackupName 'MVP_COMPLETE_20251101_030333'" -ForegroundColor Yellow
    exit
}

Write-Host "Restoring from backup: $BackupName" -ForegroundColor Cyan

$backupFiles = Get-ChildItem "backups" -Filter "$BackupName*"

if ($backupFiles.Count -eq 0) {
    Write-Host "❌ No backup files found for: $BackupName" -ForegroundColor Red
    exit
}

foreach ($backupFile in $backupFiles) {
    # Extract original file path from backup filename
    $originalPath = $backupFile.BaseName -replace "^$BackupName-", ""
    $originalPath = $originalPath -replace "-", "/" -replace "-", "/"
    
    # Fix common path issues
    $originalPath = $originalPath -replace "src/components", "src/components"
    $originalPath = $originalPath -replace "src/pages", "src/pages"
    $originalPath = $originalPath -replace "server/", "server/"
    
    # Handle admin directory specifically
    $originalPath = $originalPath -replace "src/pages/admin", "src/pages/admin"
    
    if (Test-Path $backupFile.FullName) {
        # Ensure directory exists
        $dir = Split-Path $originalPath -Parent
        if (-not (Test-Path $dir)) {
            New-Item -ItemType Directory -Path $dir -Force
        }
        
        Copy-Item $backupFile.FullName $originalPath -Force
        Write-Host "✅ Restored: $originalPath" -ForegroundColor Green
    }
}

Write-Host "`n🎉 Restore complete! Start the servers:" -ForegroundColor Green
Write-Host "npm run dev:full" -ForegroundColor Cyan
