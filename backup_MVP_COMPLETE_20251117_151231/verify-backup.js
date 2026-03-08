// Backup Verification Script
// Run: node backup_MVP_COMPLETE_20251117_151231/verify-backup.js

const fs = require('fs');
const path = require('path');

const backupDir = 'backup_MVP_COMPLETE_20251117_151231';

console.log('🔍 VERIFYING COMPLETE BACKUP: ' + backupDir);
console.log('Timestamp: ' + new Date().toISOString());
console.log('');

// Critical files that must exist
const criticalFiles = [
    'src/components/PricingCards.tsx',
    'src/pages/Landing.tsx',
    'src/contexts/AuthContext.tsx',
    'src/services/SubscriptionService.ts',
    'server/controllers/subscriptionController.ts',
    'server/prisma/schema.prisma',
    'package.json',
    'vite.config.ts'
];

let allCriticalFilesExist = true;

console.log('📋 CRITICAL FILES CHECK:');
criticalFiles.forEach(file => {
    const fullPath = path.join(backupDir, file);
    if (fs.existsSync(fullPath)) {
        console.log('✅ ' + file);
    } else {
        console.log('❌ ' + file + ' - MISSING');
        allCriticalFilesExist = false;
    }
});

console.log('');
console.log('🏗️  PROJECT STRUCTURE VERIFICATION:');

// Check key directories
const keyDirs = [
    'src/components',
    'src/pages', 
    'src/services',
    'src/contexts',
    'server/controllers',
    'server/routes',
    'server/prisma'
];

keyDirs.forEach(dir => {
    const fullPath = path.join(backupDir, dir);
    if (fs.existsSync(fullPath)) {
        const fileCount = fs.readdirSync(fullPath).length;
        console.log('✅ ' + dir +  ( files));
    } else {
        console.log('❌ ' + dir + ' - MISSING');
        allCriticalFilesExist = false;
    }
});

console.log('');
console.log('🎨 STYLING VERIFICATION:');

// Check for styling files
const stylingFiles = fs.readdirSync(path.join(backupDir, 'src')).filter(f => f.endsWith('.css'));
if (stylingFiles.length > 0) {
    console.log('✅ CSS files found: ' + stylingFiles.join(', '));
} else {
    console.log('❌ No CSS files found');
    allCriticalFilesExist = false;
}

console.log('');
console.log('👑 ADMIN DASHBOARD CHECK:');

// Check for admin components
const adminFiles = [];
function findAdminFiles(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            findAdminFiles(fullPath);
        } else if (file.toLowerCase().includes('admin')) {
            adminFiles.push(fullPath.replace(backupDir + path.sep, ''));
        }
    });
}

findAdminFiles(path.join(backupDir, 'src'));
if (adminFiles.length > 0) {
    console.log('✅ Admin components found:');
    adminFiles.forEach(file => console.log('   - ' + file));
} else {
    console.log('ℹ️  No admin-specific components found');
}

console.log('');
if (allCriticalFilesExist) {
    console.log('🎉 BACKUP VERIFICATION PASSED!');
    console.log('All critical files and structure are intact.');
    console.log('Backup location: ' + path.resolve(backupDir));
} else {
    console.log('⚠️  BACKUP VERIFICATION FAILED!');
    console.log('Some critical files are missing. Restoration may not work properly.');
}
