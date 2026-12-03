import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw } from 'lucide-react';

export function Jabaniya3DStage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetTiltRef = useRef<number>(Math.PI * 0.96); // Starts inverted in pour pose
  const [inverted, setInverted] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    targetTiltRef.current = inverted ? Math.PI * 0.96 : 0.18;
  }, [inverted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.35, 5.1);

    // Three-point warm Moroccan lantern lighting
    const ambientLight = new THREE.AmbientLight('#FBF5E8', 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#FFD27D', 2.1);
    keyLight.position.set(3.2, 4.5, 4.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#6F8241', 0.9);
    fillLight.position.set(-3.5, 1.5, 2.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight('#E0A422', 2.4, 12);
    rimLight.position.set(0, 2.4, -2.5);
    scene.add(rimLight);

    // Build handcrafted Jabaniya bowl via LatheGeometry
    const bowlGroup = new THREE.Group();
    bowlGroup.position.set(0, 0.65, 0);
    scene.add(bowlGroup);

    const lathePoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.55, 0.02),
      new THREE.Vector2(0.52, 0.14), // foot ring
      new THREE.Vector2(0.75, 0.25),
      new THREE.Vector2(1.12, 0.62),
      new THREE.Vector2(1.24, 1.02),
      new THREE.Vector2(1.28, 1.15), // rolled lip
      new THREE.Vector2(1.18, 1.16),
      new THREE.Vector2(1.06, 0.92),
      new THREE.Vector2(0.74, 0.42),
      new THREE.Vector2(0.0, 0.2),
    ];

    const bowlGeo = new THREE.LatheGeometry(lathePoints, 48);
    const bowlMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#B54D22'),
      roughness: 0.38,
      metalness: 0.06,
    });
    const bowlMesh = new THREE.Mesh(bowlGeo, bowlMat);
    bowlMesh.position.y = -0.58;
    bowlGroup.add(bowlMesh);

    // Cream ceramic glaze band near the Jabaniya rim
    const bandGeo = new THREE.TorusGeometry(1.22, 0.04, 14, 48);
    const bandMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#EEDDB8'),
      roughness: 0.28,
      metalness: 0.1,
    });
    const bandMesh = new THREE.Mesh(bandGeo, bandMat);
    bandMesh.rotation.x = Math.PI / 2;
    bandMesh.position.y = 0.45;
    bowlGroup.add(bandMesh);

    // Olive-golden Bissara pool inside bowl
    const soupGeo = new THREE.CircleGeometry(1.06, 36);
    const soupMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#9CA62E'),
      emissive: new THREE.Color('#5A6314'),
      emissiveIntensity: 0.24,
      roughness: 0.18,
      metalness: 0.12,
      side: THREE.DoubleSide,
    });
    const soupMesh = new THREE.Mesh(soupGeo, soupMat);
    soupMesh.rotation.x = -Math.PI / 2;
    soupMesh.position.y = 0.36;
    bowlGroup.add(soupMesh);

    // Continuous thick golden Bissara pouring stream attached directly from inverted bowl rim downward
    const streamGeo = new THREE.CylinderGeometry(0.24, 0.12, 2.35, 28, 12, false);
    const streamMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C4AA2B'),
      emissive: new THREE.Color('#7B6610'),
      emissiveIntensity: 0.28,
      roughness: 0.14,
      metalness: 0.15,
      transparent: true,
      opacity: 0.94,
    });
    const streamMesh = new THREE.Mesh(streamGeo, streamMat);
    streamMesh.position.set(0, -1.05, 0);
    scene.add(streamMesh);

    // Warm rising steam particles
    const steamCount = 28;
    const steamGeo = new THREE.SphereGeometry(0.06, 10, 10);
    const steamMat = new THREE.MeshBasicMaterial({
      color: '#FBF5E8',
      transparent: true,
      opacity: 0.28,
    });
    const steamParticles: Array<{ mesh: THREE.Mesh; speed: number; phase: number }> = [];
    for (let i = 0; i < steamCount; i++) {
      const mesh = new THREE.Mesh(steamGeo, steamMat);
      mesh.position.set(
        (Math.random() - 0.5) * 1.4,
        -1.5 + Math.random() * 2.8,
        (Math.random() - 0.5) * 0.8
      );
      scene.add(mesh);
      steamParticles.push({
        mesh,
        speed: 0.008 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let isDragging = false;
    let lastX = 0;
    let spinOffset = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      spinOffset += dx * 0.012;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const resize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 360;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let contextLost = false;
    let currentTilt = targetTiltRef.current;

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
    };
    const onContextRestored = () => {
      contextLost = false;
      animate();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const clock = new THREE.Clock();

    const animate = () => {
      if (contextLost || !renderer) return;
      const t = clock.getElapsedTime();

      currentTilt += (targetTiltRef.current - currentTilt) * 0.07;
      bowlGroup.rotation.z = currentTilt;
      if (!isDragging) {
        spinOffset += 0.005;
      }
      bowlGroup.rotation.y = spinOffset;

      // Stream visibility scales cleanly with how upside-down the bowl is
      const pourFactor = Math.max(0, Math.min(1, (currentTilt - 1.55) / 1.4));
      streamMesh.scale.set(
        pourFactor * (1 + Math.sin(t * 7) * 0.06),
        pourFactor,
        pourFactor * (1 + Math.cos(t * 7) * 0.06)
      );
      streamMesh.position.y = 0.12 - 1.15 * pourFactor;
      streamMesh.visible = pourFactor > 0.05;

      // Animate rising warm steam
      for (const p of steamParticles) {
        p.mesh.position.y += p.speed;
        p.mesh.position.x += Math.sin(t * 1.4 + p.phase) * 0.004;
        if (p.mesh.position.y > 1.8) {
          p.mesh.position.y = -1.6;
          p.mesh.position.x = (Math.random() - 0.5) * 1.1;
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      bowlGeo.dispose();
      bowlMat.dispose();
      bandGeo.dispose();
      bandMat.dispose();
      soupGeo.dispose();
      soupMat.dispose();
      streamGeo.dispose();
      streamMat.dispose();
      steamGeo.dispose();
      steamMat.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#DFCFAF] bg-gradient-to-b from-[#2A1C11] to-[#1D130A] p-4 shadow-lg">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 text-xs text-[#F4EAD3]">
        <span className="font-semibold text-[#F3CA62]">
          الجبانية المغربية ثلاثية الأبعاد (3D)
        </span>
        <button
          type="button"
          onClick={() => setInverted((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E0A422]/45 bg-[#C2592B]/90 px-3 py-1.5 text-xs font-bold text-[#FBF5E8] transition-colors hover:bg-[#C2592B]"
        >
          <RotateCw className="h-3.5 w-3.5" />
          <span>{inverted ? 'رجّع الجبانية' : 'اقلب الجبانية'}</span>
        </button>
      </div>

      <div ref={containerRef} className="relative h-72 w-full sm:h-80">
        {!webglFailed ? (
          <canvas
            ref={canvasRef}
            aria-label="نموذج ثلاثي الأبعاد للجبانية المغربية المقلوبة والبصارة السخونة تنسكب منها"
            className="h-full w-full cursor-grab active:cursor-grabbing"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-center text-sm text-[#F4EAD3]/80">
            الجبانية الفخارية التقليدية تُحضّر ساخنة مع زيت الزيتون والكمون.
          </div>
        )}
      </div>

      <p className="mt-2 text-center text-xs text-[#F4EAD3]/75">
        اسحب لتحريك الجبانية أو اضغط على الزر لقلبها ومشاهدة انسياب البصارة
      </p>
    </div>
  );
}
