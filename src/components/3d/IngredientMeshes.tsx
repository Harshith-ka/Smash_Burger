import * as THREE from 'three';

// Generates procedural sesame seeds sitting proud on top of the brioche dome surface
export function createSesameSeedsGroup(count: number = 54, domeRadius: number = 1.06, domeHeight: number = 0.52): THREE.Group {
  const group = new THREE.Group();

  const seedMat = new THREE.MeshStandardMaterial({
    color: '#F8E9C4',
    roughness: 0.45,
    metalness: 0.05,
  });

  const seedGeom = new THREE.ConeGeometry(0.024, 0.065, 6);
  seedGeom.scale(1, 0.35, 1.8);

  for (let i = 0; i < count; i++) {
    // Distribute on the upper dome using fibonacci spiral
    const phi = Math.acos(1 - 0.72 * ((i + 0.5) / count));
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;

    const x = domeRadius * Math.sin(phi) * Math.cos(theta);
    const z = domeRadius * Math.sin(phi) * Math.sin(theta);
    // Profile matches the scaled hemisphere dome
    const y = Math.cos(phi) * domeHeight + 0.008;

    const seedMesh = new THREE.Mesh(seedGeom, seedMat);
    seedMesh.position.set(x, y, z);

    // Orient seed along surface normal
    const normal = new THREE.Vector3(x, y * 1.6, z).normalize();
    seedMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    seedMesh.rotateY(Math.random() * Math.PI);
    seedMesh.castShadow = true;

    group.add(seedMesh);
  }

  return group;
}

// Procedural smash patty geometry with crispy lacy irregular edges & caramelized sear
export function createSmashPattyGeometry(radius: number = 1.06, thickness: number = 0.22): THREE.BufferGeometry {
  const segments = 64;
  const geom = new THREE.CylinderGeometry(radius, radius * 1.02, thickness, segments, 6);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const r = Math.sqrt(x * x + z * z);
    if (r > radius * 0.55) {
      // Crispy lacy caramelized smash griddle edges
      const angle = Math.atan2(z, x);
      const edgeNoise =
        Math.sin(angle * 9) * 0.055 +
        Math.cos(angle * 17) * 0.035 +
        Math.sin(angle * 31) * 0.02;
      const factor = 1 + edgeNoise;
      pos.setX(i, x * factor);
      pos.setZ(i, z * factor);

      // Griddle sizzle uneven crust
      if (Math.abs(y) > thickness * 0.35) {
        const surfNoise = (Math.sin(x * 14) + Math.cos(z * 14)) * 0.016;
        pos.setY(i, y + surfNoise);
      }
    }
  }

  geom.computeVertexNormals();
  return geom;
}

// Procedural melted cheese slice with soft drooping corners draping over the hot patty
export function createMeltedCheeseGeometry(size: number = 1.95, thickness: number = 0.05): THREE.BufferGeometry {
  const segments = 32;
  const geom = new THREE.BoxGeometry(size, thickness, size, segments, 2, segments);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const nx = Math.abs(x) / (size / 2);
    const nz = Math.abs(z) / (size / 2);
    const cornerFactor = Math.pow(nx * nz, 1.8);

    // Droop the 4 melted corners smoothly down over the patty edges
    if (cornerFactor > 0.3) {
      const droop = (cornerFactor - 0.3) * 0.24;
      pos.setY(i, y - droop);

      // Soft curved pull inward
      pos.setX(i, x * (1 - (cornerFactor - 0.3) * 0.06));
      pos.setZ(i, z * (1 - (cornerFactor - 0.3) * 0.06));
    }

    // Slight soft center sagging onto hot beef
    const distCenter = Math.sqrt(x * x + z * z);
    if (distCenter < size * 0.45) {
      pos.setY(i, y - 0.012);
    }
  }

  geom.computeVertexNormals();
  return geom;
}

// Procedural curly fry spiral
export function createCurlyFryGeometry(turns: number = 3.5, height: number = 0.7, radius: number = 0.22): THREE.BufferGeometry {
  const points: THREE.Vector3[] = [];
  const count = 50;
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const angle = t * Math.PI * 2 * turns;
    const r = radius * (0.8 + Math.sin(t * Math.PI) * 0.4);
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    const y = (t - 0.5) * height;
    points.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.TubeGeometry(curve, 40, 0.045, 8, false);
}

// Procedural onion ring torus
export function createOnionRingGeometry(radius: number = 0.38, tubeRadius: number = 0.085): THREE.BufferGeometry {
  const geom = new THREE.TorusGeometry(radius, tubeRadius, 16, 36);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const bump = (Math.sin(x * 22) + Math.cos(z * 22)) * 0.008;
    pos.setX(i, x + bump);
    pos.setY(i, y + bump);
    pos.setZ(i, z + bump);
  }
  geom.computeVertexNormals();
  return geom;
}
