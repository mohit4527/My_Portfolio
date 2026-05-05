const fs = require('fs');
const path = require('path');

// Copy frontend to public directory
function copyDir(src, dest) {
  // Create destination directory
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  // Read source directory
  const files = fs.readdirSync(src);

  files.forEach(file => {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);
    const stat = fs.statSync(srcPath);

    if (stat.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

// Run the copy
try {
  copyDir('./frontend', './public');
  console.log('✅ Frontend files copied to public directory');
} catch (error) {
  console.error('❌ Build failed:', error);
  process.exit(1);
}
