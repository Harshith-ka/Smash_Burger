const fs = require('fs');
const path = require('path');

const ingredientsDir = path.join(__dirname, '..', 'public', 'images', 'ingredients');
const sidesDir = path.join(__dirname, '..', 'public', 'images', 'sides');

[ingredientsDir, sidesDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// Helper to save SVG
function saveSvg(dir, filename, content) {
  fs.writeFileSync(path.join(dir, filename), content.trim());
}

// 1. Smash Beef Patty
saveSvg(ingredientsDir, 'smash-beef.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="pattyBase" cx="50%" cy="45%" r="50%">
      <stop offset="0%" stop-color="#4A2111"/>
      <stop offset="70%" stop-color="#341508"/>
      <stop offset="100%" stop-color="#200B04"/>
    </radialGradient>
    <filter id="crustGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000000" flood-opacity="0.5"/>
    </filter>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <!-- Patty Shadow -->
  <ellipse cx="60" cy="72" rx="46" ry="24" fill="#0A0A0D" opacity="0.6"/>
  <!-- Lacy Crispy Smash Patty -->
  <path d="M 22,60 C 16,52 24,42 34,40 C 44,38 52,36 62,37 C 76,38 92,42 98,50 C 104,58 98,68 88,72 C 76,76 64,75 52,76 C 40,77 28,74 22,66 Z" fill="url(#pattyBase)" filter="url(#crustGlow)"/>
  <!-- Lacy crispy crust fringe -->
  <path d="M 18,58 Q 22,54 26,58 Q 30,52 36,54 Q 42,48 48,51 Q 56,47 64,49 Q 72,46 80,50 Q 88,48 94,54 Q 102,57 98,64 Q 92,72 84,74 Q 76,77 66,77 Q 56,79 46,78 Q 36,78 28,73 Q 18,68 18,58 Z" fill="#260D05" opacity="0.8"/>
  <!-- Caramelized Sear Lines & Char Marks -->
  <path d="M 32,48 Q 50,45 68,49" stroke="#1A0702" stroke-width="3" stroke-linecap="round"/>
  <path d="M 44,56 Q 62,54 80,57" stroke="#1A0702" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M 38,65 Q 58,63 76,66" stroke="#1A0702" stroke-width="3" stroke-linecap="round"/>
  <!-- Glistening Juice Highlights -->
  <ellipse cx="50" cy="48" rx="8" ry="3" fill="#8B4513" opacity="0.4"/>
  <circle cx="58" cy="46" r="1.5" fill="#FFE0B2" opacity="0.6"/>
  <circle cx="70" cy="54" r="1.5" fill="#FFE0B2" opacity="0.6"/>
  <circle cx="42" cy="62" r="1.2" fill="#FFE0B2" opacity="0.5"/>
</svg>`);

// 2. Double Smash Beef (2x)
saveSvg(ingredientsDir, 'double-smash-beef.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="pattyDark" cx="50%" cy="45%" r="50%">
      <stop offset="0%" stop-color="#4A2111"/>
      <stop offset="100%" stop-color="#1E0A03"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="80" rx="46" ry="20" fill="#0A0A0D" opacity="0.6"/>
  <!-- Bottom Patty -->
  <path d="M 22,66 C 18,58 26,52 38,50 C 50,48 74,48 88,52 C 98,56 100,64 94,70 C 86,76 74,78 60,78 C 42,78 28,74 22,66 Z" fill="url(#pattyDark)"/>
  <!-- Melted Cheese Layer Between -->
  <path d="M 26,60 C 38,58 56,58 76,59 C 88,60 96,62 94,66 C 90,70 82,72 80,78 C 76,82 72,74 64,72 C 54,70 48,76 44,74 C 38,72 32,68 28,66 Z" fill="#FFA000"/>
  <!-- Top Patty -->
  <path d="M 24,46 C 18,40 28,34 40,32 C 54,30 76,31 88,34 C 98,38 98,46 92,52 C 84,58 72,59 58,59 C 42,59 30,54 24,46 Z" fill="url(#pattyDark)"/>
  <!-- Sear lines -->
  <path d="M 36,40 Q 56,38 78,41" stroke="#150501" stroke-width="3" stroke-linecap="round"/>
  <path d="M 42,48 Q 62,46 82,49" stroke="#150501" stroke-width="3" stroke-linecap="round"/>
  <!-- Dripping Cheddar highlights -->
  <path d="M 44,60 C 44,68 47,72 49,70 C 51,68 50,62 50,60 Z" fill="#FFC107"/>
  <path d="M 76,62 C 78,72 82,74 84,70 C 86,66 84,62 82,62 Z" fill="#FFC107"/>
</svg>`);

// 3. Nashville Crispy Chicken
saveSvg(ingredientsDir, 'crispy-chicken.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="chickenGrad" cx="45%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#E2872A"/>
      <stop offset="60%" stop-color="#C25E12"/>
      <stop offset="100%" stop-color="#8B3806"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="20" fill="#0A0A0D" opacity="0.6"/>
  <!-- Thick Crunchy Fillet -->
  <path d="M 22,54 C 18,42 32,34 48,32 C 64,30 84,33 94,42 C 102,52 98,66 88,72 C 76,78 54,79 38,76 C 24,72 20,64 22,54 Z" fill="url(#chickenGrad)"/>
  <!-- Crunchy Panko Crust Texture -->
  <path d="M 28,46 Q 34,40 40,44 Q 48,38 56,42 Q 66,36 76,40 Q 86,38 90,48 Q 94,56 86,64 Q 78,70 68,68 Q 58,74 48,70 Q 38,72 32,64 Q 26,56 28,46 Z" fill="#A84C0C" opacity="0.7"/>
  <!-- Spice Flakes & Crunch Flakes -->
  <circle cx="44" cy="42" r="2.5" fill="#F4A261"/>
  <circle cx="62" cy="38" r="2" fill="#F4A261"/>
  <circle cx="74" cy="46" r="3" fill="#F4A261"/>
  <circle cx="52" cy="54" r="2" fill="#D62828"/>
  <circle cx="68" cy="58" r="1.8" fill="#D62828"/>
  <circle cx="38" cy="58" r="2" fill="#F4A261"/>
  <circle cx="82" cy="56" r="2.5" fill="#D62828"/>
</svg>`);

// 4. Plant-Based Smash Patty
saveSvg(ingredientsDir, 'plant-smash.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="plantGrad" cx="50%" cy="45%" r="50%">
      <stop offset="0%" stop-color="#5A3A22"/>
      <stop offset="80%" stop-color="#3D2413"/>
      <stop offset="100%" stop-color="#241408"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="72" rx="44" ry="22" fill="#0A0A0D" opacity="0.6"/>
  <path d="M 24,58 C 20,48 30,38 46,36 C 62,34 82,36 92,44 C 100,54 96,66 86,72 C 72,78 52,78 38,74 C 26,70 22,64 24,58 Z" fill="url(#plantGrad)"/>
  <!-- Crosshatch Grill Marks -->
  <path d="M 36,44 L 54,64 M 50,40 L 70,62 M 66,40 L 84,60" stroke="#1A0C04" stroke-width="3" stroke-linecap="round"/>
  <path d="M 54,42 L 36,60 M 68,40 L 48,64 M 82,44 L 64,64" stroke="#1A0C04" stroke-width="3" stroke-linecap="round"/>
  <!-- Herb specks -->
  <circle cx="48" cy="48" r="1.5" fill="#606C38"/>
  <circle cx="62" cy="52" r="1.5" fill="#606C38"/>
  <circle cx="72" cy="46" r="1.2" fill="#606C38"/>
</svg>`);

// 5. Brioche Bun (Top Crown)
saveSvg(ingredientsDir, 'brioche-top.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="bunGlaze" cx="45%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#E59938"/>
      <stop offset="50%" stop-color="#C5751E"/>
      <stop offset="100%" stop-color="#8A4807"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="76" rx="46" ry="18" fill="#0A0A0D" opacity="0.6"/>
  <!-- Golden Brioche Dome -->
  <path d="M 16,66 C 16,40 34,26 60,26 C 86,26 104,40 104,66 C 104,74 94,76 60,76 C 26,76 16,74 16,66 Z" fill="url(#bunGlaze)"/>
  <!-- Glossy Egg-wash Reflection -->
  <ellipse cx="50" cy="38" rx="26" ry="7" fill="#FFFFFF" opacity="0.25" transform="rotate(-8 50 38)"/>
  <!-- Toasted Golden Sesame Seeds -->
  <g fill="#F9E8B6" stroke="#C5751E" stroke-width="0.5">
    <ellipse cx="44" cy="38" rx="2" ry="4" transform="rotate(20 44 38)"/>
    <ellipse cx="58" cy="34" rx="2" ry="4" transform="rotate(-15 58 34)"/>
    <ellipse cx="72" cy="38" rx="2" ry="4" transform="rotate(35 72 38)"/>
    <ellipse cx="36" cy="48" rx="2" ry="4" transform="rotate(-25 36 48)"/>
    <ellipse cx="50" cy="46" rx="2" ry="4" transform="rotate(10 50 46)"/>
    <ellipse cx="64" cy="46" rx="2" ry="4" transform="rotate(-30 64 46)"/>
    <ellipse cx="78" cy="48" rx="2" ry="4" transform="rotate(20 78 48)"/>
    <ellipse cx="42" cy="58" rx="2" ry="4" transform="rotate(-10 42 58)"/>
    <ellipse cx="58" cy="56" rx="2" ry="4" transform="rotate(40 58 56)"/>
    <ellipse cx="72" cy="58" rx="2" ry="4" transform="rotate(-15 72 58)"/>
    <ellipse cx="86" cy="56" rx="2" ry="4" transform="rotate(25 86 56)"/>
  </g>
</svg>`);

// 6. Brioche Bun (Bottom)
saveSvg(ingredientsDir, 'brioche-bottom.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="bottomBun" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#E2963B"/>
      <stop offset="70%" stop-color="#C2731C"/>
      <stop offset="100%" stop-color="#914C09"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="18" fill="#0A0A0D" opacity="0.6"/>
  <!-- Rounded Bun Base -->
  <path d="M 18,52 C 18,48 30,46 60,46 C 90,46 102,48 102,52 L 100,64 C 98,74 84,78 60,78 C 36,78 22,74 20,64 Z" fill="url(#bottomBun)"/>
  <!-- Toasted crumb top rim -->
  <ellipse cx="60" cy="52" rx="42" ry="7" fill="#F4B768"/>
  <ellipse cx="60" cy="52" rx="38" ry="5.5" fill="#E89F48"/>
</svg>`);

// 7. Sesame Bun
saveSvg(ingredientsDir, 'sesame-bun.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="sesameDome" cx="45%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#E69C3D"/>
      <stop offset="60%" stop-color="#C9761A"/>
      <stop offset="100%" stop-color="#8C4605"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="76" rx="46" ry="18" fill="#0A0A0D" opacity="0.6"/>
  <path d="M 16,66 C 16,40 34,26 60,26 C 86,26 104,40 104,66 C 104,74 94,76 60,76 C 26,76 16,74 16,66 Z" fill="url(#sesameDome)"/>
  <ellipse cx="50" cy="38" rx="26" ry="7" fill="#FFFFFF" opacity="0.22" transform="rotate(-8 50 38)"/>
  <g fill="#FDF0CD" stroke="#A85B0B" stroke-width="0.4">
    <ellipse cx="38" cy="38" rx="1.8" ry="3.5" transform="rotate(15 38 38)"/>
    <ellipse cx="50" cy="34" rx="1.8" ry="3.5" transform="rotate(-20 50 34)"/>
    <ellipse cx="62" cy="33" rx="1.8" ry="3.5" transform="rotate(30 62 33)"/>
    <ellipse cx="74" cy="36" rx="1.8" ry="3.5" transform="rotate(-15 74 36)"/>
    <ellipse cx="32" cy="48" rx="1.8" ry="3.5" transform="rotate(25 32 48)"/>
    <ellipse cx="44" cy="46" rx="1.8" ry="3.5" transform="rotate(-10 44 46)"/>
    <ellipse cx="56" cy="44" rx="1.8" ry="3.5" transform="rotate(35 56 44)"/>
    <ellipse cx="68" cy="45" rx="1.8" ry="3.5" transform="rotate(-25 68 45)"/>
    <ellipse cx="80" cy="46" rx="1.8" ry="3.5" transform="rotate(10 80 46)"/>
    <ellipse cx="38" cy="56" rx="1.8" ry="3.5" transform="rotate(-30 38 56)"/>
    <ellipse cx="50" cy="54" rx="1.8" ry="3.5" transform="rotate(15 50 54)"/>
    <ellipse cx="62" cy="55" rx="1.8" ry="3.5" transform="rotate(-10 62 55)"/>
    <ellipse cx="74" cy="56" rx="1.8" ry="3.5" transform="rotate(40 74 56)"/>
    <ellipse cx="86" cy="56" rx="1.8" ry="3.5" transform="rotate(-20 86 56)"/>
  </g>
</svg>`);

// 8. Potato Bun
saveSvg(ingredientsDir, 'potato-bun.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="potatoRoll" cx="45%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#F2AF42"/>
      <stop offset="60%" stop-color="#D98A1B"/>
      <stop offset="100%" stop-color="#A65F06"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="18" fill="#0A0A0D" opacity="0.6"/>
  <!-- Pillow-soft squared-rounded roll -->
  <path d="M 20,64 C 18,44 32,28 60,28 C 88,28 102,44 100,64 C 98,72 88,74 60,74 C 32,74 22,72 20,64 Z" fill="url(#potatoRoll)"/>
  <!-- Soft matte pillow highlight -->
  <ellipse cx="54" cy="38" rx="24" ry="8" fill="#FFF2D6" opacity="0.3" transform="rotate(-5 54 38)"/>
</svg>`);

// 9. Lettuce Wrap
saveSvg(ingredientsDir, 'lettuce-wrap.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="lettuceGrad" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#80D035"/>
      <stop offset="70%" stop-color="#55A620"/>
      <stop offset="100%" stop-color="#34700F"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="46" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Crinkled fresh lettuce wrap cup -->
  <path d="M 22,60 C 16,42 30,30 46,34 C 54,28 66,28 74,32 C 86,28 102,38 98,54 C 104,66 94,76 80,78 C 66,80 50,78 38,76 C 24,74 18,70 22,60 Z" fill="url(#lettuceGrad)"/>
  <!-- Leaf Veins -->
  <path d="M 60,74 Q 60,50 56,36 M 58,56 Q 44,48 34,44 M 59,52 Q 72,46 84,42 M 60,64 Q 40,62 30,62 M 60,66 Q 78,64 88,64" stroke="#A7E662" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
</svg>`);

// 10. Melted American Cheddar Cheese
saveSvg(ingredientsDir, 'american-cheese.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="cheddarGrad" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#FFCA28"/>
      <stop offset="60%" stop-color="#FF9800"/>
      <stop offset="100%" stop-color="#E65100"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="46" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Melted Cheddar Square with Drooping Corners -->
  <path d="M 60,34 L 88,44 C 98,48 102,56 100,64 C 98,72 90,82 86,84 C 82,86 80,78 74,74 L 60,80 L 46,74 C 40,78 38,86 34,84 C 30,82 22,72 20,64 C 18,56 22,48 32,44 Z" fill="url(#cheddarGrad)"/>
  <!-- Glossy Melted Sheen -->
  <path d="M 44,44 L 60,38 L 76,44 L 60,50 Z" fill="#FFE082" opacity="0.6"/>
  <circle cx="52" cy="44" r="1.5" fill="#FFFFFF" opacity="0.7"/>
</svg>`);

// 11. Swiss Cheese
saveSvg(ingredientsDir, 'swiss-cheese.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="swissGrad" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#FFF8E1"/>
      <stop offset="70%" stop-color="#FFE082"/>
      <stop offset="100%" stop-color="#FFD54F"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="46" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Swiss slice -->
  <path d="M 60,34 L 92,44 C 98,52 98,64 88,72 L 60,80 L 32,72 C 22,64 22,52 28,44 Z" fill="url(#swissGrad)"/>
  <!-- Swiss Eyes (Holes) -->
  <ellipse cx="48" cy="50" rx="5" ry="3.5" fill="#FFCA28" stroke="#FFE082" stroke-width="1"/>
  <ellipse cx="72" cy="56" rx="6" ry="4" fill="#FFCA28" stroke="#FFE082" stroke-width="1"/>
  <ellipse cx="58" cy="64" rx="4" ry="2.5" fill="#FFCA28" stroke="#FFE082" stroke-width="1"/>
  <ellipse cx="38" cy="60" rx="3" ry="2" fill="#FFCA28"/>
  <ellipse cx="78" cy="46" rx="3.5" ry="2" fill="#FFCA28"/>
</svg>`);

// 12. Pepper Jack
saveSvg(ingredientsDir, 'pepper-jack.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="pjGrad" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="80%" stop-color="#FFF3CD"/>
      <stop offset="100%" stop-color="#FFE69C"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="46" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <path d="M 60,34 L 92,44 C 98,52 98,64 88,72 L 60,80 L 32,72 C 22,64 22,52 28,44 Z" fill="url(#pjGrad)"/>
  <!-- Red and Green Pepper Flecks -->
  <circle cx="44" cy="48" r="1.8" fill="#D62828"/>
  <circle cx="56" cy="44" r="1.5" fill="#2D6A4F"/>
  <circle cx="70" cy="48" r="2" fill="#D62828"/>
  <circle cx="40" cy="58" r="1.5" fill="#2D6A4F"/>
  <circle cx="52" cy="56" r="2" fill="#D62828"/>
  <circle cx="66" cy="58" r="1.8" fill="#2D6A4F"/>
  <circle cx="78" cy="54" r="1.6" fill="#D62828"/>
  <circle cx="58" cy="66" r="2" fill="#2D6A4F"/>
</svg>`);

// 13. Shredded Lettuce
saveSvg(ingredientsDir, 'shredded-lettuce.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Crisp Shredded Ribbon Clusters -->
  <g fill="#70E000" stroke="#388E3C" stroke-width="0.8">
    <path d="M 28,54 Q 38,44 48,52 Q 58,42 68,50 Q 80,44 88,52" fill="none" stroke-width="4" stroke-linecap="round"/>
    <path d="M 24,62 Q 36,56 46,64 Q 60,54 74,62 Q 86,58 96,64" fill="none" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 32,70 Q 44,66 58,72 Q 70,64 84,70" fill="none" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g fill="#A7F63C" stroke="#4CAF50" stroke-width="0.6">
    <path d="M 34,48 Q 44,40 54,46 Q 66,38 76,46" fill="none" stroke-width="3" stroke-linecap="round"/>
    <path d="M 40,58 Q 50,52 64,58 Q 78,50 86,56" fill="none" stroke-width="3.5" stroke-linecap="round"/>
  </g>
</svg>`);

// 14. Sliced Tomatoes
saveSvg(ingredientsDir, 'sliced-tomatoes.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="tomGrad" cx="45%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#FF3838"/>
      <stop offset="75%" stop-color="#D61818"/>
      <stop offset="100%" stop-color="#8E0808"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Two Thick Overlapping Juicy Tomato Slices -->
  <!-- Left Slice -->
  <ellipse cx="46" cy="56" rx="26" ry="19" fill="url(#tomGrad)"/>
  <ellipse cx="46" cy="56" rx="19" ry="13" fill="#A81010"/>
  <!-- Seed Pockets -->
  <circle cx="40" cy="52" r="3" fill="#FFC107"/>
  <circle cx="52" cy="52" r="3" fill="#FFC107"/>
  <circle cx="46" cy="60" r="3" fill="#FFC107"/>
  <!-- Right Slice -->
  <ellipse cx="72" cy="52" rx="26" ry="19" fill="url(#tomGrad)"/>
  <ellipse cx="72" cy="52" rx="19" ry="13" fill="#A81010"/>
  <circle cx="66" cy="48" r="3" fill="#FFC107"/>
  <circle cx="78" cy="48" r="3" fill="#FFC107"/>
  <circle cx="72" cy="56" r="3" fill="#FFC107"/>
  <!-- Juicy Highlight Reflections -->
  <ellipse cx="44" cy="48" rx="8" ry="3" fill="#FFFFFF" opacity="0.4" transform="rotate(-10 44 48)"/>
  <ellipse cx="70" cy="44" rx="8" ry="3" fill="#FFFFFF" opacity="0.4" transform="rotate(-10 70 44)"/>
</svg>`);

// 15. Dill Pickles
saveSvg(ingredientsDir, 'dill-pickles.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="pickleSkin" cx="50%" cy="45%" r="50%">
      <stop offset="0%" stop-color="#4E8A38"/>
      <stop offset="85%" stop-color="#346824"/>
      <stop offset="100%" stop-color="#1E4412"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Crinkle-Cut Pickles Stack -->
  <g transform="translate(36, 44)">
    <ellipse cx="0" cy="0" rx="18" ry="13" fill="url(#pickleSkin)"/>
    <ellipse cx="0" cy="0" rx="14" ry="9" fill="#6DA64E"/>
    <ellipse cx="-4" cy="0" rx="1" ry="2" fill="#E8F5E9"/>
    <ellipse cx="4" cy="0" rx="1" ry="2" fill="#E8F5E9"/>
    <!-- Crinkle ridges -->
    <path d="M -12,-4 Q 0,-2 12,-4 M -13,0 Q 0,2 13,0 M -12,4 Q 0,6 12,4" stroke="#255018" stroke-width="1"/>
  </g>
  <g transform="translate(68, 48)">
    <ellipse cx="0" cy="0" rx="19" ry="14" fill="url(#pickleSkin)"/>
    <ellipse cx="0" cy="0" rx="14" ry="10" fill="#6DA64E"/>
    <ellipse cx="-4" cy="0" rx="1" ry="2" fill="#E8F5E9"/>
    <ellipse cx="4" cy="0" rx="1" ry="2" fill="#E8F5E9"/>
    <path d="M -12,-4 Q 0,-2 12,-4 M -13,0 Q 0,2 13,0 M -12,4 Q 0,6 12,4" stroke="#255018" stroke-width="1"/>
  </g>
  <g transform="translate(50, 64)">
    <ellipse cx="0" cy="0" rx="19" ry="14" fill="url(#pickleSkin)"/>
    <ellipse cx="0" cy="0" rx="14" ry="10" fill="#6DA64E"/>
    <ellipse cx="-4" cy="0" rx="1" ry="2" fill="#E8F5E9"/>
    <ellipse cx="4" cy="0" rx="1" ry="2" fill="#E8F5E9"/>
    <path d="M -12,-4 Q 0,-2 12,-4 M -13,0 Q 0,2 13,0 M -12,4 Q 0,6 12,4" stroke="#255018" stroke-width="1"/>
  </g>
</svg>`);

// 16. Caramelized Onions
saveSvg(ingredientsDir, 'caramelized-onions.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Golden Buttery Onion Strands -->
  <g fill="none" stroke-linecap="round">
    <path d="M 28,52 Q 46,40 68,48 Q 84,56 94,48" stroke="#9C5B28" stroke-width="5"/>
    <path d="M 24,62 Q 44,52 64,60 Q 80,68 96,58" stroke="#7A3F16" stroke-width="5.5"/>
    <path d="M 32,70 Q 52,62 72,68 Q 86,72 92,66" stroke="#9C5B28" stroke-width="4.5"/>
    <path d="M 36,46 Q 54,42 74,45" stroke="#C47D3A" stroke-width="3"/>
    <path d="M 30,58 Q 50,54 70,57" stroke="#C47D3A" stroke-width="3.5"/>
  </g>
  <!-- Butter Glaze highlight -->
  <circle cx="54" cy="46" r="1.5" fill="#FFF3E0"/>
  <circle cx="68" cy="56" r="1.5" fill="#FFF3E0"/>
</svg>`);

// 17. Raw Red Onions
saveSvg(ingredientsDir, 'raw-red-onions.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Crisp Purple Onion Rings -->
  <g fill="none" stroke-linecap="round">
    <ellipse cx="50" cy="52" rx="24" ry="16" stroke="#9C1A74" stroke-width="5" stroke-dasharray="140" stroke-dashoffset="30"/>
    <ellipse cx="50" cy="52" rx="21" ry="13.5" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="140" stroke-dashoffset="30"/>
    <ellipse cx="68" cy="58" rx="22" ry="14" stroke="#9C1A74" stroke-width="5" stroke-dasharray="130" stroke-dashoffset="40"/>
    <ellipse cx="68" cy="58" rx="19.5" ry="12" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="130" stroke-dashoffset="40"/>
  </g>
</svg>`);

// 18. Jalapenos
saveSvg(ingredientsDir, 'jalapenos.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- 3 Spicy Green Jalapeno Wheels -->
  <g transform="translate(40, 50)">
    <circle cx="0" cy="0" r="16" fill="#1E5C38"/>
    <circle cx="0" cy="0" r="12" fill="#2E7D4E"/>
    <circle cx="0" cy="0" r="7" fill="#18181E"/>
    <circle cx="-3" cy="-2" r="1.5" fill="#FFE082"/>
    <circle cx="3" cy="-1" r="1.5" fill="#FFE082"/>
    <circle cx="0" cy="3" r="1.5" fill="#FFE082"/>
  </g>
  <g transform="translate(74, 52)">
    <circle cx="0" cy="0" r="17" fill="#1E5C38"/>
    <circle cx="0" cy="0" r="13" fill="#2E7D4E"/>
    <circle cx="0" cy="0" r="7" fill="#18181E"/>
    <circle cx="-3" cy="-2" r="1.5" fill="#FFE082"/>
    <circle cx="3" cy="-1" r="1.5" fill="#FFE082"/>
    <circle cx="0" cy="3" r="1.5" fill="#FFE082"/>
  </g>
  <g transform="translate(56, 68)">
    <circle cx="0" cy="0" r="16" fill="#1E5C38"/>
    <circle cx="0" cy="0" r="12" fill="#2E7D4E"/>
    <circle cx="0" cy="0" r="7" fill="#18181E"/>
    <circle cx="-3" cy="-2" r="1.5" fill="#FFE082"/>
    <circle cx="3" cy="-1" r="1.5" fill="#FFE082"/>
  </g>
</svg>`);

// 19. Crispy Bacon
saveSvg(ingredientsDir, 'crispy-bacon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="46" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Two Wavy Applewood Bacon Strips -->
  <g fill="none" stroke-linecap="round">
    <!-- Strip 1 -->
    <path d="M 20,44 Q 35,34 50,44 Q 65,54 80,44 Q 95,36 102,46" stroke="#6D1414" stroke-width="12"/>
    <path d="M 22,44 Q 35,35 50,44 Q 65,53 80,44 Q 94,37 100,46" stroke="#8E2424" stroke-width="9"/>
    <path d="M 24,44 Q 36,36 50,44 Q 64,52 80,44 Q 92,38 98,46" stroke="#E6AA8E" stroke-width="3.5"/>
    <!-- Strip 2 -->
    <path d="M 18,62 Q 34,52 50,62 Q 66,72 82,62 Q 96,54 104,64" stroke="#6D1414" stroke-width="12"/>
    <path d="M 20,62 Q 34,53 50,62 Q 66,71 82,62 Q 95,55 102,64" stroke="#8E2424" stroke-width="9"/>
    <path d="M 22,62 Q 35,54 50,62 Q 65,70 82,62 Q 94,56 100,64" stroke="#E6AA8E" stroke-width="3.5"/>
  </g>
</svg>`);

// 20. Sunny Fried Egg
saveSvg(ingredientsDir, 'fried-egg.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="yolkGrad" cx="40%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#FFC107"/>
      <stop offset="60%" stop-color="#FF9800"/>
      <stop offset="100%" stop-color="#E65100"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="46" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Crispy Lacy Egg White -->
  <path d="M 24,58 C 18,44 32,32 50,30 C 70,28 92,34 98,48 C 104,62 94,76 78,80 C 60,84 38,82 28,74 C 20,68 22,62 24,58 Z" fill="#F8F9FA"/>
  <!-- Brown crispy fringe -->
  <path d="M 22,60 Q 30,56 36,60 M 74,78 Q 84,76 92,70 M 96,50 Q 98,42 92,36" stroke="#A16207" stroke-width="2" stroke-linecap="round"/>
  <!-- Golden Runny Yolk -->
  <circle cx="58" cy="54" r="16" fill="url(#yolkGrad)"/>
  <ellipse cx="53" cy="49" rx="6" ry="3" fill="#FFFFFF" opacity="0.6" transform="rotate(-15 53 49)"/>
</svg>`);

// 21. Sautéed Mushrooms
saveSvg(ingredientsDir, 'sauteed-mushrooms.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="74" rx="44" ry="18" fill="#0A0A0D" opacity="0.5"/>
  <!-- Mushroom Caps -->
  <g transform="translate(42, 50)">
    <path d="M -16,8 C -16,-6 16,-6 16,8 Z" fill="#6B4B32"/>
    <ellipse cx="0" cy="8" rx="16" ry="4" fill="#4A301D"/>
    <ellipse cx="-4" cy="2" rx="6" ry="2" fill="#FFFFFF" opacity="0.25"/>
  </g>
  <g transform="translate(74, 52)">
    <path d="M -16,8 C -16,-6 16,-6 16,8 Z" fill="#6B4B32"/>
    <ellipse cx="0" cy="8" rx="16" ry="4" fill="#4A301D"/>
    <ellipse cx="-4" cy="2" rx="6" ry="2" fill="#FFFFFF" opacity="0.25"/>
  </g>
  <g transform="translate(58, 66)">
    <path d="M -18,9 C -18,-7 18,-7 18,9 Z" fill="#583C25"/>
    <ellipse cx="0" cy="9" rx="18" ry="4.5" fill="#3D2614"/>
    <ellipse cx="-5" cy="2" rx="7" ry="2.5" fill="#FFFFFF" opacity="0.25"/>
  </g>
</svg>`);

// SIDES:
// 22. Seasoned Curly Fries
saveSvg(sidesDir, 'curly-fries.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <linearGradient id="fryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F9C74F"/>
      <stop offset="100%" stop-color="#D48B1E"/>
    </linearGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="82" rx="42" ry="16" fill="#0A0A0D" opacity="0.5"/>
  <!-- Red Takeout Carton Sleeve -->
  <path d="M 34,58 L 40,88 C 40,92 80,92 80,88 L 86,58 Z" fill="#D62828"/>
  <ellipse cx="60" cy="58" rx="26" ry="6" fill="#9E1C1C"/>
  <circle cx="60" cy="74" r="8" fill="#FFB703"/>
  <text x="60" y="78" fill="#D62828" font-size="9" font-weight="900" text-anchor="middle">DG</text>
  <!-- Golden Spiral Curly Fries overflowing -->
  <g fill="none" stroke="url(#fryGrad)" stroke-width="5" stroke-linecap="round">
    <path d="M 44,56 Q 34,44 48,34 Q 58,46 46,58"/>
    <path d="M 58,54 Q 52,36 68,28 Q 78,42 66,54"/>
    <path d="M 72,56 Q 84,42 74,32 Q 64,46 76,56"/>
    <path d="M 50,46 Q 64,38 56,26"/>
    <path d="M 68,48 Q 80,36 86,46"/>
  </g>
  <!-- Seasoning specks -->
  <circle cx="48" cy="38" r="1" fill="#D62828"/>
  <circle cx="64" cy="32" r="1" fill="#D62828"/>
  <circle cx="74" cy="40" r="1" fill="#D62828"/>
</svg>`);

// 23. Waffle Fries
saveSvg(sidesDir, 'waffle-fries.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="waffleGrad" cx="45%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#F9C74F"/>
      <stop offset="80%" stop-color="#D49A28"/>
      <stop offset="100%" stop-color="#A26C08"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="78" rx="42" ry="16" fill="#0A0A0D" opacity="0.5"/>
  <!-- Criss-cross Waffle Fry Discs -->
  <g transform="translate(44, 50) rotate(-15)">
    <rect x="-18" y="-18" width="36" height="36" rx="6" fill="url(#waffleGrad)"/>
    <!-- Lattice holes -->
    <rect x="-12" y="-12" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="0" y="-12" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="-6" y="-3" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="6" y="-3" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="-12" y="6" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="0" y="6" width="6" height="6" fill="#18181E" rx="1"/>
  </g>
  <g transform="translate(74, 56) rotate(18)">
    <rect x="-18" y="-18" width="36" height="36" rx="6" fill="url(#waffleGrad)"/>
    <rect x="-12" y="-12" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="0" y="-12" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="-6" y="-3" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="6" y="-3" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="-12" y="6" width="6" height="6" fill="#18181E" rx="1"/>
    <rect x="0" y="6" width="6" height="6" fill="#18181E" rx="1"/>
  </g>
</svg>`);

// 24. Onion Rings
saveSvg(sidesDir, 'onion-rings.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="ringGrad" cx="45%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#E28E32"/>
      <stop offset="70%" stop-color="#B85E12"/>
      <stop offset="100%" stop-color="#7E3704"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="80" rx="44" ry="16" fill="#0A0A0D" opacity="0.5"/>
  <!-- Stack of 3 Panko Battered Crispy Rings -->
  <!-- Ring 1 -->
  <g transform="translate(60, 68) rotate(5)">
    <ellipse cx="0" cy="0" rx="28" ry="14" fill="url(#ringGrad)"/>
    <ellipse cx="0" cy="0" rx="16" ry="7" fill="#18181E"/>
    <ellipse cx="-12" cy="-4" rx="8" ry="3" fill="#F4A261" opacity="0.4"/>
  </g>
  <!-- Ring 2 -->
  <g transform="translate(56, 54) rotate(-8)">
    <ellipse cx="0" cy="0" rx="26" ry="13" fill="url(#ringGrad)"/>
    <ellipse cx="0" cy="0" rx="14" ry="6.5" fill="#18181E"/>
    <ellipse cx="-10" cy="-3" rx="7" ry="2.5" fill="#F4A261" opacity="0.4"/>
  </g>
  <!-- Ring 3 -->
  <g transform="translate(62, 40) rotate(12)">
    <ellipse cx="0" cy="0" rx="24" ry="12" fill="url(#ringGrad)"/>
    <ellipse cx="0" cy="0" rx="13" ry="6" fill="#18181E"/>
    <ellipse cx="-9" cy="-3" rx="6" ry="2.5" fill="#F4A261" opacity="0.4"/>
  </g>
</svg>`);

// 25. Craft Soda Can
saveSvg(sidesDir, 'craft-cola.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <linearGradient id="canMetal" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7B0F0F"/>
      <stop offset="25%" stop-color="#D62828"/>
      <stop offset="60%" stop-color="#E63946"/>
      <stop offset="85%" stop-color="#D62828"/>
      <stop offset="100%" stop-color="#550808"/>
    </linearGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="86" rx="26" ry="10" fill="#0A0A0D" opacity="0.5"/>
  <!-- Silver Top Rim -->
  <ellipse cx="60" cy="38" rx="22" ry="6" fill="#CCCCCC"/>
  <ellipse cx="60" cy="38" rx="19" ry="4.5" fill="#999999"/>
  <!-- Red Aluminum Can Body -->
  <path d="M 38,38 L 38,82 C 38,88 82,88 82,82 L 82,38 Z" fill="url(#canMetal)"/>
  <!-- Silver Pull Tab -->
  <rect x="56" y="34" width="8" height="6" rx="1" fill="#E0E0E0"/>
  <!-- Can Brand Text -->
  <text x="60" y="58" fill="#FFFFFF" font-size="10" font-weight="900" text-anchor="middle" letter-spacing="1">DOUBLE</text>
  <text x="60" y="70" fill="#FCBF49" font-size="12" font-weight="900" text-anchor="middle">GOOD</text>
  <text x="60" y="78" fill="#FFFFFF" font-size="6" font-family="monospace" text-anchor="middle" opacity="0.8">CANE SODA</text>
  <!-- Condensation droplets -->
  <circle cx="44" cy="52" r="1" fill="#FFFFFF" opacity="0.6"/>
  <circle cx="46" cy="68" r="1.2" fill="#FFFFFF" opacity="0.6"/>
  <circle cx="76" cy="62" r="1" fill="#FFFFFF" opacity="0.6"/>
</svg>`);

// 26. Malted Vanilla Shake
saveSvg(sidesDir, 'vanilla-shake.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <linearGradient id="shakeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#EAE2B7"/>
      <stop offset="50%" stop-color="#FFFDF0"/>
      <stop offset="100%" stop-color="#E0D7A7"/>
    </linearGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="88" rx="24" ry="8" fill="#0A0A0D" opacity="0.5"/>
  <!-- Striped Straw Piercing Top -->
  <g transform="translate(68, 20) rotate(15)">
    <rect x="-2.5" y="0" width="5" height="36" fill="#FFFFFF"/>
    <path d="M -2.5,4 L 2.5,8 M -2.5,12 L 2.5,16 M -2.5,20 L 2.5,24 M -2.5,28 L 2.5,32" stroke="#D62828" stroke-width="2"/>
  </g>
  <!-- Whipped Cream Swirl -->
  <path d="M 44,48 C 40,40 50,32 60,32 C 70,32 78,40 76,48 Z" fill="#FFFDF5"/>
  <circle cx="60" cy="32" r="5" fill="#D62828"/>
  <!-- Tapered Shake Cup -->
  <path d="M 40,48 L 46,84 C 46,88 74,88 74,84 L 80,48 Z" fill="url(#shakeGrad)"/>
  <ellipse cx="60" cy="48" rx="20" ry="4" fill="#D6CFA0"/>
  <!-- DG Cup Badge -->
  <circle cx="60" cy="66" r="7" fill="#003049"/>
  <text x="60" y="69" fill="#FCBF49" font-size="7" font-weight="900" text-anchor="middle">DG</text>
</svg>`);

// 27. House Buttermilk Ranch
saveSvg(sidesDir, 'house-ranch.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <radialGradient id="ranchGrad" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="80%" stop-color="#F4F1DE"/>
      <stop offset="100%" stop-color="#E2DEB8"/>
    </radialGradient>
  </defs>
  <rect width="120" height="120" rx="20" fill="#18181E"/>
  <ellipse cx="60" cy="80" rx="36" ry="14" fill="#0A0A0D" opacity="0.5"/>
  <!-- Dipping Sauce Tub -->
  <path d="M 32,54 L 38,76 C 38,80 82,80 82,76 L 88,54 Z" fill="#E0E0E0"/>
  <!-- Cream Dip Surface -->
  <ellipse cx="60" cy="54" rx="28" ry="10" fill="url(#ranchGrad)"/>
  <ellipse cx="60" cy="54" rx="24" ry="8" fill="#F8F6EC"/>
  <!-- Dill & Chive Specks -->
  <circle cx="52" cy="52" r="1.2" fill="#2D6A4F"/>
  <circle cx="64" cy="50" r="1.5" fill="#2D6A4F"/>
  <circle cx="58" cy="56" r="1" fill="#2D6A4F"/>
  <circle cx="70" cy="54" r="1.2" fill="#2D6A4F"/>
  <circle cx="48" cy="56" r="1" fill="#2D6A4F"/>
</svg>`);

console.log('All 27 custom food SVGs generated successfully!');
