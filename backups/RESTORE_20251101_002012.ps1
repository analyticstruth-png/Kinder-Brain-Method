# QUICK RESTORE SCRIPT for Backup: 20251101_002012
# Run this script to restore the Landing page from backup

Write-Host "Restoring from backup: 20251101_002012" -ForegroundColor Cyan

$backupFiles = @(
    @{ Source = "backups/Landing_20251101_002012.tsx"; Destination = "src/pages/Landing.tsx" }
    @{ Source = "backups/MemoryMatch_20251101_002012.tsx"; Destination = "src/components/MemoryMatch.tsx" }
    @{ Source = "backups/App_20251101_002012.tsx"; Destination = "src/App.tsx" }
    @{ Source = "backups/FreeDashboard_20251101_002012.tsx"; Destination = "src/pages/FreeDashboard.tsx" }
)

foreach ($file in $backupFiles) {
    if (Test-Path $file.Source) {
        Copy-Item $file.Source $file.Destination -Force
        Write-Host "✅ Restored: $($file.Destination)" -ForegroundColor Green
    } else {
        Write-Host "❌ Backup not found: $($file.Source)" -ForegroundColor Red
    }
}

Write-Host "
🎉 Restore complete! Refresh your browser to see the restored version." -ForegroundColor Green
