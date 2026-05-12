// scripts/generate-icons.js
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Sizes needed for PWA
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

// Source logo path
const sourceImage = path.join(process.cwd(), 'public', 'allfastapp.jpeg');
const outputDir = path.join(process.cwd(), 'public', 'icons');

// Create icons directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
  console.log('✅ Created icons directory');
}

// Check if source image exists
if (!fs.existsSync(sourceImage)) {
  console.error('❌ Source image not found:', sourceImage);
  process.exit(1);
}

console.log('🎨 Generating PWA icons...\n');

// Generate icons for each size
async function generateIcons() {
  try {
    for (const size of sizes) {
      const outputPath = path.join(outputDir, `icon-${size}x${size}.png`);
      
      await sharp(sourceImage)
        .resize(size, size, {
          fit: 'cover',
          position: 'center'
        })
        .png()
        .toFile(outputPath);
      
      console.log(`✅ Generated: icon-${size}x${size}.png (${size}x${size})`);
    }
    
    console.log('\n🎉 All icons generated successfully!');
    console.log(`📁 Location: ${outputDir}`);
    console.log('\n🚀 Now run: npm run build');
    
  } catch (error) {
    console.error('❌ Error generating icons:', error.message);
  }
}

generateIcons();