import fs from 'fs';
import path from 'path';

const projectRoot = 'C:\\Users\\Alam M\\quran-explore-pro-5574';
let totalBytesFreed = 0;
let deletedFilesCount = 0;

function deleteFile(filePath) {
  try {
    const stats = fs.statSync(filePath);
    if (stats.isFile()) {
      totalBytesFreed += stats.size;
      fs.unlinkSync(filePath);
      deletedFilesCount++;
      console.log(`Deleted file: ${filePath} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
    }
  } catch (err) {
    console.error(`Error deleting file ${filePath}:`, err.message);
  }
}

function deleteDirectoryContents(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    try {
      if (entry.isDirectory()) {
        deleteDirectoryContents(fullPath);
        fs.rmdirSync(fullPath);
        console.log(`Removed directory: ${fullPath}`);
      } else if (entry.isFile()) {
        deleteFile(fullPath);
      }
    } catch (err) {
      console.error(`Error removing ${fullPath}:`, err.message);
    }
  }
}

function findAndDeleteApks(currentDir) {
  if (!fs.existsSync(currentDir)) return;
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    if (entry.name === 'node_modules' || entry.name === '.git') {
      continue;
    }
    if (entry.isDirectory()) {
      findAndDeleteApks(fullPath);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.apk')) {
      deleteFile(fullPath);
    }
  }
}

console.log('🚀 Starting cleanup of local backups and APK files...');

// 1. Clear backups directory
const backupsDir = path.join(projectRoot, 'backups');
console.log(`\n--- 1. Clearing backups directory (${backupsDir}) ---`);
deleteDirectoryContents(backupsDir);

// 2. Clear dist-apk directory
const distApkDir = path.join(projectRoot, 'dist-apk');
console.log(`\n--- 2. Clearing dist-apk directory (${distApkDir}) ---`);
deleteDirectoryContents(distApkDir);

// 3. Find and delete all .apk files across project
console.log(`\n--- 3. Scanning and deleting all .apk files across project ---`);
findAndDeleteApks(projectRoot);

const mbFreed = (totalBytesFreed / 1024 / 1024).toFixed(2);
const gbFreed = (totalBytesFreed / 1024 / 1024 / 1024).toFixed(3);

console.log('\n==========================================');
console.log(`🎉 Cleanup Completed!`);
console.log(`Files deleted: ${deletedFilesCount}`);
console.log(`Total drive space reclaimed: ${gbFreed} GB (${mbFreed} MB)`);
console.log('==========================================');
