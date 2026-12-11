import * as THREE from 'three';
import { createCurlyFryGeometry, createOnionRingGeometry } from './IngredientMeshes';

// Paper carton sleeve for fries
function createFriesCartonMesh(): THREE.Group {
  const group = new THREE.Group();

  const redMat = new THREE.MeshStandardMaterial({
    color: '#D62828',
    roughness: 0.7,
  });

  // Tapered fries cup
  const cupGeom = new THREE.CylinderGeometry(0.55, 0.42, 1.1, 20, 1, true);
  const cupMesh = new THREE.Mesh(cupGeom, redMat);
  cupMesh.position.y = 0.55;
  cupMesh.castShadow = true;
  group.add(cupMesh);

  // Bottom seal
  const bottomGeom = new THREE.CircleGeometry(0.42, 20);
  const bottomMesh = new THREE.Mesh(bottomGeom, redMat);
  bottomMesh.rotation.x = Math.PI / 2;
  group.add(bottomMesh);

  // Yellow DG emblem on carton front
  const emblemGeom = new THREE.PlaneGeometry(0.35, 0.35);
  const emblemMat = new THREE.MeshBasicMaterial({ color: '#FFB703' });
  const emblemMesh = new THREE.Mesh(emblemGeom, emblemMat);
  emblemMesh.position.set(0, 0.6, 0.52);
  group.add(emblemMesh);

  return group;
}

// Builds Curly Fries Carton Assembly
export function createCurlyFriesAssembly(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'side-curly-fries';

  // Carton sleeve
  const sleeve = createFriesCartonMesh();
  group.add(sleeve);

  // Fry Material (Golden crisp potato with subtle spice roughness)
  const fryMat = new THREE.MeshStandardMaterial({
    color: '#E09F3E',
    roughness: 0.65,
    metalness: 0.05,
  });

  // 12 curly fries sticking out at appetizing angles
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.3;
    const r = 0.12 + Math.random() * 0.28;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    const y = 0.8 + Math.random() * 0.4;

    const fryGeom = createCurlyFryGeometry(2.5 + Math.random() * 1.5, 0.6 + Math.random() * 0.3, 0.12);
    const fryMesh = new THREE.Mesh(fryGeom, fryMat);
    fryMesh.position.set(x, y, z);
    fryMesh.rotation.set(
      (Math.random() - 0.5) * 0.5,
      Math.random() * Math.PI,
      (Math.random() - 0.5) * 0.5
    );
    fryMesh.scale.setScalar(0.7 + Math.random() * 0.25);
    fryMesh.castShadow = true;
    group.add(fryMesh);
  }

  return group;
}

// Builds Waffle Fries Assembly
export function createWaffleFriesAssembly(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'side-waffle-fries';

  const sleeve = createFriesCartonMesh();
  group.add(sleeve);

  const waffleMat = new THREE.MeshStandardMaterial({
    color: '#D4A373',
    roughness: 0.7,
  });

  // Waffle discs
  for (let i = 0; i < 8; i++) {
    const waffleGeom = new THREE.CylinderGeometry(0.34, 0.34, 0.06, 16);
    const waffleMesh = new THREE.Mesh(waffleGeom, waffleMat);
    waffleMesh.position.set(
      (Math.random() - 0.5) * 0.2,
      0.8 + i * 0.09,
      (Math.random() - 0.5) * 0.2
    );
    waffleMesh.rotation.set(
      Math.PI / 4 + (Math.random() - 0.5) * 0.4,
      Math.random() * Math.PI,
      (Math.random() - 0.5) * 0.3
    );
    waffleMesh.castShadow = true;
    group.add(waffleMesh);
  }

  return group;
}

// Builds Crispy Onion Rings Stack
export function createOnionRingsAssembly(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'side-onion-rings';

  const ringMat = new THREE.MeshStandardMaterial({
    color: '#BC6C25',
    roughness: 0.75,
  });

  // Stack of 5 thick onion rings slightly jumbled
  const count = 5;
  for (let i = 0; i < count; i++) {
    const ringGeom = createOnionRingGeometry(0.38 - i * 0.02, 0.08);
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.position.set(
      (Math.random() - 0.5) * 0.08,
      0.1 + i * 0.16,
      (Math.random() - 0.5) * 0.08
    );
    ringMesh.rotation.set(
      Math.PI / 2 + (Math.random() - 0.5) * 0.2,
      (Math.random() - 0.5) * 0.3,
      Math.random() * Math.PI
    );
    ringMesh.castShadow = true;
    group.add(ringMesh);
  }

  return group;
}

// Builds Cold Soda Can
export function createCraftColaAssembly(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'side-craft-cola';

  // Can Body
  const canRadius = 0.35;
  const canHeight = 1.1;

  // Rich metallic burgundy red
  const redCanMat = new THREE.MeshStandardMaterial({
    color: '#9E1C1C',
    metalness: 0.75,
    roughness: 0.25,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#E0E0E0',
    metalness: 0.9,
    roughness: 0.15,
  });

  const bodyGeom = new THREE.CylinderGeometry(canRadius, canRadius, canHeight * 0.88, 24);
  const bodyMesh = new THREE.Mesh(bodyGeom, redCanMat);
  bodyMesh.position.y = canHeight / 2;
  bodyMesh.castShadow = true;
  group.add(bodyMesh);

  // Top and bottom bevels
  const topRimGeom = new THREE.CylinderGeometry(canRadius * 0.88, canRadius, 0.08, 24);
  const topRim = new THREE.Mesh(topRimGeom, chromeMat);
  topRim.position.y = canHeight * 0.88 + 0.04;
  group.add(topRim);

  const lidGeom = new THREE.CircleGeometry(canRadius * 0.88, 24);
  const lid = new THREE.Mesh(lidGeom, chromeMat);
  lid.rotation.x = -Math.PI / 2;
  lid.position.y = canHeight * 0.88 + 0.08;
  group.add(lid);

  // Pull Tab
  const tabGeom = new THREE.BoxGeometry(0.12, 0.01, 0.24);
  const tabMesh = new THREE.Mesh(tabGeom, chromeMat);
  tabMesh.position.set(0, canHeight * 0.88 + 0.09, 0.06);
  group.add(tabMesh);

  return group;
}

// Builds Malted Milkshake Cup with Whipped Cream & Straw
export function createVanillaShakeAssembly(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'side-vanilla-shake';

  const cupMat = new THREE.MeshStandardMaterial({
    color: '#F8F9FA',
    roughness: 0.3,
  });

  // Tapered shake cup
  const cupGeom = new THREE.CylinderGeometry(0.42, 0.3, 1.25, 24);
  const cupMesh = new THREE.Mesh(cupGeom, cupMat);
  cupMesh.position.y = 1.25 / 2;
  cupMesh.castShadow = true;
  group.add(cupMesh);

  // Clear Dome Lid
  const domeMat = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF',
    transmission: 0.7,
    opacity: 1,
    transparent: true,
    roughness: 0.1,
    ior: 1.45,
  });
  const domeGeom = new THREE.SphereGeometry(0.42, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2);
  const domeMesh = new THREE.Mesh(domeGeom, domeMat);
  domeMesh.position.y = 1.25;
  group.add(domeMesh);

  // Whipped cream swirl inside dome
  const creamMat = new THREE.MeshStandardMaterial({ color: '#FFFDF0', roughness: 0.5 });
  const creamGeom = new THREE.ConeGeometry(0.35, 0.45, 16);
  const creamMesh = new THREE.Mesh(creamGeom, creamMat);
  creamMesh.position.y = 1.25 + 0.18;
  group.add(creamMesh);

  // Striped Red/White straw piercing top
  const strawMat = new THREE.MeshStandardMaterial({ color: '#D62828', roughness: 0.3 });
  const strawGeom = new THREE.CylinderGeometry(0.025, 0.025, 0.8, 12);
  const strawMesh = new THREE.Mesh(strawGeom, strawMat);
  strawMesh.position.set(0.08, 1.5, 0);
  strawMesh.rotation.z = -0.22;
  group.add(strawMesh);

  return group;
}

// Builds Dipping Sauce Tub
export function createRanchTubAssembly(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'side-house-ranch';

  const tubMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.3 });
  const tubGeom = new THREE.CylinderGeometry(0.32, 0.24, 0.25, 20);
  const tubMesh = new THREE.Mesh(tubGeom, tubMat);
  tubMesh.position.y = 0.125;
  group.add(tubMesh);

  // Cream dip surface
  const dipMat = new THREE.MeshStandardMaterial({ color: '#F4F1DE', roughness: 0.5 });
  const dipGeom = new THREE.CircleGeometry(0.3, 20);
  const dipMesh = new THREE.Mesh(dipGeom, dipMat);
  dipMesh.rotation.x = -Math.PI / 2;
  dipMesh.position.y = 0.24;
  group.add(dipMesh);

  return group;
}
