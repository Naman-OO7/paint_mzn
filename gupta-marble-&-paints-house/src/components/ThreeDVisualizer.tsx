import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PaintShade } from '../types';
import { POPULAR_SHADES } from '../data/mockData';
import { RotateCw, Sun, Moon, Sparkles, Layers, RefreshCw, ZoomIn, ZoomOut, Check } from 'lucide-react';

interface ThreeDVisualizerProps {
  onClose?: () => void;
  initialShade?: PaintShade;
}

const ROYAL_EMERALD: PaintShade = {
  id: 'ap-emerald',
  code: '9482',
  name: 'Royal Emerald',
  hex: '#0f382c',
  category: 'Vibrant',
  family: 'Greens',
  brand: 'Asian Paints Royale'
};

export const ThreeDVisualizer: React.FC<ThreeDVisualizerProps> = ({ onClose, initialShade }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedShade, setSelectedShade] = useState<PaintShade>(initialShade || ROYAL_EMERALD);
  const [accentShade, setAccentShade] = useState<PaintShade>(POPULAR_SHADES[0]); // Day Break
  const [activeTarget, setActiveTarget] = useState<'main' | 'accent'>('main');
  const [sheen, setSheen] = useState<'matte' | 'satin' | 'highGloss'>('highGloss');
  const [isEvening, setIsEvening] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  // References to dynamic 3D materials and lights
  const mainWallMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const accentWallMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const spotLightRef = useRef<THREE.SpotLight | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isEvening ? 0x0f172a : 0xf8fafc);
    scene.fog = new THREE.FogExp2(isEvening ? 0x0f172a : 0xf8fafc, 0.035);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 6.2);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Studio Environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Procedural Floor Canvas Texture (Polished Marble with subtle gold veins)
    const floorCanvas = document.createElement('canvas');
    floorCanvas.width = 512;
    floorCanvas.height = 512;
    const ctx = floorCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#f3f4f6';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      // Grid lines
      for (let i = 0; i <= 512; i += 128) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 512);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(512, i);
        ctx.stroke();
      }
      // Delicate marble veins
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.12)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(40, 0);
      ctx.bezierCurveTo(120, 150, 180, 220, 260, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(300, 0);
      ctx.bezierCurveTo(340, 200, 420, 360, 480, 512);
      ctx.stroke();
    }
    const floorTexture = new THREE.CanvasTexture(floorCanvas);
    floorTexture.wrapS = THREE.RepeatWrapping;
    floorTexture.wrapT = THREE.RepeatWrapping;
    floorTexture.repeat.set(4, 4);
    floorTexture.colorSpace = THREE.SRGBColorSpace;

    // Floor Mesh
    const floorGeo = new THREE.PlaneGeometry(14, 14);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTexture,
      roughness: 0.18,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Main Back Wall (Interactive target)
    const backWallGeo = new THREE.PlaneGeometry(10, 4.5);
    const mainWallMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(selectedShade.hex),
      roughness: sheen === 'highGloss' ? 0.2 : sheen === 'satin' ? 0.5 : 0.85,
      metalness: sheen === 'highGloss' ? 0.08 : 0.01,
    });
    mainWallMatRef.current = mainWallMat;
    const backWall = new THREE.Mesh(backWallGeo, mainWallMat);
    backWall.position.set(0, 2.25, -3.5);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Left Accent Wall (Interactive target)
    const accentWallGeo = new THREE.PlaneGeometry(7, 4.5);
    const accentWallMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentShade.hex),
      roughness: 0.55,
      metalness: 0.02,
    });
    accentWallMatRef.current = accentWallMat;
    const leftWall = new THREE.Mesh(accentWallGeo, accentWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-5, 2.25, 0);
    leftWall.receiveShadow = true;
    scene.add(leftWall);

    // Ceiling
    const ceilingGeo = new THREE.PlaneGeometry(10, 7);
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
    });
    const ceiling = new THREE.Mesh(ceilingGeo, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 4.5, 0);
    scene.add(ceiling);

    // Skirting / Baseboards
    const skirtingMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 });
    const backSkirting = new THREE.Mesh(new THREE.BoxGeometry(10, 0.15, 0.05), skirtingMat);
    backSkirting.position.set(0, 0.075, -3.47);
    scene.add(backSkirting);

    const leftSkirting = new THREE.Mesh(new THREE.BoxGeometry(7, 0.15, 0.05), skirtingMat);
    leftSkirting.rotation.y = Math.PI / 2;
    leftSkirting.position.set(-4.97, 0.075, 0);
    scene.add(leftSkirting);

    // Architectural Furniture Group: Procedural Luxury Sofa (3-12 parts)
    const furnitureGroup = new THREE.Group();

    // 1. Sofa Base Frame
    const sofaBaseMat = new THREE.MeshStandardMaterial({ color: 0x2b2d42, roughness: 0.6 });
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.35, 1.2), sofaBaseMat);
    sofaBase.position.set(0, 0.35, -1.2);
    sofaBase.castShadow = true;
    sofaBase.receiveShadow = true;
    furnitureGroup.add(sofaBase);

    // 2. Sofa Seat Cushions
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.75 });
    const cushion1 = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.28, 1.1), cushionMat);
    cushion1.position.set(-0.75, 0.62, -1.2);
    cushion1.castShadow = true;
    furnitureGroup.add(cushion1);

    const cushion2 = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.28, 1.1), cushionMat);
    cushion2.position.set(0.75, 0.62, -1.2);
    cushion2.castShadow = true;
    furnitureGroup.add(cushion2);

    // 3. Sofa Backrest
    const backrest = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 0.35), sofaBaseMat);
    backrest.position.set(0, 0.95, -1.65);
    backrest.castShadow = true;
    furnitureGroup.add(backrest);

    // 4. Sofa Armrests
    const armMat = sofaBaseMat;
    const armLeft = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 1.25), armMat);
    armLeft.position.set(-1.6, 0.65, -1.2);
    armLeft.castShadow = true;
    furnitureGroup.add(armLeft);

    const armRight = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 1.25), armMat);
    armRight.position.set(1.6, 0.65, -1.2);
    armRight.castShadow = true;
    furnitureGroup.add(armRight);

    // 5. Tapered Wooden Legs
    const legGeo = new THREE.CylinderGeometry(0.04, 0.02, 0.2, 16);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.3, metalness: 0.1 });
    const legPositions = [
      [-1.5, 0.1, -0.65],
      [1.5, 0.1, -0.65],
      [-1.5, 0.1, -1.75],
      [1.5, 0.1, -1.75],
    ];
    legPositions.forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(x, y, z);
      leg.castShadow = true;
      furnitureGroup.add(leg);
    });

    // 6. Accent Throw Pillows
    const pillowGeo = new THREE.BoxGeometry(0.45, 0.45, 0.18);
    const pillowMat1 = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.6 }); // Gold accent
    const pillowMat2 = new THREE.MeshStandardMaterial({ color: 0x3d51b3, roughness: 0.6 }); // Brand Blue accent

    const pillow1 = new THREE.Mesh(pillowGeo, pillowMat1);
    pillow1.position.set(-1.2, 0.85, -1.4);
    pillow1.rotation.set(0.1, 0.3, 0.1);
    pillow1.castShadow = true;
    furnitureGroup.add(pillow1);

    const pillow2 = new THREE.Mesh(pillowGeo, pillowMat2);
    pillow2.position.set(1.2, 0.85, -1.4);
    pillow2.rotation.set(0.1, -0.3, -0.1);
    pillow2.castShadow = true;
    furnitureGroup.add(pillow2);

    // 7. Coffee Table (Round Marble + Brass Rim)
    const tableTopGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.06, 32);
    const tableTopMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.05 });
    const tableTop = new THREE.Mesh(tableTopGeo, tableTopMat);
    tableTop.position.set(0, 0.45, 0.3);
    tableTop.castShadow = true;
    furnitureGroup.add(tableTop);

    const tableBaseGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.42, 24);
    const tableBaseMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.85 }); // Brass
    const tableBase = new THREE.Mesh(tableBaseGeo, tableBaseMat);
    tableBase.position.set(0, 0.21, 0.3);
    tableBase.castShadow = true;
    furnitureGroup.add(tableBase);

    // 8. Ceramic Vase on Table
    const vaseGeo = new THREE.CylinderGeometry(0.08, 0.14, 0.3, 16);
    const vaseMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.2, metalness: 0.1 });
    const vase = new THREE.Mesh(vaseGeo, vaseMat);
    vase.position.set(0.1, 0.62, 0.3);
    vase.castShadow = true;
    furnitureGroup.add(vase);

    // 9. Modern Minimalist Floor Lamp (Curved arch)
    const lampGroup = new THREE.Group();
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.05, 24), tableBaseMat);
    lampBase.position.set(-2.8, 0.025, -1.2);
    lampGroup.add(lampBase);

    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.8, 16), tableBaseMat);
    lampPole.position.set(-2.8, 1.4, -1.2);
    lampPole.castShadow = true;
    lampGroup.add(lampPole);

    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.4, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xff4d4f, roughness: 0.3 }));
    lampShade.position.set(-2.3, 2.5, -1.2);
    lampShade.rotation.z = -0.4;
    lampGroup.add(lampShade);

    furnitureGroup.add(lampGroup);

    // 10. Wall Art Canvas on Back Wall
    const artFrame = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 0.06), new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3 }));
    artFrame.position.set(0, 2.7, -3.46);
    artFrame.castShadow = true;

    // Canvas inside art frame
    const artCanvas = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 1.35), new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      roughness: 0.8,
    }));
    artCanvas.position.set(0, 2.7, -3.42);
    furnitureGroup.add(artFrame);
    furnitureGroup.add(artCanvas);

    // Contact Shadows below Sofa and Table
    const shadowGeo = new THREE.PlaneGeometry(3.6, 1.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.32,
    });
    const sofaShadow = new THREE.Mesh(shadowGeo, shadowMat);
    sofaShadow.rotation.x = -Math.PI / 2;
    sofaShadow.position.set(0, 0.01, -1.2);
    scene.add(sofaShadow);

    scene.add(furnitureGroup);

    // Lights
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.85);
    hemiLight.position.set(0, 10, 0);
    scene.add(hemiLight);
    hemiLightRef.current = hemiLight;

    const keyLight = new THREE.DirectionalLight(0xfff5eb, 1.4);
    keyLight.position.set(4, 5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 15;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    scene.add(keyLight);
    keyLightRef.current = keyLight;

    // Spot Light for evening glow
    const spotLight = new THREE.SpotLight(0xffa94d, 0.8, 10, Math.PI / 4, 0.4, 1);
    spotLight.position.set(-2.3, 2.4, -1.2);
    spotLight.target.position.set(-1.8, 0.8, -1.2);
    scene.add(spotLight);
    scene.add(spotLight.target);
    spotLightRef.current = spotLight;

    // Animation & Smooth Orbit Handling
    let animationId: number;
    let angle = 0;
    let isDragging = false;
    let prevMouseX = 0;
    let manualAngle = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const delta = (e.clientX - prevMouseX) * 0.005;
      manualAngle += delta;
      prevMouseX = e.clientX;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const canvasEl = renderer.domElement;
    canvasEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Touch events for mobile
    let prevTouchX = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        isDragging = true;
        prevTouchX = e.touches[0].clientX;
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length === 0) return;
      const delta = (e.touches[0].clientX - prevTouchX) * 0.006;
      manualAngle += delta;
      prevTouchX = e.touches[0].clientX;
    };
    const onTouchEnd = () => {
      isDragging = false;
    };
    canvasEl.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (autoRotate && !isDragging) {
        angle += delta * 0.22;
      }

      // Smooth camera position
      const totalAngle = angle + manualAngle;
      const targetX = Math.sin(totalAngle * 0.5) * 1.6;
      const targetZ = 6.2 + Math.cos(totalAngle * 0.5) * 0.4;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.5, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.5, delta);
      camera.lookAt(0, 1.7, -1.0);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      canvasEl.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      canvasEl.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Sync Wall Color Changes
  useEffect(() => {
    if (mainWallMatRef.current) {
      mainWallMatRef.current.color.set(selectedShade.hex);
    }
  }, [selectedShade]);

  useEffect(() => {
    if (accentWallMatRef.current) {
      accentWallMatRef.current.color.set(accentShade.hex);
    }
  }, [accentShade]);

  // Sync Sheen
  useEffect(() => {
    if (mainWallMatRef.current) {
      if (sheen === 'highGloss') {
        mainWallMatRef.current.roughness = 0.18;
        mainWallMatRef.current.metalness = 0.08;
      } else if (sheen === 'satin') {
        mainWallMatRef.current.roughness = 0.48;
        mainWallMatRef.current.metalness = 0.02;
      } else {
        mainWallMatRef.current.roughness = 0.88;
        mainWallMatRef.current.metalness = 0.0;
      }
      mainWallMatRef.current.needsUpdate = true;
    }
  }, [sheen]);

  // Sync Lighting (Day vs Evening)
  useEffect(() => {
    if (keyLightRef.current && hemiLightRef.current && spotLightRef.current) {
      if (isEvening) {
        keyLightRef.current.intensity = 0.45;
        keyLightRef.current.color.set(0xff9955);
        hemiLightRef.current.intensity = 0.35;
        hemiLightRef.current.color.set(0x3b82f6);
        spotLightRef.current.intensity = 2.4;
      } else {
        keyLightRef.current.intensity = 1.4;
        keyLightRef.current.color.set(0xfff5eb);
        hemiLightRef.current.intensity = 0.85;
        hemiLightRef.current.color.set(0xffffff);
        spotLightRef.current.intensity = 0.6;
      }
    }
  }, [isEvening]);

  const handleSelectShade = (shade: PaintShade) => {
    if (activeTarget === 'main') {
      setSelectedShade(shade);
    } else {
      setAccentShade(shade);
    }
  };

  return (
    <div className="relative w-full h-[540px] md:h-[600px] bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/60 select-none">
      {/* 3D Canvas Mount Point */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Header Badge */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div className="bg-slate-900/85 backdrop-blur-md border border-slate-700 px-4 py-2 rounded-xl text-white shadow-lg pointer-events-auto flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-400" />
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">3D Room Studio Visualizer</div>
            <div className="text-sm font-bold flex items-center gap-2">
              <span>{activeTarget === 'main' ? selectedShade.name : accentShade.name}</span>
              <span className="text-xs text-slate-400 font-mono">({activeTarget === 'main' ? selectedShade.code : accentShade.code})</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Day / Night toggle */}
          <button
            onClick={() => setIsEvening(!isEvening)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border shadow-lg ${
              isEvening
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-900/80 text-slate-200 border-slate-700 hover:bg-slate-800'
            }`}
            title="Toggle Day/Evening Lighting"
          >
            {isEvening ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            <span>{isEvening ? 'Warm Evening' : 'Daylight'}</span>
          </button>

          {/* Auto rotate toggle */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`p-2 rounded-xl transition-all border shadow-lg ${
              autoRotate
                ? 'bg-[#0f382c] text-[#d4af37] border-[#c5a059]'
                : 'bg-slate-900/80 text-slate-400 border-slate-700 hover:bg-slate-800'
            }`}
            title={autoRotate ? 'Pause 3D rotation' : 'Start 3D auto rotation'}
          >
            <RotateCw className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }} />
          </button>
        </div>
      </div>

      {/* Floating Bottom Control Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[95%] max-w-3xl bg-[#071e16]/95 backdrop-blur-xl border border-[#c5a059]/40 rounded-2xl p-3 shadow-2xl text-white">
        {/* Row 1: Target wall & Sheen picker */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#c5a059]/20">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#c5a059] font-medium">Apply Color To:</span>
            <div className="inline-flex rounded-lg bg-[#0b2e23] p-0.5 border border-[#c5a059]/30">
              <button
                onClick={() => setActiveTarget('main')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                  activeTarget === 'main' ? 'bg-[#0f382c] text-[#f3e5ab] border border-[#c5a059] shadow-sm' : 'text-[#f3e5ab]/70 hover:text-white'
                }`}
              >
                Main Back Wall
              </button>
              <button
                onClick={() => setActiveTarget('accent')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                  activeTarget === 'accent' ? 'bg-[#0f382c] text-[#f3e5ab] border border-[#c5a059] shadow-sm' : 'text-[#f3e5ab]/70 hover:text-white'
                }`}
              >
                Side Accent Wall
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#c5a059] font-medium">Sheen Finish:</span>
            <div className="inline-flex rounded-lg bg-[#0b2e23] p-0.5 border border-[#c5a059]/30 text-xs">
              <button
                onClick={() => setSheen('matte')}
                className={`px-2.5 py-1 rounded-md font-medium transition-all cursor-pointer ${
                  sheen === 'matte' ? 'bg-[#0f382c] text-[#f3e5ab] border border-[#c5a059]' : 'text-[#f3e5ab]/70 hover:text-white'
                }`}
              >
                Velvet Matte
              </button>
              <button
                onClick={() => setSheen('satin')}
                className={`px-2.5 py-1 rounded-md font-medium transition-all cursor-pointer ${
                  sheen === 'satin' ? 'bg-[#0f382c] text-[#f3e5ab] border border-[#c5a059]' : 'text-[#f3e5ab]/70 hover:text-white'
                }`}
              >
                Soft Luster
              </button>
              <button
                onClick={() => setSheen('highGloss')}
                className={`px-2.5 py-1 rounded-md font-medium transition-all cursor-pointer ${
                  sheen === 'highGloss' ? 'bg-[#0f382c] text-[#f3e5ab] border border-[#c5a059]' : 'text-[#f3e5ab]/70 hover:text-white'
                }`}
              >
                Royale Glitz (Gloss)
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Color Shade Swatches Carousel */}
        <div className="pt-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-[#c5a059] font-medium">
              Popular Asian Paints &amp; Berger Palette:
            </span>
            <span className="text-[11px] text-[#d4af37] font-mono">
              Drag 3D scene to rotate camera 360°
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 no-scrollbar">
            {POPULAR_SHADES.map((shade) => {
              const isCurrent = (activeTarget === 'main' ? selectedShade.id : accentShade.id) === shade.id;
              return (
                <button
                  key={shade.id}
                  onClick={() => handleSelectShade(shade)}
                  className={`group relative flex-shrink-0 flex items-center gap-2 px-2.5 py-1.5 rounded-xl border transition-all cursor-pointer ${
                    isCurrent
                      ? 'border-[#c5a059] bg-[#0f382c] ring-2 ring-[#c5a059] shadow-md'
                      : 'border-[#c5a059]/30 bg-[#0b2e23] hover:border-[#c5a059] hover:bg-[#0f382c]'
                  }`}
                  title={`${shade.name} (${shade.brand})`}
                >
                  <span
                    className="w-5 h-5 rounded-full shadow-inner border border-white/20 flex-shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: shade.hex }}
                  >
                    {isCurrent && <Check className="w-3 h-3 text-white drop-shadow-md stroke-[3]" />}
                  </span>
                  <div className="text-left">
                    <div className="text-xs font-semibold leading-tight text-white whitespace-nowrap">{shade.name}</div>
                    <div className="text-[10px] text-slate-400 leading-none">{shade.code}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
