const fs = require('fs');
const path = require('path');

const publicImagesDir = path.join(__dirname, '..', 'public', 'images');
if (!fs.existsSync(publicImagesDir)) {
  fs.mkdirSync(publicImagesDir, { recursive: true });
}

// Generate a rich, cinematic chef's kitchen atmospheric background SVG (1920x1080)
const chefKitchenSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
  <defs>
    <!-- Dark luxury kitchen gradient -->
    <radialGradient id="kitchenAmbience" cx="50%" cy="40%" r="70%">
      <stop offset="0%" stop-color="#221A15"/>
      <stop offset="35%" stop-color="#161313"/>
      <stop offset="70%" stop-color="#0E0D0F"/>
      <stop offset="100%" stop-color="#070607"/>
    </radialGradient>

    <!-- Warm Chef Heat Lamp Glows -->
    <radialGradient id="lampGlow1" cx="50%" cy="0%" r="80%">
      <stop offset="0%" stop-color="#FFAA33" stop-opacity="0.35"/>
      <stop offset="30%" stop-color="#FF7700" stop-opacity="0.18"/>
      <stop offset="65%" stop-color="#C2410C" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="lampGlow2" cx="50%" cy="0%" r="80%">
      <stop offset="0%" stop-color="#FFDD66" stop-opacity="0.4"/>
      <stop offset="35%" stop-color="#F59E0B" stop-opacity="0.2"/>
      <stop offset="70%" stop-color="#B45309" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="centerSpot" cx="50%" cy="52%" r="45%">
      <stop offset="0%" stop-color="#D97706" stop-opacity="0.16"/>
      <stop offset="45%" stop-color="#92400E" stop-opacity="0.08"/>
      <stop offset="85%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <!-- Chef Counter Granite / Slate Gradient -->
    <linearGradient id="counterSurface" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2D2825"/>
      <stop offset="15%" stop-color="#1C1817"/>
      <stop offset="50%" stop-color="#131112"/>
      <stop offset="100%" stop-color="#0A090A"/>
    </linearGradient>

    <!-- Counter Top Edge Brass Trim / Rim Highlight -->
    <linearGradient id="counterEdge" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3A302A"/>
      <stop offset="25%" stop-color="#6B4E32"/>
      <stop offset="50%" stop-color="#C89758"/>
      <stop offset="75%" stop-color="#7A5738"/>
      <stop offset="100%" stop-color="#3A302A"/>
    </linearGradient>

    <!-- Dark Subway Tile Pattern -->
    <pattern id="subwayTiles" width="96" height="48" patternUnits="userSpaceOnUse">
      <rect width="96" height="48" fill="#131215"/>
      <!-- Tile 1 -->
      <rect x="2" y="2" width="92" height="21" rx="2" fill="#18171B" stroke="#0E0D10" stroke-width="1.5"/>
      <!-- Tile 2 Offset -->
      <rect x="-46" y="25" width="92" height="21" rx="2" fill="#17161A" stroke="#0E0D10" stroke-width="1.5"/>
      <rect x="50" y="25" width="92" height="21" rx="2" fill="#18171B" stroke="#0E0D10" stroke-width="1.5"/>
    </pattern>

    <!-- Subtle blur filter for realistic kitchen depth of field bokeh -->
    <filter id="softGlow">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>

    <filter id="bokehBlur">
      <feGaussianBlur stdDeviation="16"/>
    </filter>
  </defs>

  <!-- 1. Background Base -->
  <rect width="1920" height="1080" fill="url(#kitchenAmbience)"/>

  <!-- 2. Dark Luxury Subway Tiles (Chef's Backsplash) -->
  <rect width="1920" height="740" fill="url(#subwayTiles)" opacity="0.32"/>

  <!-- 3. Stainless Steel Kitchen Shelves & Atmospheric Elements in Background (Soft Bokeh) -->
  <g opacity="0.18" filter="url(#softGlow)">
    <!-- Commercial Stainless Hood Silhouette -->
    <polygon points="200,0 1720,0 1620,160 300,160" fill="#202229"/>
    <rect x="280" y="156" width="1360" height="8" fill="#4B5563"/>
    <!-- Hanging Copper Utensils & Pan Silhouettes in Defocus -->
    <circle cx="480" cy="220" r="28" fill="#58311E"/>
    <rect x="477" y="160" width="6" height="40" fill="#3D2114"/>
    <circle cx="560" cy="235" r="34" fill="#3A3D40"/>
    <rect x="557" y="160" width="6" height="50" fill="#2A2D30"/>
    <circle cx="1380" cy="215" r="24" fill="#58311E"/>
    <rect x="1377" y="160" width="6" height="35" fill="#3D2114"/>
  </g>

  <!-- 4. Warm Hanging Brass Chef Heat Lamps -->
  <g>
    <!-- Left Heat Lamp -->
    <line x1="420" y1="0" x2="420" y2="90" stroke="#78593A" stroke-width="4"/>
    <path d="M 370,140 Q 420,95 470,140 Z" fill="#926239" stroke="#B4824D" stroke-width="2"/>
    <circle cx="420" cy="142" r="14" fill="#FFE8A3"/>
    <ellipse cx="420" cy="140" rx="340" ry="460" fill="url(#lampGlow1)"/>

    <!-- Center-Right Chef Heat Lamp (Directing spotlight toward meal tray) -->
    <line x1="1460" y1="0" x2="1460" y2="80" stroke="#78593A" stroke-width="4"/>
    <path d="M 1410,130 Q 1460,85 1510,130 Z" fill="#926239" stroke="#B4824D" stroke-width="2"/>
    <circle cx="1460" cy="132" r="14" fill="#FFF0B8"/>
    <ellipse cx="1460" cy="130" rx="380" ry="500" fill="url(#lampGlow2)"/>
  </g>

  <!-- 5. Atmospheric Warm Kitchen Bokeh Orbs (Depth of Field) -->
  <g filter="url(#bokehBlur)" opacity="0.45">
    <circle cx="340" cy="380" r="70" fill="#FF9E00"/>
    <circle cx="620" cy="290" r="45" fill="#FFC300"/>
    <circle cx="820" cy="240" r="55" fill="#FFB703"/>
    <circle cx="1180" cy="260" r="65" fill="#FB8500"/>
    <circle cx="1620" cy="360" r="80" fill="#FF9E00"/>
    <circle cx="210" cy="500" r="50" fill="#E85D04"/>
    <circle cx="1740" cy="480" r="55" fill="#D00000"/>
  </g>

  <!-- 6. Center Stage Heat Lamp Glow (Burger Focus) -->
  <ellipse cx="960" cy="540" rx="550" ry="380" fill="url(#centerSpot)"/>

  <!-- 7. Chef's Table Countertop (Lower Section) -->
  <g>
    <!-- Counter Surface -->
    <rect x="0" y="680" width="1920" height="400" fill="url(#counterSurface)"/>

    <!-- Subtle Slate/Granite Veining -->
    <path d="M 120,720 Q 380,710 650,740 T 1200,730 T 1800,750" stroke="#38302A" stroke-width="2.5" fill="none" opacity="0.3"/>
    <path d="M 280,780 Q 560,770 920,800 T 1540,790" stroke="#352D28" stroke-width="2" fill="none" opacity="0.25"/>

    <!-- Counter Top Beveled Brass Rim Highlight Line -->
    <rect x="0" y="678" width="1920" height="4" fill="url(#counterEdge)"/>
    <!-- Deep contact shadow beneath rim -->
    <rect x="0" y="682" width="1920" height="12" fill="#000000" opacity="0.6"/>
  </g>

  <!-- 8. Cinematic Vignette (Darkens edges to focus attention on burger) -->
  <radialGradient id="vignette" cx="50%" cy="50%" r="60%">
    <stop offset="50%" stop-color="#000000" stop-opacity="0"/>
    <stop offset="85%" stop-color="#000000" stop-opacity="0.5"/>
    <stop offset="100%" stop-color="#000000" stop-opacity="0.85"/>
  </radialGradient>
  <rect width="1920" height="1080" fill="url(#vignette)" pointer-events="none"/>
</svg>`;

fs.writeFileSync(path.join(publicImagesDir, 'chef-kitchen-bg.svg'), chefKitchenSvg.trim());
console.log('Premium chef kitchen background SVG created successfully!');

