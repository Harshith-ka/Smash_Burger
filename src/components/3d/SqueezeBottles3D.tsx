import * as THREE from 'three';
import { CONDIMENT_LIST } from '@/data/condiments';

export interface SqueezeBottleMeshConfig {
  id: string;
  group: THREE.Group;
  initialPos: THREE.Vector3;
  initialRot: THREE.Euler;
  bodyMesh: THREE.Mesh;
}

// Procedurally generate branded label texture for squeeze bottle
function createBottleLabelTexture(label: string, mainColor: string): THREE.CanvasTexture {
  if (typeof document === 'undefined') {
    return new THREE.CanvasTexture(new Image() as unknown as HTMLCanvasElement);
  }
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Label paper background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 256, 128);

    // Color bands top & bottom
    ctx.fillStyle = mainColor;
    ctx.fillRect(0, 0, 256, 14);
    ctx.fillRect(0, 114, 256, 14);

    // Text
    ctx.fillStyle = '#1A1A1A';
    ctx.font = '900 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DOUBLE GOOD', 128, 42);

    ctx.fillStyle = mainColor;
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(label, 128, 72);

    ctx.fillStyle = '#555555';
    ctx.font = '10px sans-serif';
    ctx.fillText('100% ARTISANAL', 128, 96);
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Builds a single squeeze bottle
export function createSqueezeBottle(
  id: string,
  color: string,
  capColor: string,
  label: string
): { group: THREE.Group; bodyMesh: THREE.Mesh } {
  const bottleGroup = new THREE.Group();
  bottleGroup.name = `bottle-${id}`;

  // Bottle Body Material (tactile semi-gloss plastic)
  const plasticMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.35,
    metalness: 0.05,
  });

  // Screw Cap Material
  const capMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(capColor),
    roughness: 0.4,
    metalness: 0.1,
  });

  // Main Cylindrical Body
  const bodyRadius = 0.22;
  const bodyHeight = 0.75;
  const bodyGeom = new THREE.CylinderGeometry(bodyRadius * 0.92, bodyRadius, bodyHeight, 24);
  const bodyMesh = new THREE.Mesh(bodyGeom, plasticMat);
  bodyMesh.position.y = bodyHeight / 2;
  bodyMesh.castShadow = true;
  bottleGroup.add(bodyMesh);

  // Label Ring
  const labelTexture = createBottleLabelTexture(label, color);
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTexture,
    roughness: 0.5,
  });
  const labelGeom = new THREE.CylinderGeometry(bodyRadius * 0.94, bodyRadius * 0.98, 0.36, 24, 1, true);
  const labelMesh = new THREE.Mesh(labelGeom, labelMat);
  labelMesh.position.y = bodyHeight * 0.5;
  bottleGroup.add(labelMesh);

  // Ribbed Grip Rings
  const ringGeom = new THREE.TorusGeometry(bodyRadius * 0.95, 0.015, 8, 24);
  const ringMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(color).multiplyScalar(0.85),
    roughness: 0.3,
  });
  const ring1 = new THREE.Mesh(ringGeom, ringMat);
  ring1.rotation.x = Math.PI / 2;
  ring1.position.y = bodyHeight * 0.8;
  bottleGroup.add(ring1);

  const ring2 = new THREE.Mesh(ringGeom, ringMat);
  ring2.rotation.x = Math.PI / 2;
  ring2.position.y = bodyHeight * 0.86;
  bottleGroup.add(ring2);

  // Tapered Neck
  const neckGeom = new THREE.ConeGeometry(bodyRadius * 0.92, 0.24, 24);
  const neckMesh = new THREE.Mesh(neckGeom, plasticMat);
  neckMesh.position.y = bodyHeight + 0.12;
  bottleGroup.add(neckMesh);

  // Dispensing Cone Nozzle Tip (Pointy tip where sauce comes out)
  const nozzleGeom = new THREE.CylinderGeometry(0.025, 0.07, 0.16, 16);
  const nozzleMesh = new THREE.Mesh(nozzleGeom, capMat);
  nozzleMesh.position.y = bodyHeight + 0.24 + 0.08;
  bottleGroup.add(nozzleMesh);

  // Screw Cap base
  const capRingGeom = new THREE.CylinderGeometry(0.09, 0.09, 0.05, 16);
  const capRingMesh = new THREE.Mesh(capRingGeom, capMat);
  capRingMesh.position.y = bodyHeight + 0.24;
  bottleGroup.add(capRingMesh);

  return { group: bottleGroup, bodyMesh };
}

// Builds the entire Top Rack Condiment Stand holding all 5 squeeze bottles
export function createTopRackStand(): {
  group: THREE.Group;
  bottles: SqueezeBottleMeshConfig[];
} {
  const rackGroup = new THREE.Group();
  rackGroup.name = 'top-rack';

  // Metal rack shelf at the back of the scene
  const rackWidth = 4.8;
  const rackDepth = 0.8;
  const rackY = 2.4;
  const rackZ = -2.2;

  // Chrome / Brushed steel shelf
  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#D8D8DC',
    metalness: 0.85,
    roughness: 0.2,
  });

  const shelfGeom = new THREE.BoxGeometry(rackWidth, 0.08, rackDepth);
  const shelfMesh = new THREE.Mesh(shelfGeom, chromeMat);
  shelfMesh.position.set(0, rackY, rackZ);
  shelfMesh.castShadow = true;
  shelfMesh.receiveShadow = true;
  rackGroup.add(shelfMesh);

  // Wire guardrail in front of bottles
  const railGeom = new THREE.CylinderGeometry(0.02, 0.02, rackWidth, 12);
  const railMesh = new THREE.Mesh(railGeom, chromeMat);
  railMesh.rotation.z = Math.PI / 2;
  railMesh.position.set(0, rackY + 0.35, rackZ + rackDepth / 2 - 0.05);
  rackGroup.add(railMesh);

  // Vertical support legs
  [-rackWidth / 2 + 0.1, rackWidth / 2 - 0.1].forEach(lx => {
    const legGeom = new THREE.CylinderGeometry(0.035, 0.035, rackY, 12);
    const legMesh = new THREE.Mesh(legGeom, chromeMat);
    legMesh.position.set(lx, rackY / 2, rackZ);
    rackGroup.add(legMesh);
  });

  // Spawn bottles lined up on the rack shelf
  const bottles: SqueezeBottleMeshConfig[] = [];
  const bottleCount = CONDIMENT_LIST.length;
  const spacing = rackWidth / (bottleCount + 1);

  CONDIMENT_LIST.forEach((condiment, index) => {
    const { group: bottleGroup, bodyMesh } = createSqueezeBottle(
      condiment.id,
      condiment.color,
      condiment.capColor,
      condiment.label
    );

    const xPos = -rackWidth / 2 + (index + 1) * spacing;
    const initialPos = new THREE.Vector3(xPos, rackY + 0.04, rackZ);
    const initialRot = new THREE.Euler(0, 0, 0);

    bottleGroup.position.copy(initialPos);
    bottleGroup.rotation.copy(initialRot);

    rackGroup.add(bottleGroup);

    bottles.push({
      id: condiment.id,
      group: bottleGroup,
      initialPos,
      initialRot,
      bodyMesh,
    });
  });

  return { group: rackGroup, bottles };
}
