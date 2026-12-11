import * as THREE from 'three';

// Procedurally generate a branded greaseproof checker paper texture
export function createGreaseproofPaperTexture(): THREE.CanvasTexture {
  if (typeof document === 'undefined') {
    return new THREE.CanvasTexture(new Image() as unknown as HTMLCanvasElement);
  }
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const size = 32;
    const cols = 512 / size;
    const rows = 512 / size;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const isRed = (r + c) % 2 === 0;
        ctx.fillStyle = isRed ? '#781A1D' : '#F6F0E6';
        ctx.fillRect(c * size, r * size, size, size);

        // Add subtle text watermark on some white squares
        if (!isRed && (r * cols + c) % 5 === 0) {
          ctx.save();
          ctx.translate(c * size + size / 2, r * size + size / 2);
          ctx.rotate(-Math.PI / 4);
          ctx.fillStyle = '#C59B27';
          ctx.font = 'bold 7px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('DG', 0, 0);
          ctx.restore();
        }
      }
    }

    // Add subtle crinkle / vignette
    const grad = ctx.createRadialGradient(256, 256, 120, 256, 256, 256);
    grad.addColorStop(0, 'rgba(255,255,255,0.06)');
    grad.addColorStop(1, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}

// Procedural brand carton texture with sharp typography in luxury gold & deep charcoal
export function createBoxCartonTexture(): THREE.CanvasTexture {
  if (typeof document === 'undefined') {
    return new THREE.CanvasTexture(new Image() as unknown as HTMLCanvasElement);
  }
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Luxury matte obsidian background
    ctx.fillStyle = '#141418';
    ctx.fillRect(0, 0, 512, 160);

    // Double Gold Foil Border
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, 492, 140);
    ctx.lineWidth = 1;
    ctx.strokeRect(16, 16, 480, 128);

    // Header stamp in metallic champagne gold
    ctx.fillStyle = '#D4AF37';
    ctx.font = '900 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DOUBLE GOOD', 256, 64);

    ctx.font = 'bold 12px sans-serif';
    ctx.fillStyle = '#F6F0E6';
    ctx.fillText('★ ARTISANAL SMASH BURGERS & CRAFT SIDES ★', 256, 98);

    ctx.font = '10px monospace';
    ctx.fillStyle = '#A38954';
    ctx.fillText('CHEF’S TABLE EDITION • FRESH GRIDDLED • EST. 2024', 256, 124);
  }

  return new THREE.CanvasTexture(canvas);
}

// Build 3D Takeout Box Assembly
export function createTakeoutBoxGroup(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'takeout-box';

  // Luxury Dark Espresso Artisan Kraft Carton
  const kraftMat = new THREE.MeshStandardMaterial({
    color: '#2C231C',
    roughness: 0.75,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });

  const paperTexture = createGreaseproofPaperTexture();
  const greasePaperMat = new THREE.MeshStandardMaterial({
    map: paperTexture,
    roughness: 0.45,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  // Box Dimensions
  const boxWidth = 5.6;
  const boxDepth = 3.6;
  const boxHeight = 0.95;
  const wallThick = 0.08;

  // Solid Bottom Base
  const baseGeom = new THREE.BoxGeometry(boxWidth, wallThick, boxDepth);
  const baseMesh = new THREE.Mesh(baseGeom, kraftMat);
  baseMesh.position.y = -wallThick / 2;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // Outer Walls
  // Back Wall
  const backGeom = new THREE.BoxGeometry(boxWidth, boxHeight, wallThick);
  const backMesh = new THREE.Mesh(backGeom, kraftMat);
  backMesh.position.set(0, boxHeight / 2, -boxDepth / 2 + wallThick / 2);
  backMesh.castShadow = true;
  group.add(backMesh);

  // Front Wall (low front lip for appetizing viewing angle)
  const frontHeight = boxHeight * 0.58;
  const frontGeom = new THREE.BoxGeometry(boxWidth, frontHeight, wallThick);
  const frontMesh = new THREE.Mesh(frontGeom, kraftMat);
  frontMesh.position.set(0, frontHeight / 2, boxDepth / 2 - wallThick / 2);
  group.add(frontMesh);

  // Left Wall
  const leftGeom = new THREE.BoxGeometry(wallThick, boxHeight, boxDepth);
  const leftMesh = new THREE.Mesh(leftGeom, kraftMat);
  leftMesh.position.set(-boxWidth / 2 + wallThick / 2, boxHeight / 2, 0);
  group.add(leftMesh);

  // Right Wall
  const rightGeom = new THREE.BoxGeometry(wallThick, boxHeight, boxDepth);
  const rightMesh = new THREE.Mesh(rightGeom, kraftMat);
  rightMesh.position.set(boxWidth / 2 - wallThick / 2, boxHeight / 2, 0);
  group.add(rightMesh);

  // Divider Wall (Splits Main Burger Cavity on Left from Side Compartment on Right)
  const dividerX = 0.75;
  const divGeom = new THREE.BoxGeometry(wallThick * 1.2, boxHeight * 0.85, boxDepth - wallThick * 2);
  const divMesh = new THREE.Mesh(divGeom, kraftMat);
  divMesh.position.set(dividerX, (boxHeight * 0.85) / 2, 0);
  divMesh.castShadow = true;
  group.add(divMesh);

  // Greaseproof Paper Liner in Main Cavity (Left)
  const paperWidth = boxWidth / 2 + dividerX - 0.25; // ~3.3
  const paperDepth = boxDepth - 0.25;
  const paperGeom = new THREE.PlaneGeometry(paperWidth, paperDepth, 16, 16);
  const paperPos = paperGeom.attributes.position;
  for (let i = 0; i < paperPos.count; i++) {
    const px = paperPos.getX(i);
    const py = paperPos.getY(i);
    const crinkle = Math.sin(px * 12) * Math.cos(py * 12) * 0.015;
    paperPos.setZ(i, crinkle);
  }
  paperGeom.computeVertexNormals();

  const paperMesh = new THREE.Mesh(paperGeom, greasePaperMat);
  paperMesh.rotation.x = -Math.PI / 2;
  paperMesh.position.set(-boxWidth / 2 + paperWidth / 2 + 0.12, 0.01, 0);
  paperMesh.receiveShadow = true;
  group.add(paperMesh);

  // Clean Dark Espresso Floor Liner for Side Compartment (Right)
  const sideFloorWidth = boxWidth / 2 - dividerX - 0.2;
  const sideFloorGeom = new THREE.PlaneGeometry(sideFloorWidth, paperDepth);
  const sideFloorMat = new THREE.MeshStandardMaterial({
    color: '#342A22',
    roughness: 0.75,
    side: THREE.DoubleSide,
  });
  const sideFloorMesh = new THREE.Mesh(sideFloorGeom, sideFloorMat);
  sideFloorMesh.rotation.x = -Math.PI / 2;
  sideFloorMesh.position.set(dividerX + wallThick + sideFloorWidth / 2 + 0.04, 0.01, 0);
  sideFloorMesh.receiveShadow = true;
  group.add(sideFloorMesh);

  // Brand Carton Logo on Front Wall Face
  const logoTexture = createBoxCartonTexture();
  const logoMat = new THREE.MeshStandardMaterial({
    map: logoTexture,
    roughness: 0.6,
    side: THREE.DoubleSide,
  });
  const logoGeom = new THREE.PlaneGeometry(3.0, 0.44);
  const logoMesh = new THREE.Mesh(logoGeom, logoMat);
  logoMesh.position.set(0, frontHeight / 2, boxDepth / 2 + 0.005);
  group.add(logoMesh);

  return group;
}
