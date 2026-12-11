import * as THREE from 'three';
import { BurgerStackLayer } from '@/types/burger';
import { INGREDIENTS } from '@/data/ingredients';
import {
  createSesameSeedsGroup,
  createSmashPattyGeometry,
  createMeltedCheeseGeometry,
} from './IngredientMeshes';
import { createSauceGeometry } from '@/utils/proceduralSauce';

// Procedurally builds a 3D mesh group for any burger ingredient layer
export function createLayerMesh(layer: BurgerStackLayer): THREE.Group {
  const group = new THREE.Group();
  group.name = `layer-${layer.ingredientId}`;

  // Check if this is a squirted sauce layer
  if (layer.ingredientId.startsWith('sauce-')) {
    const sauceColor = layer.sauceColor || '#D62828';
    const sauceMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(sauceColor),
      roughness: 0.15, // wet glossy sauce
      metalness: 0.05,
    });

    if (layer.sauceSplineData && layer.sauceSplineData.length > 2) {
      const tubeGeom = createSauceGeometry(layer.sauceSplineData, 48, 0.045, 8);
      const sauceMesh = new THREE.Mesh(tubeGeom, sauceMat);
      sauceMesh.castShadow = true;
      group.add(sauceMesh);
    } else {
      const dollopGeom = new THREE.CylinderGeometry(0.7, 0.75, 0.04, 24);
      const dollopMesh = new THREE.Mesh(dollopGeom, sauceMat);
      group.add(dollopMesh);
    }

    return group;
  }

  const ing = INGREDIENTS[layer.ingredientId];
  if (!ing) return group;

  switch (ing.id) {
    case 'brioche-bottom': {
      const bunMat = new THREE.MeshStandardMaterial({
        color: '#D48E44',
        roughness: 0.75,
        metalness: 0.02,
      });
      // Bottom bun centered vertically from -0.14 to +0.14
      const geom = new THREE.CylinderGeometry(1.04, 0.96, 0.28, 36);
      const mesh = new THREE.Mesh(geom, bunMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      break;
    }

    case 'brioche-top':
    case 'sesame-bun': {
      // Golden egg-washed brioche crown
      const crownMat = new THREE.MeshStandardMaterial({
        color: ing.id === 'sesame-bun' ? '#D2802B' : '#C4741E',
        roughness: 0.3, // appetizing glossy egg-wash glaze
        metalness: 0.03,
      });

      const domeHeight = 0.52;
      const domeRadius = 1.05;

      // Hemispherical dome
      const domeGeom = new THREE.SphereGeometry(domeRadius, 40, 28, 0, Math.PI * 2, 0, Math.PI / 2);
      domeGeom.scale(1, domeHeight / domeRadius, 1);

      // Offset geometry vertices so the flat cut bottom sits exactly at y = -domeHeight/2
      // This eliminates any floating air gap!
      domeGeom.translate(0, -domeHeight / 2, 0);

      const domeMesh = new THREE.Mesh(domeGeom, crownMat);
      domeMesh.castShadow = true;
      group.add(domeMesh);

      // Sesame seeds scattered on top of the dome
      const seedCount = ing.id === 'sesame-bun' ? 68 : 48;
      const seedsGroup = createSesameSeedsGroup(seedCount, domeRadius, domeHeight);
      seedsGroup.position.y = -domeHeight / 2; // match offset
      group.add(seedsGroup);
      break;
    }

    case 'potato-bun': {
      const bunMat = new THREE.MeshStandardMaterial({
        color: '#DE9535',
        roughness: 0.6,
      });
      const geom = new THREE.CylinderGeometry(1.04, 1.0, 0.4, 36);
      const mesh = new THREE.Mesh(geom, bunMat);
      mesh.castShadow = true;
      group.add(mesh);
      break;
    }

    case 'lettuce-wrap': {
      const leafMat = new THREE.MeshStandardMaterial({
        color: '#4FA622',
        roughness: 0.45,
        side: THREE.DoubleSide,
      });
      for (let i = 0; i < 4; i++) {
        const leafGeom = new THREE.CylinderGeometry(1.05, 0.95, 0.06, 20);
        const leafMesh = new THREE.Mesh(leafGeom, leafMat);
        leafMesh.rotation.y = (i * Math.PI) / 2;
        group.add(leafMesh);
      }
      break;
    }

    case 'smash-beef': {
      // Dark seared caramelized smash beef
      const beefMat = new THREE.MeshStandardMaterial({
        color: '#381608',
        roughness: 0.72,
        metalness: 0.08,
      });
      const beefGeom = createSmashPattyGeometry(1.06, 0.22);
      const mesh = new THREE.Mesh(beefGeom, beefMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      break;
    }

    case 'double-smash-beef': {
      const beefMat = new THREE.MeshStandardMaterial({
        color: '#341407',
        roughness: 0.72,
        metalness: 0.08,
      });
      // Patty 1
      const p1Geom = createSmashPattyGeometry(1.06, 0.18);
      const p1 = new THREE.Mesh(p1Geom, beefMat);
      p1.position.y = -0.1;
      p1.castShadow = true;
      group.add(p1);

      // Melted American cheese in middle
      const midCheeseGeom = createMeltedCheeseGeometry(1.8, 0.035);
      const midCheeseMat = new THREE.MeshStandardMaterial({ color: '#FF9F00', roughness: 0.22 });
      const midCheese = new THREE.Mesh(midCheeseGeom, midCheeseMat);
      midCheese.position.y = 0;
      group.add(midCheese);

      // Patty 2
      const p2Geom = createSmashPattyGeometry(1.05, 0.18);
      const p2 = new THREE.Mesh(p2Geom, beefMat);
      p2.position.y = 0.1;
      p2.rotation.y = Math.PI / 4;
      p2.castShadow = true;
      group.add(p2);
      break;
    }

    case 'crispy-chicken': {
      const chickenMat = new THREE.MeshStandardMaterial({
        color: '#C6711C',
        roughness: 0.85,
      });
      const filletGeom = new THREE.CylinderGeometry(1.02, 1.05, 0.32, 28);
      const pos = filletGeom.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const crunch = (Math.sin(x * 25) + Math.cos(z * 25)) * 0.02;
        pos.setX(i, x + crunch);
        pos.setZ(i, z + crunch);
      }
      filletGeom.computeVertexNormals();
      const mesh = new THREE.Mesh(filletGeom, chickenMat);
      mesh.castShadow = true;
      group.add(mesh);
      break;
    }

    case 'plant-smash': {
      const plantMat = new THREE.MeshStandardMaterial({
        color: '#4C2F1D',
        roughness: 0.8,
      });
      const geom = createSmashPattyGeometry(1.03, 0.22);
      const mesh = new THREE.Mesh(geom, plantMat);
      mesh.castShadow = true;
      group.add(mesh);
      break;
    }

    case 'american-cheese': {
      // Gooey melted cheddar with soft drooping corners
      const cheeseMat = new THREE.MeshStandardMaterial({
        color: '#FF9F00',
        roughness: 0.22,
        metalness: 0.04,
      });
      const cheeseGeom = createMeltedCheeseGeometry(1.95, 0.05);
      const mesh = new THREE.Mesh(cheeseGeom, cheeseMat);
      mesh.castShadow = true;
      group.add(mesh);
      break;
    }

    case 'swiss-cheese': {
      const swissMat = new THREE.MeshStandardMaterial({
        color: '#FFF2B2',
        roughness: 0.28,
      });
      const cheeseGeom = createMeltedCheeseGeometry(1.88, 0.05);
      const mesh = new THREE.Mesh(cheeseGeom, swissMat);
      mesh.castShadow = true;
      group.add(mesh);
      break;
    }

    case 'pepper-jack': {
      const pjMat = new THREE.MeshStandardMaterial({
        color: '#FFE7A3',
        roughness: 0.28,
      });
      const cheeseGeom = createMeltedCheeseGeometry(1.9, 0.05);
      const mesh = new THREE.Mesh(cheeseGeom, pjMat);
      mesh.castShadow = true;
      group.add(mesh);
      break;
    }

    case 'sliced-tomatoes': {
      const tomatoMat = new THREE.MeshStandardMaterial({
        color: '#D92525',
        roughness: 0.16, // juicy glossy tomato
        metalness: 0.04,
      });
      const pulpMat = new THREE.MeshStandardMaterial({ color: '#9E1515', roughness: 0.25 });

      [-0.36, 0.36].forEach((tx, idx) => {
        const sliceGeom = new THREE.CylinderGeometry(0.54, 0.54, 0.1, 28);
        const sliceMesh = new THREE.Mesh(sliceGeom, tomatoMat);
        sliceMesh.position.set(tx, 0, (idx === 0 ? 0.08 : -0.08));
        sliceMesh.rotation.set((Math.random() - 0.5) * 0.08, 0, (Math.random() - 0.5) * 0.08);
        sliceMesh.castShadow = true;
        group.add(sliceMesh);

        const seedRingGeom = new THREE.TorusGeometry(0.24, 0.04, 8, 20);
        const seedRing = new THREE.Mesh(seedRingGeom, pulpMat);
        seedRing.rotation.x = Math.PI / 2;
        seedRing.position.set(tx, 0.051, (idx === 0 ? 0.08 : -0.08));
        group.add(seedRing);
      });
      break;
    }

    case 'dill-pickles': {
      const pickleMat = new THREE.MeshStandardMaterial({
        color: '#346630',
        roughness: 0.4,
      });
      for (let i = 0; i < 3; i++) {
        const angle = (i / 3) * Math.PI * 2;
        const px = Math.cos(angle) * 0.42;
        const pz = Math.sin(angle) * 0.42;

        const pickleGeom = new THREE.CylinderGeometry(0.36, 0.36, 0.065, 20);
        const pickleMesh = new THREE.Mesh(pickleGeom, pickleMat);
        pickleMesh.position.set(px, 0, pz);
        pickleMesh.rotation.set(0.04, Math.random() * Math.PI, 0.04);
        pickleMesh.castShadow = true;
        group.add(pickleMesh);
      }
      break;
    }

    case 'shredded-lettuce': {
      // Natural leafy curved ribbon lettuce
      const leafMat = new THREE.MeshStandardMaterial({
        color: '#5EA01A',
        roughness: 0.45,
        side: THREE.DoubleSide,
      });
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2 + Math.random() * 0.2;
        const r = 0.3 + Math.random() * 0.55;
        const lx = Math.cos(angle) * r;
        const lz = Math.sin(angle) * r;

        // Curved thin strip
        const ribbonGeom = new THREE.PlaneGeometry(0.32, 0.12, 4, 2);
        const pos = ribbonGeom.attributes.position;
        for (let j = 0; j < pos.count; j++) {
          const px = pos.getX(j);
          pos.setZ(j, Math.sin(px * 10) * 0.03);
        }
        ribbonGeom.computeVertexNormals();

        const ribbonMesh = new THREE.Mesh(ribbonGeom, leafMat);
        ribbonMesh.rotation.x = -Math.PI / 2 + (Math.random() - 0.5) * 0.4;
        ribbonMesh.rotation.z = Math.random() * Math.PI;
        ribbonMesh.position.set(lx, (Math.random() - 0.5) * 0.02, lz);
        ribbonMesh.castShadow = true;
        group.add(ribbonMesh);
      }
      break;
    }

    case 'caramelized-onions': {
      const onionMat = new THREE.MeshStandardMaterial({
        color: '#9E623E',
        roughness: 0.28,
      });
      for (let i = 0; i < 12; i++) {
        const strandGeom = new THREE.TorusGeometry(0.28 + Math.random() * 0.2, 0.03, 6, 14, Math.PI * 1.2);
        const strandMesh = new THREE.Mesh(strandGeom, onionMat);
        strandMesh.position.set(
          (Math.random() - 0.5) * 0.6,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.6
        );
        strandMesh.rotation.set(Math.PI / 2, 0, Math.random() * Math.PI * 2);
        group.add(strandMesh);
      }
      break;
    }

    case 'raw-red-onions': {
      const onionMat = new THREE.MeshStandardMaterial({
        color: '#A01A7D',
        roughness: 0.38,
      });
      for (let i = 0; i < 4; i++) {
        const ringGeom = new THREE.TorusGeometry(0.36 + i * 0.12, 0.025, 8, 28);
        const ringMesh = new THREE.Mesh(ringGeom, onionMat);
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.position.set((Math.random() - 0.5) * 0.2, 0, (Math.random() - 0.5) * 0.2);
        group.add(ringMesh);
      }
      break;
    }

    case 'jalapenos': {
      const jalMat = new THREE.MeshStandardMaterial({
        color: '#28684A',
        roughness: 0.32,
      });
      for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2 + 0.3;
        const jx = Math.cos(angle) * 0.45;
        const jz = Math.sin(angle) * 0.45;

        const ringGeom = new THREE.TorusGeometry(0.24, 0.045, 8, 18);
        const ringMesh = new THREE.Mesh(ringGeom, jalMat);
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.position.set(jx, 0, jz);
        ringMesh.castShadow = true;
        group.add(ringMesh);
      }
      break;
    }

    case 'crispy-bacon': {
      const baconMat = new THREE.MeshStandardMaterial({
        color: '#7D1B1B',
        roughness: 0.48,
      });
      [-0.2, 0.2].forEach((offset, idx) => {
        const baconGeom = new THREE.BoxGeometry(1.65, 0.05, 0.32, 14, 1, 1);
        const pos = baconGeom.attributes.position;
        for (let j = 0; j < pos.count; j++) {
          const x = pos.getX(j);
          const wave = Math.sin(x * 6) * 0.04;
          pos.setY(j, pos.getY(j) + wave);
        }
        baconGeom.computeVertexNormals();

        const baconMesh = new THREE.Mesh(baconGeom, baconMat);
        baconMesh.position.set(0, 0, offset);
        baconMesh.rotation.y = (idx === 0 ? 0.3 : -0.3);
        baconMesh.castShadow = true;
        group.add(baconMesh);
      });
      break;
    }

    case 'fried-egg': {
      const whiteMat = new THREE.MeshStandardMaterial({
        color: '#F8F9FA',
        roughness: 0.35,
      });
      const whiteGeom = new THREE.CylinderGeometry(0.9, 0.95, 0.06, 28);
      const whiteMesh = new THREE.Mesh(whiteGeom, whiteMat);
      whiteMesh.castShadow = true;
      group.add(whiteMesh);

      const yolkMat = new THREE.MeshStandardMaterial({
        color: '#F49E42',
        roughness: 0.15,
      });
      const yolkGeom = new THREE.SphereGeometry(0.35, 24, 18, 0, Math.PI * 2, 0, Math.PI / 2);
      yolkGeom.scale(1, 0.55, 1);
      const yolkMesh = new THREE.Mesh(yolkGeom, yolkMat);
      yolkMesh.position.y = 0.03;
      yolkMesh.castShadow = true;
      group.add(yolkMesh);
      break;
    }

    case 'sauteed-mushrooms': {
      const mushMat = new THREE.MeshStandardMaterial({
        color: '#63442E',
        roughness: 0.38,
      });
      for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2;
        const mx = Math.cos(angle) * 0.45;
        const mz = Math.sin(angle) * 0.45;

        const capGeom = new THREE.SphereGeometry(0.26, 18, 14, 0, Math.PI * 2, 0, Math.PI / 2);
        const capMesh = new THREE.Mesh(capGeom, mushMat);
        capMesh.position.set(mx, 0, mz);
        capMesh.rotation.set((Math.random() - 0.5) * 0.3, 0, (Math.random() - 0.5) * 0.3);
        capMesh.castShadow = true;
        group.add(capMesh);
      }
      break;
    }

    default: {
      const defaultMat = new THREE.MeshStandardMaterial({ color: ing.color || '#CCCCCC' });
      const defaultGeom = new THREE.CylinderGeometry(1.0, 1.0, 0.12, 28);
      const defaultMesh = new THREE.Mesh(defaultGeom, defaultMat);
      group.add(defaultMesh);
      break;
    }
  }

  return group;
}
