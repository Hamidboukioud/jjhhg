import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCw } from 'lucide-react';
import type { FinishOption, JewelryModelKind } from '../../types/jewelry';

interface Product360ViewerProps {
  modelKind: JewelryModelKind;
  finishId: FinishOption['id'];
}

const FINISH_COLORS: Record<FinishOption['id'], string> = {
  'yellow-gold': '#D4AF70',
  'rose-gold': '#D7A48C',
  platinum: '#E3E6EE',
};

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const probeGl =
      probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!probeGl) return true;
    const debugInfo = probeGl.getExtension('WEBGL_debug_renderer_info');
    const renderer = debugInfo
      ? String(probeGl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
      : '';
    const lose = probeGl.getExtension('WEBGL_lose_context');
    lose?.loseContext();
    return /swiftshader|llvmpipe|softpipe|software/i.test(renderer);
  } catch {
    return true;
  }
}

export const Product360Viewer: React.FC<Product360ViewerProps> = ({
  modelKind,
  finishId,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const metalMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const autoSpinRef = useRef(true);
  const [autoSpin, setAutoSpin] = useState(true);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    if (metalMatRef.current) {
      metalMatRef.current.color.set(FINISH_COLORS[finishId]);
    }
  }, [finishId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSoftwareGl ? 1 : 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.className = 'w-full h-full block cursor-grab active:cursor-grabbing';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 40);
    camera.position.set(0, 0.9, 4.4);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 6.5;

    const hemi = new THREE.HemisphereLight('#FFF6E3', '#12100E', 0.6);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFE7C2', 2.4);
    key.position.set(3.5, 4.5, 3.8);
    scene.add(key);

    const rim = new THREE.DirectionalLight('#D9E7FF', 1.6);
    rim.position.set(-4.0, 2.0, -3.5);
    scene.add(rim);

    const metalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(FINISH_COLORS[finishId]),
      metalness: 1.0,
      roughness: 0.15,
      clearcoat: 0.7,
      clearcoatRoughness: 0.07,
      envMapIntensity: 2.05,
    });
    metalMatRef.current = metalMat;

    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      metalness: 0.04,
      roughness: 0.03,
      ior: 2.417,
      reflectivity: 1.0,
      clearcoat: 1.0,
      envMapIntensity: 3.1,
      ...(isSoftwareGl ? {} : { transmission: 0.88, thickness: 0.8 }),
    });

    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F3E8D4'),
      metalness: 0.12,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      iridescence: 0.85,
      iridescenceIOR: 1.35,
      envMapIntensity: 1.6,
    });

    const group = new THREE.Group();
    scene.add(group);

    const disposableGeos: THREE.BufferGeometry[] = [];
    const track = <T extends THREE.BufferGeometry>(g: T): T => {
      disposableGeos.push(g);
      return g;
    };

    if (modelKind === 'ring') {
      const bandGeo = track(new THREE.TorusGeometry(0.92, 0.12, 24, 64));
      const band = new THREE.Mesh(bandGeo, metalMat);
      band.rotation.x = Math.PI / 2 - 0.35;
      group.add(band);

      const crownGeo = track(new THREE.TorusGeometry(0.32, 0.045, 16, 32));
      const crown = new THREE.Mesh(crownGeo, metalMat);
      crown.position.set(0, 0.96, 0.25);
      crown.rotation.x = 0.2;
      group.add(crown);

      const solitaireGeo = track(new THREE.OctahedronGeometry(0.28, 1));
      const solitaire = new THREE.Mesh(solitaireGeo, diamondMat);
      solitaire.position.set(0, 1.02, 0.27);
      solitaire.scale.set(1, 0.78, 1);
      group.add(solitaire);

      const sideGemGeo = track(new THREE.OctahedronGeometry(0.055, 0));
      for (let i = -3; i <= 3; i++) {
        if (i === 0) continue;
        const angle = i * 0.24;
        const g = new THREE.Mesh(sideGemGeo, diamondMat);
        g.position.set(
          Math.sin(angle) * 0.96,
          Math.cos(angle) * 0.96 * Math.cos(0.35),
          Math.cos(angle) * 0.96 * Math.sin(0.35)
        );
        group.add(g);
      }
      group.position.y = -0.18;
    } else if (modelKind === 'bracelet' || modelKind === 'cuff') {
      const isCuff = modelKind === 'cuff';
      const arc = isCuff ? Math.PI * 1.68 : Math.PI * 2;
      const bangleGeo = track(new THREE.TorusGeometry(1.05, isCuff ? 0.22 : 0.08, 24, 64, arc));
      const bangle = new THREE.Mesh(bangleGeo, metalMat);
      bangle.rotation.x = Math.PI / 2 - 0.25;
      bangle.rotation.z = isCuff ? -Math.PI * 0.34 : 0;
      if (isCuff) bangle.scale.set(1.08, 1, 1.45);
      group.add(bangle);

      if (!isCuff) {
        const gemGeo = track(new THREE.OctahedronGeometry(0.075, 0));
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          const gem = new THREE.Mesh(gemGeo, diamondMat);
          gem.position.set(
            Math.cos(a) * 1.13,
            Math.sin(a) * 1.13 * Math.sin(0.25),
            Math.sin(a) * 1.13 * Math.cos(0.25)
          );
          group.add(gem);
        }
      }
    } else if (modelKind === 'earring') {
      [-0.55, 0.55].forEach((offsetX) => {
        const earUnit = new THREE.Group();
        earUnit.position.x = offsetX;

        const hoopGeo = track(new THREE.TorusGeometry(0.26, 0.045, 16, 36));
        const hoop = new THREE.Mesh(hoopGeo, metalMat);
        hoop.position.y = 0.68;
        earUnit.add(hoop);

        const linkGeo = track(new THREE.TorusGeometry(0.24, 0.038, 16, 32));
        const link = new THREE.Mesh(linkGeo, metalMat);
        link.position.y = 0.28;
        link.scale.set(0.78, 1.25, 1);
        earUnit.add(link);

        const dropFrameGeo = track(new THREE.TorusGeometry(0.22, 0.032, 14, 6));
        const dropFrame = new THREE.Mesh(dropFrameGeo, metalMat);
        dropFrame.position.y = -0.32;
        earUnit.add(dropFrame);

        const gemGeo = track(new THREE.OctahedronGeometry(0.18, 1));
        const gem = new THREE.Mesh(gemGeo, diamondMat);
        gem.position.set(0, -0.32, 0.04);
        gem.scale.set(0.85, 1.2, 0.7);
        earUnit.add(gem);

        group.add(earUnit);
      });
    } else {
      // Necklace or Pendant
      const ringGeo = track(new THREE.TorusGeometry(1.1, 0.045, 18, 64));
      const collar = new THREE.Mesh(ringGeo, metalMat);
      collar.rotation.x = Math.PI / 2 - 0.38;
      collar.position.y = 0.25;
      group.add(collar);

      if (modelKind === 'necklace') {
        const beadGeo = track(new THREE.SphereGeometry(0.085, 20, 20));
        for (let i = 0; i < 20; i++) {
          const a = (i / 20) * Math.PI * 2;
          const bead = new THREE.Mesh(beadGeo, i % 3 === 0 ? diamondMat : pearlMat);
          bead.position.set(
            Math.cos(a) * 1.1,
            0.25 + Math.sin(a) * 1.1 * Math.sin(0.38),
            Math.sin(a) * 1.1 * Math.cos(0.38)
          );
          group.add(bead);
        }
      }

      const pendantRingGeo = track(new THREE.TorusGeometry(0.28, 0.04, 16, 32));
      const pendantRing = new THREE.Mesh(pendantRingGeo, metalMat);
      pendantRing.position.set(0, -0.38, 1.02);
      pendantRing.scale.set(0.86, 1.22, 1);
      group.add(pendantRing);

      const pendantGemGeo = track(new THREE.OctahedronGeometry(0.24, 1));
      const pendantGem = new THREE.Mesh(pendantGemGeo, diamondMat);
      pendantGem.position.set(0, -0.38, 1.05);
      pendantGem.scale.set(0.84, 1.22, 0.72);
      group.add(pendantGem);
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let disposed = false;
    let rafId = 0;

    const tick = () => {
      if (disposed) return;
      if (autoSpinRef.current) {
        group.rotation.y += 0.0065;
      }
      controls.update();
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        window.setTimeout(() => {
          if (!disposed) rafId = window.requestAnimationFrame(tick);
        }, 16);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      disposableGeos.forEach((g) => g.dispose());
      metalMat.dispose();
      diamondMat.dispose();
      pearlMat.dispose();
      envTarget.dispose();
      metalMatRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelKind]);

  return (
    <div className="relative w-full aspect-square bg-[#0D0C0B] border border-[#C6A66A]/20 overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 flex items-center justify-between bg-gradient-to-t from-[#080808]/90 via-[#080808]/40 to-transparent">
        <span className="text-[11px] tracking-[0.22em] uppercase text-[#C6A66A]">
          360° Interactive Studio · Drag to Rotate
        </span>
        <button
          type="button"
          onClick={() => setAutoSpin((s) => !s)}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] tracking-[0.16em] uppercase border border-[#C6A66A]/35 bg-[#080808]/85 text-[#F5F0E8] hover:border-[#D4AF70] transition-colors cursor-pointer"
        >
          <RotateCw className={`w-3.5 h-3.5 text-[#D4AF70] ${autoSpin ? 'animate-spin' : ''}`} />
          {autoSpin ? 'Auto Rotate On' : 'Auto Rotate Off'}
        </button>
      </div>
    </div>
  );
};
