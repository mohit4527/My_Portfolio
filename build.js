const fs = require('fs');
const path = require('path');

const sourceDir = path.resolve(__dirname, 'frontend');
const outputDir = path.resolve(__dirname, 'public');

// Copy frontend to public directory
function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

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

try {
  copyDir(sourceDir, outputDir);
  console.log('✅ Frontend files copied to public directory');
} catch (error) {
  console.error('❌ Build failed:', error);
  process.exit(1);
}
