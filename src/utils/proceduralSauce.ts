import * as THREE from 'three';

/**
 * Generates an organic zigzag/spiral sauce squirt path centered at (0,0)
 * conformed to the current top layer height.
 */
export function generateSauceSplinePoints(
  pattern: 'zigzag' | 'spiral' | 'splat' = 'zigzag',
  radius: number = 0.9,
  pointCount: number = 28
): [number, number, number][] {
  const points: [number, number, number][] = [];

  if (pattern === 'zigzag') {
    // Elegant chef zigzag pattern across burger surface
    const loops = 4;
    for (let i = 0; i <= pointCount; i++) {
      const t = i / pointCount; // 0 to 1
      const x = (t * 2 - 1) * radius * 0.95;
      const z = Math.sin(t * Math.PI * loops) * (radius * 0.75 * Math.sin(t * Math.PI));
      // Subtle organic height modulation
      const y = Math.sin(t * Math.PI * loops * 2) * 0.015;
      // Slight random wobble
      const wobbleX = (Math.random() - 0.5) * 0.03;
      const wobbleZ = (Math.random() - 0.5) * 0.03;
      points.push([x + wobbleX, y, z + wobbleZ]);
    }
  } else if (pattern === 'spiral') {
    // Squeeze bottle circular spiral
    for (let i = 0; i <= pointCount; i++) {
      const t = i / pointCount;
      const r = t * radius * 0.85;
      const angle = t * Math.PI * 5;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y = Math.sin(angle * 2) * 0.012;
      points.push([x, y, z]);
    }
  } else {
    // Circular starburst dollop
    for (let i = 0; i <= pointCount; i++) {
      const angle = (i / pointCount) * Math.PI * 2;
      const r = radius * 0.5 + Math.sin(angle * 6) * 0.15;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      points.push([x, 0, z]);
    }
  }

  return points;
}

/**
 * Creates a Three.js TubeGeometry from array of 3D points
 */
export function createSauceGeometry(
  points: [number, number, number][],
  tubularSegments: number = 48,
  radius: number = 0.045,
  radialSegments: number = 8
): THREE.TubeGeometry {
  const vectorPoints = points.map(p => new THREE.Vector3(p[0], p[1], p[2]));
  const curve = new THREE.CatmullRomCurve3(vectorPoints);
  return new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
}
