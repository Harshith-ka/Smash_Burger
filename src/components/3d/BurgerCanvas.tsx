'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useBurgerStore } from '@/store/useBurgerStore';
import { createTakeoutBoxGroup } from './TakeoutBox';
import { createTopRackStand, SqueezeBottleMeshConfig } from './SqueezeBottles3D';
import { createLayerMesh } from './BurgerStack3D';
import { INGREDIENTS } from '@/data/ingredients';
import { Trash2 } from 'lucide-react';
import {
  createCurlyFriesAssembly,
  createWaffleFriesAssembly,
  createOnionRingsAssembly,
  createCraftColaAssembly,
  createVanillaShakeAssembly,
  createRanchTubAssembly,
} from './Sides3D';

export default function BurgerCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragOver, setIsDragOver] = React.useState(false);
  const [hoveredLayer, setHoveredLayer] = React.useState<{
    name: string;
    layerId: string;
    x: number;
    y: number;
  } | null>(null);

  // Zustand Store selectors
  const stack = useBurgerStore(s => s.stack);
  const sides = useBurgerStore(s => s.sides);
  const activeSauceSquirt = useBurgerStore(s => s.activeSauceSquirt);
  const explodeFactor = useBurgerStore(s => s.explodeFactor);
  const turntable = useBurgerStore(s => s.turntable);
  const cameraFocus = useBurgerStore(s => s.cameraFocus);

  // References across render loop
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const mealTrayGroupRef = useRef<THREE.Group | null>(null);
  const burgerGroupRef = useRef<THREE.Group | null>(null);
  const sidesGroupRef = useRef<THREE.Group | null>(null);
  const bottlesRef = useRef<SqueezeBottleMeshConfig[]>([]);
  const sauceStreamMeshRef = useRef<THREE.Mesh | null>(null);

  // Performance tiering reference
  const fpsTracker = useRef({ frames: 0, lastTime: performance.now(), isLowTier: false });

  // Mouse parallax / interaction state
  const mousePos = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    isDragging: false,
    prevX: 0,
    prevY: 0,
    rotY: 0,
    rotX: 0,
  });

  const layerMeshesMap = useRef<
    Map<string, { group: THREE.Group; targetY: number; currentY: number; vy: number }>
  >(new Map());

  // Camera targets with 15% dynamic close-up zoom during sauce squirt
  const getCameraTargets = () => {
    const isSaucing = Boolean(useBurgerStore.getState().activeSauceSquirt);

    if (isSaucing || cameraFocus === 'sauce') {
      const currentBurgerTop = stack.length > 0 ? stack[stack.length - 1].yOffset : 0.8;
      return {
        pos: new THREE.Vector3(-0.85, currentBurgerTop + 1.8, 2.9), // 18% zoomed close-up framing
        lookAt: new THREE.Vector3(-0.85, currentBurgerTop + 0.3, 0),
      };
    }

    switch (cameraFocus) {
      case 'sides':
        return {
          pos: new THREE.Vector3(2.2, 3.5, 4.2),
          lookAt: new THREE.Vector3(1.85, 0.8, 0),
        };
      case 'top':
        return {
          pos: new THREE.Vector3(-0.2, 5.5, 0.5),
          lookAt: new THREE.Vector3(-0.2, 0.5, 0),
        };
      case 'hero':
      default:
        return {
          pos: new THREE.Vector3(4.5, 4.2, 5.2),
          lookAt: new THREE.Vector3(-0.2, 0.8, 0),
        };
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    const initialCam = getCameraTargets();
    camera.position.copy(initialCam.pos);
    camera.lookAt(initialCam.lookAt);
    cameraRef.current = camera;

    // 3. Renderer with antialiasing, transparent alpha, and filmic tone mapping
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: true,
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Chef Studio Warm Omnidirectional Lighting Rig
    const ambientLight = new THREE.AmbientLight('#FFF4E6', 1.15);
    scene.add(ambientLight);

    // Warm copper/brass chef heat lamp keylight from overhead right
    const keyLight = new THREE.DirectionalLight('#FFF3D6', 2.4);
    keyLight.position.set(4.5, 9, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Soft warm secondary culinary fill light from left
    const fillLight = new THREE.DirectionalLight('#FFE8C2', 1.1);
    fillLight.position.set(-5, 6, -3);
    scene.add(fillLight);

    // Warm amber golden rim light catching burger crown and melting cheese
    const rimLight = new THREE.DirectionalLight('#FFB703', 1.8);
    rimLight.position.set(0, 6, -6);
    scene.add(rimLight);

    // Warm counter bounce light so rotating the box to see bottom/back shows warm kraft cardboard
    const underLight = new THREE.DirectionalLight('#E0A96D', 0.85);
    underLight.position.set(0, -6, 2);
    scene.add(underLight);

    // Dedicated interior fill light directly above the meal tray so box cavities never turn dark or black
    const interiorLight = new THREE.PointLight('#FFF6E8', 2.4, 10);
    interiorLight.position.set(0.5, 3.2, 0.5);
    scene.add(interiorLight);

    // Realistic Contact Shadow Catcher on Chef Counter
    // Uses ShadowMaterial so dynamic soft shadows fall directly onto the chef table counter!
    const floorGeom = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.ShadowMaterial({
      opacity: 0.52,
    });
    const floorMesh = new THREE.Mesh(floorGeom, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = 0.22;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // 5. Meal Tray Root Assembly (Elevated at y = 0.25 to prevent clipping)
    const mealTrayGroup = new THREE.Group();
    mealTrayGroup.name = 'meal-tray-root';
    mealTrayGroup.position.set(0, 0.25, 0);
    mealTrayGroupRef.current = mealTrayGroup;
    scene.add(mealTrayGroup);

    const boxGroup = createTakeoutBoxGroup();
    mealTrayGroup.add(boxGroup);

    const burgerGroup = new THREE.Group();
    burgerGroup.name = 'burger-stack';
    burgerGroup.position.set(-0.85, 0.05, 0);
    burgerGroupRef.current = burgerGroup;
    mealTrayGroup.add(burgerGroup);

    const sidesGroup = new THREE.Group();
    sidesGroup.name = 'sides-compartment';
    sidesGroup.position.set(1.85, 0.05, 0);
    sidesGroupRef.current = sidesGroup;
    mealTrayGroup.add(sidesGroup);

    // 6. Top Rack Stand with Squeeze Bottles
    const { group: rackGroup, bottles } = createTopRackStand();
    bottlesRef.current = bottles;
    scene.add(rackGroup);

    const streamGeom = new THREE.CylinderGeometry(0.03, 0.04, 1.2, 12);
    const streamMat = new THREE.MeshStandardMaterial({
      color: '#D62828',
      roughness: 0.2,
    });
    const sauceStreamMesh = new THREE.Mesh(streamGeom, streamMat);
    sauceStreamMesh.visible = false;
    scene.add(sauceStreamMesh);
    sauceStreamMeshRef.current = sauceStreamMesh;

    // 7. Ambient Griddle Steam Particle System
    const steamCount = 18;
    const steamGroup = new THREE.Group();
    steamGroup.position.set(-0.85, 0.5, 0);
    const steamPuffs: { mesh: THREE.Mesh; seed: number; speed: number; mat: THREE.MeshBasicMaterial }[] = [];

    for (let i = 0; i < steamCount; i++) {
      const geom = new THREE.CircleGeometry(0.1 + Math.random() * 0.08, 12);
      const puffMat = new THREE.MeshBasicMaterial({
        color: '#FFFFFF',
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geom, puffMat);
      mesh.rotation.x = -Math.PI / 4;
      steamGroup.add(mesh);
      steamPuffs.push({
        mesh,
        seed: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.25,
        mat: puffMat,
      });
    }
    mealTrayGroup.add(steamGroup);

    // 7. Mouse / Touch Parallax Event Listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      mousePos.current.targetX = normX;
      mousePos.current.targetY = normY;

      if (mousePos.current.isDragging) {
        const dx = e.clientX - mousePos.current.prevX;
        const dy = e.clientY - mousePos.current.prevY;
        mousePos.current.rotY += dx * 0.008;
        mousePos.current.rotX += dy * 0.005;
        mousePos.current.prevX = e.clientX;
        mousePos.current.prevY = e.clientY;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      mousePos.current.isDragging = true;
      mousePos.current.prevX = e.clientX;
      mousePos.current.prevY = e.clientY;
    };

    const handleMouseUp = () => {
      mousePos.current.isDragging = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        mousePos.current.targetX = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
        mousePos.current.targetY = ((touch.clientY - rect.top) / rect.height) * 2 - 1;

        if (mousePos.current.isDragging) {
          const dx = touch.clientX - mousePos.current.prevX;
          const dy = touch.clientY - mousePos.current.prevY;
          mousePos.current.rotY += dx * 0.009;
          mousePos.current.rotX += dy * 0.006;
          mousePos.current.prevX = touch.clientX;
          mousePos.current.prevY = touch.clientY;
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mousePos.current.isDragging = true;
        mousePos.current.prevX = e.touches[0].clientX;
        mousePos.current.prevY = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = () => {
      mousePos.current.isDragging = false;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    const handleResize = () => {
      if (!container || !camera || !renderer) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // 8. Main Render & Physics Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);

      // Performance Tiering Check (adaptive framerate optimization)
      fpsTracker.current.frames++;
      const now = performance.now();
      if (now - fpsTracker.current.lastTime >= 1000) {
        const fps = (fpsTracker.current.frames * 1000) / (now - fpsTracker.current.lastTime);
        if (fps < 45 && !fpsTracker.current.isLowTier && rendererRef.current) {
          rendererRef.current.setPixelRatio(1);
          rendererRef.current.shadowMap.enabled = false;
          fpsTracker.current.isLowTier = true;
        }
        fpsTracker.current.frames = 0;
        fpsTracker.current.lastTime = now;
      }

      // Smooth mouse lerp
      mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.06;
      mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.06;

      if (mealTrayGroupRef.current) {
        if (useBurgerStore.getState().turntable) {
          mealTrayGroupRef.current.rotation.y += 0.5 * delta;
        } else {
          const targetRotY = mousePos.current.rotY + mousePos.current.x * 0.25;
          const targetRotX = THREE.MathUtils.clamp(
            mousePos.current.rotX + mousePos.current.y * 0.15,
            -0.4,
            0.4
          );
          mealTrayGroupRef.current.rotation.y = THREE.MathUtils.lerp(
            mealTrayGroupRef.current.rotation.y,
            targetRotY,
            0.1
          );
          mealTrayGroupRef.current.rotation.x = THREE.MathUtils.lerp(
            mealTrayGroupRef.current.rotation.x,
            targetRotX,
            0.1
          );
        }
      }

      // Smooth Camera Lerp to Focus Targets
      if (cameraRef.current) {
        const currentTargets = getCameraTargets();
        cameraRef.current.position.lerp(currentTargets.pos, 0.06);
        cameraRef.current.lookAt(currentTargets.lookAt);
      }

      // Update Layer Drop Animations & Explode Spacing
      const currentExplodeFactor = useBurgerStore.getState().explodeFactor;
      layerMeshesMap.current.forEach(item => {
        const targetWithExplode = item.targetY * (1 + currentExplodeFactor * 2.8);
        const diff = targetWithExplode - item.currentY;
        const springForce = diff * 18.0;
        item.vy += springForce * delta;
        item.vy *= 0.72;
        item.currentY += item.vy * delta * 14.0;
        item.group.position.y = item.currentY;
      });

      // Animate ambient hot griddle steam puffs
      const elapsed = clock.getElapsedTime();
      steamPuffs.forEach(puff => {
        const t = elapsed * puff.speed + puff.seed;
        const loopT = (t % 2.5) / 2.5;
        puff.mesh.position.y = 0.5 + loopT * 1.5;
        puff.mesh.position.x = Math.sin(t * 1.2) * 0.22;
        puff.mesh.position.z = Math.cos(t * 1.2) * 0.22;
        const scale = 0.8 + loopT * 1.6;
        puff.mesh.scale.set(scale, scale, scale);
        puff.mat.opacity = Math.sin(loopT * Math.PI) * 0.12;
      });

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update Burger Layers whenever `stack` changes
  useEffect(() => {
    const burgerGroup = burgerGroupRef.current;
    if (!burgerGroup) return;

    while (burgerGroup.children.length > 0) {
      burgerGroup.remove(burgerGroup.children[0]);
    }

    const currentMap = new Map<
      string,
      { group: THREE.Group; targetY: number; currentY: number; vy: number }
    >();

    stack.forEach((layer, idx) => {
      const layerGroup = createLayerMesh(layer);
      layerGroup.position.set(layer.jitterX, layer.yOffset, layer.jitterZ);
      layerGroup.rotation.y = layer.rotationY;

      // Crown settling compression squish
      if (layer.settlingCompression && layer.settlingCompression < 1) {
        layerGroup.scale.set(1.03, layer.settlingCompression, 1.03);
      }

      const isNew = Date.now() - layer.createdAt < 800 && idx > 0;
      const initialY = isNew ? layer.yOffset + 2.2 : layer.yOffset;

      layerGroup.position.y = initialY;
      burgerGroup.add(layerGroup);

      currentMap.set(layer.layerId, {
        group: layerGroup,
        targetY: layer.yOffset,
        currentY: initialY,
        vy: isNew ? -3.0 : 0,
      });
    });

    layerMeshesMap.current = currentMap;
  }, [stack]);

  // Update Side Items in the Right Compartment whenever `sides` changes
  useEffect(() => {
    const sidesGroup = sidesGroupRef.current;
    if (!sidesGroup) return;

    while (sidesGroup.children.length > 0) {
      sidesGroup.remove(sidesGroup.children[0]);
    }

    sides.forEach(sideId => {
      let sideMesh: THREE.Group | null = null;
      let targetPos = new THREE.Vector3(0, 0, 0);

      switch (sideId) {
        case 'curly-fries':
          sideMesh = createCurlyFriesAssembly();
          targetPos.set(0, 0, 0.45);
          break;
        case 'waffle-fries':
          sideMesh = createWaffleFriesAssembly();
          targetPos.set(0, 0, 0.45);
          break;
        case 'onion-rings':
          sideMesh = createOnionRingsAssembly();
          targetPos.set(0, 0, 0.45);
          break;
        case 'craft-cola':
          sideMesh = createCraftColaAssembly();
          targetPos.set(0, 0, -0.65);
          break;
        case 'vanilla-shake':
          sideMesh = createVanillaShakeAssembly();
          targetPos.set(0, 0, -0.65);
          break;
        case 'house-ranch':
          sideMesh = createRanchTubAssembly();
          targetPos.set(0.45, 0, 0);
          break;
      }

      if (sideMesh) {
        sideMesh.position.copy(targetPos);
        sideMesh.position.y += 1.8;
        sidesGroup.add(sideMesh);

        let elapsed = 0;
        const dropDuration = 0.45;
        const initialY = sideMesh.position.y;

        const dropInterval = setInterval(() => {
          elapsed += 0.03;
          const t = Math.min(elapsed / dropDuration, 1);
          const bounce = 1 - Math.pow(1 - t, 2) * Math.cos(t * Math.PI * 2.5);
          if (sideMesh) {
            sideMesh.position.y = THREE.MathUtils.lerp(initialY, targetPos.y, bounce);
          }
          if (t >= 1) {
            clearInterval(dropInterval);
            if (sideMesh) sideMesh.position.y = targetPos.y;
          }
        }, 30);
      }
    });
  }, [sides]);

  // Handle Squeeze Bottle Inverse Kinematics & Squirt Animation
  useEffect(() => {
    if (!activeSauceSquirt) {
      bottlesRef.current.forEach(b => {
        b.group.position.copy(b.initialPos);
        b.group.rotation.copy(b.initialRot);
        b.bodyMesh.scale.set(1, 1, 1);
      });
      if (sauceStreamMeshRef.current) {
        sauceStreamMeshRef.current.visible = false;
      }
      return;
    }

    const { condimentId, progress } = activeSauceSquirt;
    const targetBottle = bottlesRef.current.find(b => b.id === condimentId);
    if (!targetBottle) return;

    const currentBurgerTop = stack.length > 0 ? stack[stack.length - 1].yOffset + 0.35 : 0.8;
    const burgerTopWorld = new THREE.Vector3(-0.85, currentBurgerTop + 1.1, 0);

    if (progress < 0.3) {
      const p = progress / 0.3;
      targetBottle.group.position.lerpVectors(targetBottle.initialPos, burgerTopWorld, p);
      targetBottle.group.rotation.set(0, 0, 0);
    } else if (progress < 0.4) {
      const p = (progress - 0.3) / 0.1;
      targetBottle.group.position.copy(burgerTopWorld);
      targetBottle.group.rotation.x = THREE.MathUtils.lerp(0, -Math.PI / 2.8, p);
    } else if (progress < 0.75) {
      targetBottle.group.position.copy(burgerTopWorld);
      targetBottle.group.rotation.x = -Math.PI / 2.8;

      const squeezeT = ((progress - 0.4) / 0.35) * Math.PI * 3;
      const squash = 1 - Math.sin(squeezeT) * 0.18;
      targetBottle.bodyMesh.scale.set(squash, 1 + (1 - squash) * 0.5, squash);

      if (sauceStreamMeshRef.current) {
        sauceStreamMeshRef.current.visible = true;
        sauceStreamMeshRef.current.position.set(-0.85, currentBurgerTop + 0.5, 0.1);
        sauceStreamMeshRef.current.rotation.x = -0.2;
        sauceStreamMeshRef.current.scale.set(1, 0.8 + Math.sin(squeezeT) * 0.3, 1);
      }
    } else {
      const p = (progress - 0.75) / 0.25;
      targetBottle.bodyMesh.scale.set(1, 1, 1);
      targetBottle.group.rotation.x = THREE.MathUtils.lerp(-Math.PI / 2.8, 0, p);
      targetBottle.group.position.lerpVectors(burgerTopWorld, targetBottle.initialPos, p);

      if (sauceStreamMeshRef.current) {
        sauceStreamMeshRef.current.visible = false;
      }
    }
  }, [activeSauceSquirt, stack]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    try {
      const raw = e.dataTransfer.getData('application/json');
      if (raw) {
        const payload = JSON.parse(raw);
        if (payload.type === 'ingredient' && payload.id) {
          const ing = INGREDIENTS[payload.id];
          if (ing) {
            useBurgerStore.getState().addIngredient(ing);
          }
        } else if (payload.type === 'side' && payload.id) {
          useBurgerStore.getState().addSide(payload.id);
        }
      }
    } catch (err) {
      console.error('Failed to parse dropped item', err);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative w-full h-full select-none overflow-hidden cursor-grab active:cursor-grabbing bg-cover bg-center bg-no-repeat transition-colors duration-200 ${
        isDragOver ? 'ring-4 ring-brand-gold/60 ring-inset bg-brand-gold/5' : ''
      }`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(18, 14, 12, 0.2) 0%, rgba(8, 7, 8, 0.75) 100%), url('/images/chef-kitchen-bg.svg')`,
        backgroundColor: '#0F0D0E',
      }}
    >
      <div ref={containerRef} className="w-full h-full" />

      {/* Holographic Drag-and-Drop Target Overlay */}
      {isDragOver && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-40 bg-black/40 backdrop-blur-xs animate-fade-in">
          <div className="flex flex-col items-center gap-2 p-6 rounded-3xl bg-brand-card/90 border-2 border-dashed border-brand-gold shadow-2xl shadow-brand-gold/20 animate-bounceSubtle text-center">
            <div className="text-4xl animate-bounce">🍔</div>
            <div className="text-base font-black uppercase tracking-wider text-brand-gold font-display">
              Release to Drop & Stack into 3D Box!
            </div>
            <div className="text-xs text-white/70">
              Spring physics damping will settle item instantly
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
