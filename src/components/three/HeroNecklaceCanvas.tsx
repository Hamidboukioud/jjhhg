import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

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

function createGlowParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 244, 214, 1)');
    grad.addColorStop(0.26, 'rgba(212, 175, 112, 0.8)');
    grad.addColorStop(1, 'rgba(212, 175, 112, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createDiamondStarburstTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const core = ctx.createRadialGradient(half, half, 0, half, half, half * 0.45);
    core.addColorStop(0, 'rgba(255,255,255,1)');
    core.addColorStop(0.25, 'rgba(255,245,220,0.65)');
    core.addColorStop(1, 'rgba(212,175,112,0)');
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, size, size);

    // Horizontal & vertical diamond flare rays
    const drawRay = (w: number, h: number) => {
      const rayGrad = ctx.createRadialGradient(half, half, 1, half, half, half * 0.95);
      rayGrad.addColorStop(0, 'rgba(255,255,255,0.95)');
      rayGrad.addColorStop(0.45, 'rgba(255,235,190,0.35)');
      rayGrad.addColorStop(1, 'rgba(212,175,112,0)');
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.ellipse(half, half, w, h, 0, 0, Math.PI * 2);
      ctx.fill();
    };
    drawRay(half * 0.92, 2.5);
    drawRay(2.5, half * 0.92);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBeamTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradX = ctx.createLinearGradient(0, 0, w, 0);
    gradX.addColorStop(0, 'rgba(212, 175, 112, 0)');
    gradX.addColorStop(0.5, 'rgba(212, 175, 112, 0.16)');
    gradX.addColorStop(1, 'rgba(212, 175, 112, 0)');
    ctx.fillStyle = gradX;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = 'destination-in';
    const gradY = ctx.createLinearGradient(0, 0, 0, h);
    gradY.addColorStop(0, 'rgba(255,255,255,0.95)');
    gradY.addColorStop(0.7, 'rgba(255,255,255,0.35)');
    gradY.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradY;
    ctx.fillRect(0, 0, w, h);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export const HeroNecklaceCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isSoftwareGl = detectSoftwareGl();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSoftwareGl ? 1 : 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.domElement.className = 'w-full h-full block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 0.15, 7.2);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Studio lighting
    const hemiLight = new THREE.HemisphereLight('#FFF5DF', '#12100C', 0.6);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFE4B8', 2.55);
    keyLight.position.set(4.5, 6.2, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#DCE8FF', 1.75);
    rimLight.position.set(-5.0, 2.5, -4.5);
    scene.add(rimLight);

    const movingAccentLight = new THREE.PointLight('#D4AF70', 3.6, 15, 1.4);
    movingAccentLight.position.set(2.4, 1.2, 3.2);
    scene.add(movingAccentLight);

    // Subtle volumetric light beams behind hero centerpiece
    const beamTexture = createBeamTexture();
    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTexture,
      transparent: true,
      opacity: 0.56,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const beamGeo = new THREE.PlaneGeometry(3.4, 11.5);

    const beamLeft = new THREE.Mesh(beamGeo, beamMat);
    beamLeft.position.set(-1.7, 1.2, -3.2);
    beamLeft.rotation.z = -0.34;
    scene.add(beamLeft);

    const beamRight = new THREE.Mesh(beamGeo, beamMat);
    beamRight.position.set(1.9, 1.5, -3.8);
    beamRight.rotation.z = 0.28;
    scene.add(beamRight);

    // Gold and diamond PBR materials
    const goldPolishedMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D4AF70'),
      metalness: 1.0,
      roughness: 0.13,
      clearcoat: 0.72,
      clearcoatRoughness: 0.07,
      envMapIntensity: 2.1,
    });

    const goldSatinMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C6A66A'),
      metalness: 0.96,
      roughness: 0.24,
      envMapIntensity: 1.8,
    });

    const orbitGoldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C6A66A'),
      metalness: 0.95,
      roughness: 0.22,
      transparent: true,
      opacity: 0.42,
      envMapIntensity: 1.6,
    });

    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      metalness: 0.04,
      roughness: 0.03,
      ior: 2.417,
      reflectivity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 3.2,
      ...(isSoftwareGl ? {} : { transmission: 0.88, thickness: 0.9 }),
    });

    // Celestial Armillary Orbital Rings behind the necklace
    const orbitGroup = new THREE.Group();
    orbitGroup.position.set(0, 0.12, -1.35);
    scene.add(orbitGroup);

    const orbitGeo1 = new THREE.TorusGeometry(2.65, 0.011, 12, 120);
    const orbitRing1 = new THREE.Mesh(orbitGeo1, orbitGoldMat);
    orbitRing1.rotation.set(0.42, 0.35, 0);
    orbitGroup.add(orbitRing1);

    const orbitGeo2 = new THREE.TorusGeometry(3.15, 0.008, 10, 128);
    const orbitRing2 = new THREE.Mesh(orbitGeo2, orbitGoldMat);
    orbitRing2.rotation.set(-0.55, 0.18, 0.48);
    orbitGroup.add(orbitRing2);

    const orbitGeo3 = new THREE.TorusGeometry(2.18, 0.007, 10, 96);
    const orbitRing3 = new THREE.Mesh(orbitGeo3, orbitGoldMat);
    orbitRing3.rotation.set(1.05, -0.4, 0.22);
    orbitGroup.add(orbitRing3);

    // Composite 3D Sculptural Necklace Group
    const necklaceGroup = new THREE.Group();
    necklaceGroup.position.set(0, 0.24, 0);
    scene.add(necklaceGroup);

    // 1. Primary Collar Contour Curve
    const collarPoints: THREE.Vector3[] = [];
    const totalPts = 36;
    for (let i = 0; i <= totalPts; i++) {
      const t = i / totalPts;
      const angle = (t - 0.5) * Math.PI * 1.55;
      const radiusX = 1.56;
      const radiusZ = 1.32;
      const x = Math.sin(angle) * radiusX;
      const z = -Math.cos(angle) * radiusZ + 0.3;
      const y = Math.pow(Math.abs(t - 0.5) * 2, 1.45) * 1.15 - 0.72;
      collarPoints.push(new THREE.Vector3(x, y, z));
    }
    const collarCurve = new THREE.CatmullRomCurve3(collarPoints);
    const collarGeo = new THREE.TubeGeometry(collarCurve, 96, 0.055, 18, false);
    const collarMesh = new THREE.Mesh(collarGeo, goldPolishedMat);
    necklaceGroup.add(collarMesh);

    // 2. Sculptural Ribbed Collar Bevel Overlay
    const innerRibGeo = new THREE.TubeGeometry(collarCurve, 84, 0.032, 12, false);
    const innerRibMesh = new THREE.Mesh(innerRibGeo, goldSatinMat);
    innerRibMesh.position.y = -0.06;
    innerRibMesh.scale.set(0.96, 1, 0.96);
    necklaceGroup.add(innerRibMesh);

    // 3. Graduated Pavé Diamond Stations along front arc
    const linkGeo = new THREE.TorusGeometry(0.085, 0.018, 12, 24);
    const smallDiamondGeo = new THREE.OctahedronGeometry(0.052, 0);
    const stationOffsets = [-0.26, -0.19, -0.12, -0.06, 0.06, 0.12, 0.19, 0.26];

    const stationMeshes: THREE.Object3D[] = [];
    stationOffsets.forEach((offset, idx) => {
      const t = 0.5 + offset;
      const pt = collarCurve.getPointAt(t);
      const tangent = collarCurve.getTangentAt(t);
      const stationGroup = new THREE.Group();
      stationGroup.position.copy(pt);
      stationGroup.position.y -= 0.05;
      stationGroup.lookAt(pt.clone().add(tangent));

      const bezel = new THREE.Mesh(linkGeo, goldPolishedMat);
      bezel.scale.setScalar(1 - Math.abs(idx - 3.5) * 0.06);
      stationGroup.add(bezel);

      const gem = new THREE.Mesh(smallDiamondGeo, diamondMat);
      gem.position.z = 0.025;
      gem.scale.setScalar(1 - Math.abs(idx - 3.5) * 0.08);
      stationGroup.add(gem);

      necklaceGroup.add(stationGroup);
      stationMeshes.push(stationGroup);
    });

    // 4. Centerpiece Pendant Assembly
    const pendantGroup = new THREE.Group();
    pendantGroup.position.set(0, -0.92, 1.54);
    necklaceGroup.add(pendantGroup);

    const bailGeo = new THREE.TorusGeometry(0.11, 0.024, 14, 28);
    const bailMesh = new THREE.Mesh(bailGeo, goldPolishedMat);
    bailMesh.position.y = 0.26;
    bailMesh.rotation.y = Math.PI / 2;
    pendantGroup.add(bailMesh);

    const outerFrameGeo = new THREE.TorusGeometry(0.36, 0.042, 16, 8);
    const outerFrame = new THREE.Mesh(outerFrameGeo, goldPolishedMat);
    outerFrame.rotation.z = Math.PI / 8;
    pendantGroup.add(outerFrame);

    const prongGeo = new THREE.CylinderGeometry(0.022, 0.032, 0.18, 10);
    const prongAngles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];
    prongAngles.forEach((ang) => {
      const prong = new THREE.Mesh(prongGeo, goldPolishedMat);
      prong.position.set(Math.cos(ang) * 0.24, Math.sin(ang) * 0.24, 0.06);
      prong.rotation.x = Math.PI / 2;
      pendantGroup.add(prong);
    });

    const centerDiamondGeo = new THREE.OctahedronGeometry(0.28, 1);
    const centerDiamond = new THREE.Mesh(centerDiamondGeo, diamondMat);
    centerDiamond.position.z = 0.06;
    centerDiamond.scale.set(1, 1, 0.72);
    pendantGroup.add(centerDiamond);

    const haloGemGeo = new THREE.OctahedronGeometry(0.036, 0);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const haloGem = new THREE.Mesh(haloGemGeo, diamondMat);
      haloGem.position.set(Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0.038);
      haloGem.lookAt(0, 0, 1);
      pendantGroup.add(haloGem);
    }

    const lowerDropGroup = new THREE.Group();
    lowerDropGroup.position.set(0, -0.58, 0.02);
    pendantGroup.add(lowerDropGroup);

    const dropFrameGeo = new THREE.TorusGeometry(0.16, 0.024, 14, 24);
    const dropFrame = new THREE.Mesh(dropFrameGeo, goldPolishedMat);
    dropFrame.scale.set(0.84, 1.24, 1);
    lowerDropGroup.add(dropFrame);

    const dropDiamondGeo = new THREE.OctahedronGeometry(0.14, 1);
    const dropDiamond = new THREE.Mesh(dropDiamondGeo, diamondMat);
    dropDiamond.scale.set(0.82, 1.22, 0.7);
    dropDiamond.position.z = 0.03;
    lowerDropGroup.add(dropDiamond);

    // 5. Diamond Specular Starburst Sprites
    const flareTexture = createDiamondStarburstTexture();
    const flareMatCenter = new THREE.SpriteMaterial({
      map: flareTexture,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const centerFlare = new THREE.Sprite(flareMatCenter);
    centerFlare.position.set(0.12, 0.14, 0.25);
    centerFlare.scale.set(0.75, 0.75, 1);
    pendantGroup.add(centerFlare);

    const flareMatDrop = new THREE.SpriteMaterial({
      map: flareTexture,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dropFlare = new THREE.Sprite(flareMatDrop);
    dropFlare.position.set(-0.04, -0.05, 0.2);
    dropFlare.scale.set(0.5, 0.5, 1);
    lowerDropGroup.add(dropFlare);

    // 6. Floating Golden Dust Motes
    const particleCount = isSoftwareGl ? 90 : 220;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6.5 - 0.8;
      speeds[i] = 0.15 + Math.random() * 0.45;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dustTexture = createGlowParticleTexture();
    const dustMat = new THREE.PointsMaterial({
      size: 0.095,
      map: dustTexture,
      transparent: true,
      opacity: 0.74,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Resize, pointer & scroll listeners
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerTarget.current = { x: nx, y: ny };
    };

    const handleScroll = () => {
      scrollProgressRef.current = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let isContextLost = false;
    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      isContextLost = true;
    };
    const onContextRestored = () => {
      isContextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let rafId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const animate = () => {
      if (disposed) return;

      const elapsed = clock.getElapsedTime();
      const scrollP = scrollProgressRef.current;

      if (!prefersReducedMotion) {
        const targetRotY =
          Math.sin(elapsed * 0.25) * 0.42 +
          pointerTarget.current.x * 0.26 +
          scrollP * 0.85;
        const targetRotX =
          0.18 +
          Math.cos(elapsed * 0.2) * 0.08 +
          pointerTarget.current.y * 0.12 -
          scrollP * 0.18;

        necklaceGroup.rotation.y += (targetRotY - necklaceGroup.rotation.y) * 0.045;
        necklaceGroup.rotation.x += (targetRotX - necklaceGroup.rotation.x) * 0.045;
        necklaceGroup.position.y = 0.24 + Math.sin(elapsed * 0.85) * 0.09 - scrollP * 0.35;

        // Armillary rings continuous 3D motion
        orbitRing1.rotation.z = elapsed * 0.07;
        orbitRing1.rotation.y = 0.35 + elapsed * 0.04;
        orbitRing2.rotation.z = 0.48 - elapsed * 0.055;
        orbitRing3.rotation.x = 1.05 + elapsed * 0.06;

        // Gentle jewel sway & diamond sparkle glints
        lowerDropGroup.rotation.z = Math.sin(elapsed * 1.15) * 0.045;
        centerDiamond.rotation.z = elapsed * 0.15;

        const sparklePulse = 0.45 + Math.pow(Math.max(0, Math.sin(elapsed * 2.1)), 6) * 0.55;
        flareMatCenter.opacity = sparklePulse * 0.85;
        centerFlare.scale.setScalar(0.55 + sparklePulse * 0.42);
        const dropPulse = 0.35 + Math.pow(Math.max(0, Math.cos(elapsed * 1.8 + 1.1)), 6) * 0.55;
        flareMatDrop.opacity = dropPulse * 0.72;
        dropFlare.scale.setScalar(0.38 + dropPulse * 0.3);

        // Moving golden light reflections across surface
        movingAccentLight.position.x = Math.cos(elapsed * 0.6) * 3.6;
        movingAccentLight.position.y = Math.sin(elapsed * 0.45) * 1.9 + 0.6;

        // Camera subtle cinematic breathing + scroll zoom
        const targetCamZ = 7.2 - scrollP * 1.35;
        camera.position.x += (pointerTarget.current.x * 0.32 - camera.position.x) * 0.035;
        camera.position.y += (-pointerTarget.current.y * 0.18 + 0.15 - camera.position.y) * 0.035;
        camera.position.z += (targetCamZ - camera.position.z) * 0.06;
        camera.lookAt(0, -0.08, 0.35);

        // Drift golden dust motes upward gently
        const posAttr = dustGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let py = posAttr.getY(i) + speeds[i] * 0.0045;
          if (py > 4.0) py = -4.0;
          posAttr.setY(i, py);
        }
        posAttr.needsUpdate = true;
        dustPoints.rotation.y = elapsed * 0.032;
      } else {
        necklaceGroup.rotation.set(0.18, 0.16, 0);
        camera.lookAt(0, -0.08, 0.35);
      }

      if (!isContextLost) {
        renderer.render(scene, camera);
      }

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          window.setTimeout(() => {
            if (!disposed) rafId = window.requestAnimationFrame(animate);
          }, 16);
        } else {
          rafId = window.requestAnimationFrame(animate);
        }
      }
    };

    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      collarGeo.dispose();
      innerRibGeo.dispose();
      linkGeo.dispose();
      smallDiamondGeo.dispose();
      bailGeo.dispose();
      outerFrameGeo.dispose();
      prongGeo.dispose();
      centerDiamondGeo.dispose();
      haloGemGeo.dispose();
      dropFrameGeo.dispose();
      dropDiamondGeo.dispose();
      orbitGeo1.dispose();
      orbitGeo2.dispose();
      orbitGeo3.dispose();
      beamGeo.dispose();
      dustGeo.dispose();

      goldPolishedMat.dispose();
      goldSatinMat.dispose();
      orbitGoldMat.dispose();
      diamondMat.dispose();
      flareMatCenter.dispose();
      flareMatDrop.dispose();
      beamMat.dispose();
      dustMat.dispose();

      flareTexture.dispose();
      beamTexture.dispose();
      dustTexture.dispose();
      envTarget.dispose();
      stationMeshes.length = 0;

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
