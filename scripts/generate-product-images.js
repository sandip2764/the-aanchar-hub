const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '../public/images/products');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const products = [
  {
    id: 'product-mango-pickle',
    name: 'Aam Ka Achar',
    sub: 'Traditional Mango Pickle',
    color1: '#D97706',
    color2: '#B45309',
    accent: '#FDE047',
    iconText: '🥭',
    tag: 'Sun-Ripened Mustard Blend'
  },
  {
    id: 'product-lemon-pickle',
    name: 'Nimbu Ka Achar',
    sub: 'Zesty Lemon Pickle',
    color1: '#CA8A04',
    color2: '#A16207',
    accent: '#FEF08A',
    iconText: '🍋',
    tag: 'Naturally Cured in Jars'
  },
  {
    id: 'product-mixed-vegetable-pickle',
    name: 'Mixed Veg Achar',
    sub: 'Carrot, Turnip & Veggies',
    color1: '#C2410C',
    color2: '#9A3412',
    accent: '#FED7AA',
    iconText: '🥕',
    tag: 'Crunchy Seasonal Masala'
  },
  {
    id: 'product-green-chilli-pickle',
    name: 'Hari Mirch Achar',
    sub: 'Spicy Green Chilli',
    color1: '#4D7C0F',
    color2: '#365314',
    accent: '#BEF264',
    iconText: '🌶️',
    tag: 'Fiery Mustard Seed Marinate'
  },
  {
    id: 'product-garlic-pickle',
    name: 'Lahsun Ka Achar',
    sub: 'Whole Garlic Cloves',
    color1: '#92400E',
    color2: '#78350F',
    accent: '#FDE68A',
    iconText: '🧄',
    tag: 'Slow-Mellowed Mustard Oil'
  },
  {
    id: 'product-amla-pickle',
    name: 'Amla Achar',
    sub: 'Indian Gooseberry',
    color1: '#65A30D',
    color2: '#4D7C0F',
    accent: '#D9F99D',
    iconText: '🌿',
    tag: 'Tangy Methi-Dana Infusion'
  },
  {
    id: 'product-red-chilli-pickle',
    name: 'Lal Mirch Achar',
    sub: 'Fiery Red Chilli',
    color1: '#DC2626',
    color2: '#991B1B',
    accent: '#FECACA',
    iconText: '🌶️',
    tag: 'Hand-Ground Smoky Spices'
  },
  {
    id: 'product-ginger-pickle',
    name: 'Adrak Ka Achar',
    sub: 'Fresh Root Ginger',
    color1: '#B45309',
    color2: '#854D0E',
    accent: '#FDE68A',
    iconText: '🫚',
    tag: 'Zesty Nimbu & Peppery Warmth'
  },
  {
    id: 'product-raw-turmeric-pickle',
    name: 'Kacchi Haldi Achar',
    sub: 'Raw Turmeric Pickle',
    color1: '#EAB308',
    color2: '#CA8A04',
    accent: '#FEF9C3',
    iconText: '✨',
    tag: 'Golden Seasonal Harvest'
  },
  {
    id: 'product-stuffed-red-chilli-pickle',
    name: 'Bharwa Lal Mirch',
    sub: 'Stuffed Red Chilli Achar',
    color1: '#B91C1C',
    color2: '#7F1D1D',
    accent: '#FCA5A5',
    iconText: '🌶️',
    tag: 'Traditional Banarasi Style'
  }
];

function generateSVG(p) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FBF8F1" />
      <stop offset="100%" stop-color="#F0E8D7" />
    </linearGradient>
    <linearGradient id="jarLiquid" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.color1}" />
      <stop offset="100%" stop-color="${p.color2}" />
    </linearGradient>
    <linearGradient id="oilSheen" x1="0%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.4" />
      <stop offset="100%" stop-color="${p.color1}" stop-opacity="0.1" />
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#29291F" flood-opacity="0.12" />
    </filter>
    <filter id="glassReflect" x="0%" y="0%" width="100%" height="100%">
      <feGaussianBlur stdDeviation="2" result="blur" />
    </filter>
  </defs>

  <!-- Background Canvas -->
  <rect width="600" height="600" fill="url(#bgGrad)" />

  <!-- Subtle Indian Pattern Rings -->
  <circle cx="300" cy="300" r="230" fill="none" stroke="#E6DDCA" stroke-width="1.5" stroke-dasharray="6,6" opacity="0.6" />
  <circle cx="300" cy="300" r="210" fill="none" stroke="#E6DDCA" stroke-width="1" opacity="0.4" />
  <circle cx="300" cy="300" r="260" fill="none" stroke="#E6DDCA" stroke-width="1" stroke-dasharray="12,12" opacity="0.3" />

  <!-- Ground Shadow -->
  <ellipse cx="300" cy="500" rx="160" ry="24" fill="#29291F" opacity="0.08" />
  <ellipse cx="300" cy="495" rx="120" ry="16" fill="#29291F" opacity="0.12" />

  <!-- JAR GROUP -->
  <g filter="url(#shadow)">
    <!-- Glass Jar Body -->
    <rect x="180" y="210" width="240" height="260" rx="40" fill="url(#jarLiquid)" />
    
    <!-- Rich Pickle Chunks & Spice Details -->
    <g fill="#3E2405" opacity="0.25">
      <circle cx="230" cy="260" r="16" />
      <circle cx="280" cy="245" r="20" />
      <circle cx="340" cy="270" r="22" />
      <circle cx="250" cy="330" r="24" />
      <circle cx="310" cy="350" r="28" />
      <circle cx="360" cy="330" r="18" />
      <circle cx="230" cy="410" r="22" />
      <circle cx="290" cy="430" r="26" />
      <circle cx="350" cy="420" r="20" />
    </g>

    <!-- Mustard Oil Glaze / Highlights -->
    <path d="M 195 230 Q 300 240 405 230 L 405 440 Q 300 455 195 440 Z" fill="url(#oilSheen)" />

    <!-- Glass Jar Wall & Neck -->
    <!-- Jar Neck -->
    <rect x="210" y="170" width="180" height="45" rx="8" fill="#F8F4E9" stroke="#E6DDCA" stroke-width="3" opacity="0.9" />
    <rect x="220" y="180" width="160" height="30" fill="url(#jarLiquid)" opacity="0.75" />
    
    <!-- Traditional Cloth / Jute Jar Cap (Mathani / Dhakkan) -->
    <path d="M 170 160 Q 300 130 430 160 L 420 185 Q 300 175 180 185 Z" fill="#657044" />
    <path d="M 175 162 Q 300 135 425 162" stroke="#B9851C" stroke-width="3" fill="none" />
    <ellipse cx="300" cy="148" rx="110" ry="24" fill="#3F4A2D" />

    <!-- Golden Twine / Rassi Tied around Neck -->
    <path d="M 190 185 Q 300 200 410 185" stroke="#D9A62E" stroke-width="6" fill="none" stroke-linecap="round" />
    <path d="M 190 188 Q 300 203 410 188" stroke="#78350F" stroke-width="2" fill="none" />
    <!-- Twine Bow -->
    <circle cx="300" cy="195" r="7" fill="#D9A62E" />
    <path d="M 300 195 C 280 215 270 230 275 240 C 280 230 295 210 300 195" fill="#D9A62E" />
    <path d="M 300 195 C 320 215 330 230 325 240 C 320 230 305 210 300 195" fill="#D9A62E" />

    <!-- Glass Highlights / Reflection -->
    <path d="M 200 230 L 200 440" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.4" />
    <path d="M 210 235 L 210 430" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.25" />

    <!-- ARTISAN LABEL ON THE JAR -->
    <rect x="215" y="270" width="170" height="135" rx="10" fill="#FFFDF7" stroke="#D9A62E" stroke-width="2" />
    <rect x="220" y="275" width="160" height="125" rx="6" fill="none" stroke="#657044" stroke-width="1" stroke-dasharray="4,2" />

    <!-- Brand Header on Label -->
    <text x="300" y="295" font-family="'Georgia', serif" font-size="11" font-weight="bold" fill="#3F4A2D" text-anchor="middle" letter-spacing="1">THE AANCHAR HUB</text>
    <line x1="240" y1="300" x2="360" y2="300" stroke="#D9A62E" stroke-width="1" />

    <!-- Emoji / Icon of Pickle Type -->
    <text x="300" y="328" font-size="24" text-anchor="middle">${p.iconText}</text>

    <!-- Product Title -->
    <text x="300" y="352" font-family="'Georgia', serif" font-size="13" font-weight="bold" fill="#29291F" text-anchor="middle">${p.name}</text>
    
    <!-- Subtitle -->
    <text x="300" y="368" font-family="'Arial', sans-serif" font-size="8" fill="#777568" text-anchor="middle">${p.sub}</text>

    <!-- Stamp Badge -->
    <rect x="245" y="377" width="110" height="14" rx="7" fill="#657044" />
    <text x="300" y="387" font-family="'Arial', sans-serif" font-size="7" font-weight="bold" fill="#FFFDF7" text-anchor="middle" letter-spacing="0.5">TRADITIONAL HOMEMADE</text>
  </g>

  <!-- Floating Spices for Aesthetic Depth -->
  <!-- Mustard Seeds -->
  <circle cx="150" cy="380" r="4" fill="#B45309" opacity="0.6" />
  <circle cx="140" cy="400" r="3" fill="#D97706" opacity="0.7" />
  <circle cx="165" cy="420" r="5" fill="#78350F" opacity="0.5" />
  <circle cx="450" cy="370" r="4" fill="#B45309" opacity="0.6" />
  <circle cx="465" cy="390" r="5" fill="#D97706" opacity="0.7" />
  <circle cx="440" cy="415" r="3" fill="#78350F" opacity="0.5" />

  <!-- Star Anise / Bay Leaf Hint -->
  <path d="M 460 270 Q 480 260 495 280 Q 480 295 460 270" fill="#657044" opacity="0.7" />
  <path d="M 130 260 Q 110 275 125 295 Q 145 285 130 260" fill="#B45309" opacity="0.5" />
</svg>`;
}

// Generate for each product
for (const p of products) {
  const svgContent = generateSVG(p);
  // Write as .jpg filename (SVG text will be served properly or handled)
  // Let's write both .jpg and .svg so any browser or viewer works cleanly!
  fs.writeFileSync(path.join(outputDir, `${p.id}.jpg`), svgContent, 'utf-8');
  fs.writeFileSync(path.join(outputDir, `${p.id}.svg`), svgContent, 'utf-8');
}

// Also generate Hero Pickle Jar
const heroSVG = generateSVG({
  id: 'hero-pickle-jar',
  name: 'Traditional Aanchar',
  sub: 'Grandma’s Heritage Blend',
  color1: '#D97706',
  color2: '#92400E',
  accent: '#FDE047',
  iconText: '🏺',
  tag: 'Pure Mustard Oil & Sun-Cured'
});
fs.writeFileSync(path.join(__dirname, '../public/images/hero-pickle-jar.svg'), heroSVG, 'utf-8');
fs.writeFileSync(path.join(__dirname, '../public/images/hero-pickle-jar.jpg'), heroSVG, 'utf-8');

console.log('Successfully generated all product illustrations and hero graphics!');
