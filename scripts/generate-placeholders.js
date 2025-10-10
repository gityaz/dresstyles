// This script generates placeholder images for development
// Run with: node scripts/generate-placeholders.js

const fs = require('fs');
const path = require('path');

// Create placeholder SVG images
const placeholders = [
  { name: 'hero.svg', width: 1920, height: 1080, text: 'Hero Image' },
  { name: 'traditional.svg', width: 600, height: 800, text: 'Traditional Collection' },
  { name: 'contemporary.svg', width: 600, height: 800, text: 'Contemporary Collection' },
  { name: 'luxury.svg', width: 600, height: 800, text: 'Luxury Collection' },
  { name: 'seasonal.svg', width: 600, height: 800, text: 'Seasonal Collection' },
  { name: 'brand-story.svg', width: 800, height: 1000, text: 'Brand Story' },
  { name: 'product1.svg', width: 800, height: 1200, text: 'Product 1' },
  { name: 'product2.svg', width: 800, height: 1200, text: 'Product 2' },
  { name: 'product3.svg', width: 800, height: 1200, text: 'Product 3' },
  { name: 'product4.svg', width: 800, height: 1200, text: 'Product 4' },
  { name: 'product5.svg', width: 800, height: 1200, text: 'Product 5' },
  { name: 'product6.svg', width: 800, height: 1200, text: 'Product 6' },
  { name: 'product7.svg', width: 800, height: 1200, text: 'Product 7' },
  { name: 'product8.svg', width: 800, height: 1200, text: 'Product 8' },
];

const placeholderDir = path.join(__dirname, '..', 'public', 'images', 'placeholder');

// Create directory if it doesn't exist
if (!fs.existsSync(placeholderDir)) {
  fs.mkdirSync(placeholderDir, { recursive: true });
}

placeholders.forEach(({ name, width, height, text }) => {
  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad-${name}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#E8D5D5;stop-opacity:0.3" />
      <stop offset="100%" style="stop-color:#9CAF88;stop-opacity:0.3" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#grad-${name})" />
  <text x="50%" y="50%" text-anchor="middle" dy=".3em" font-family="Arial, sans-serif" font-size="24" fill="#999">
    ${text}
  </text>
  <text x="50%" y="50%" text-anchor="middle" dy="2em" font-family="Arial, sans-serif" font-size="16" fill="#999">
    (${width}x${height})
  </text>
</svg>`;

  fs.writeFileSync(path.join(placeholderDir, name), svg);
  console.log(`Created ${name}`);
});

console.log('\nPlaceholder images created successfully!');
console.log(`Location: ${placeholderDir}`);