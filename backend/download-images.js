const fs = require('fs');
const path = require('path');
const https = require('https');

// Create images directory
const imagesDir = path.join(__dirname, '../frontend/public/images/artworks');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Free cyber-themed images from Unsplash (legal to use)
const imageUrls = [
  // Cyber Cityscape
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
  // Neon Samurai
  'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
  // Hologram Interface
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop',
  // Data Stream
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
  // Android Portrait
  'https://images.unsplash.com/photo-1511376777868-611b54f68947?w=800&h=600&fit=crop',
  // Virtual Reality
  'https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=800&h=600&fit=crop'
];

const imageNames = [
  'cyber-cityscape.jpg',
  'neon-samurai.jpg',
  'hologram-interface.jpg',
  'data-stream.jpg',
  'android-portrait.jpg',
  'virtual-reality.jpg'
];

async function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(imagesDir, filename);
    const file = fs.createWriteStream(filePath);
    
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✅ Downloaded: ${filename}`);
          resolve();
        });
      } else {
        reject(new Error(`Failed to download ${filename}: ${response.statusCode}`));
      }
    }).on('error', (err) => {
      fs.unlink(filePath, () => {}); // Delete the file on error
      reject(err);
    });
  });
}

async function downloadAllImages() {
  console.log('🖼️  Downloading artwork images...');
  
  for (let i = 0; i < imageUrls.length; i++) {
    try {
      await downloadImage(imageUrls[i], imageNames[i]);
      // Add delay to be respectful to the server
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.log(`❌ Error downloading ${imageNames[i]}:`, error.message);
      // Create placeholder if download fails
      createPlaceholderImage(imageNames[i]);
    }
  }
  
  console.log('🎨 All images processed!');
}

function createPlaceholderImage(filename) {
  const filePath = path.join(imagesDir, filename);
  const placeholderSvg = `
    <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#00f3ff;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#b967ff;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad)"/>
      <text x="50%" y="50%" text-anchor="middle" dy=".3em" font-family="Arial" font-size="24" fill="white">
        ${filename.replace('.jpg', '').toUpperCase()}
      </text>
      <text x="50%" y="60%" text-anchor="middle" dy=".3em" font-family="Arial" font-size="14" fill="white" opacity="0.8">
        Add Your Artwork Image
      </text>
    </svg>
  `;
  
  fs.writeFileSync(filePath.replace('.jpg', '.svg'), placeholderSvg);
  console.log(`📝 Created placeholder: ${filename.replace('.jpg', '.svg')}`);
}

// Run the download
downloadAllImages();