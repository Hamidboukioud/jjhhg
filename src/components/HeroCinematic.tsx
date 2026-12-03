import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import {
  ChevronDown,
  Flame,
  RotateCcw,
  RotateCw,
  ShoppingBag,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BISSARA_ASSETS, RESTAURANT_CONFIG } from '../data/bissaraData.ts';
import { soundEngine } from '../utils/soundEngine.ts';

interface HeroCinematicProps {
  onOpenMenu: () => void;
  onOrderNow: () => void;
}

export function HeroCinematic({ onOpenMenu, onOrderNow }: HeroCinematicProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const lockedStageRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const lanternGlowRef = useRef<HTMLDivElement | null>(null);
  const steamLayerRef = useRef<HTMLDivElement | null>(null);
  const pourRigRef = useRef<HTMLDivElement | null>(null);
  const logoRevealRef = useRef<HTMLDivElement | null>(null);
  const widget3dRef = useRef<HTMLDivElement | null>(null);

  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bowlCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const targetBowlTiltRef = useRef<number>(0.15);
  const pourBoostRef = useRef<boolean>(false);

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPourBoosted, setIsPourBoosted] = useState(false);
  const [bowlInverted, setBowlInverted] = useState(true);
  const [scenePhaseLabel, setScenePhaseLabel] = useState(
    'الجبانية كتتقلب... والبصارة هابطة ديريكت!'
  );
  const [webglReady, setWebglReady] = useState(true);

  const runCinematicSequence = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    timelineRef.current?.kill();

    if (prefersReducedMotion) {
      targetBowlTiltRef.current = Math.PI * 0.96;
      setBowlInverted(true);
      if (curtainRef.current) curtainRef.current.style.opacity = '0';
      if (logoRevealRef.current) {
        logoRevealRef.current.style.opacity = '1';
        logoRevealRef.current.style.transform = 'translateY(0)';
      }
      if (widget3dRef.current) {
        widget3dRef.current.style.opacity = '1';
      }
      return;
    }

    targetBowlTiltRef.current = 0.12;
    setBowlInverted(false);

    const tl = gsap.timeline();
    timelineRef.current = tl;

    // Step 1: Dark cinema screen
    tl.set(curtainRef.current, { opacity: 0.96 })
      .set(lockedStageRef.current, {
        scale: 1.0,
        filter: 'brightness(0.32) contrast(1.08)',
      })
      .set(lanternGlowRef.current, { opacity: 0 })
      .set(steamLayerRef.current, { opacity: 0 })
      .set(pourRigRef.current, {
        opacity: 0,
        scaleY: 0.08,
        transformOrigin: 'top center',
      })
      .set(logoRevealRef.current, { opacity: 0, y: 28 })
      .set(widget3dRef.current, { opacity: 0, y: 20, scale: 0.92 });

    // Steps 2–4: Traditional Moroccan kitchen illuminates, brass lanterns swing to life & steam rises
    tl.to(curtainRef.current, {
      opacity: 0.12,
      duration: 1.0,
      ease: 'power2.out',
      onStart: () =>
        setScenePhaseLabel('كوزينة مغربية دافية وفوانيس النحاس شاعلة...'),
    })
      .to(
        lockedStageRef.current,
        {
          filter: 'brightness(0.96) contrast(1.03)',
          duration: 1.15,
          ease: 'power2.out',
        },
        '<'
      )
      .to(
        lanternGlowRef.current,
        {
          opacity: 1,
          duration: 0.85,
          ease: 'sine.inOut',
        },
        '-=0.75'
      )
      .to(
        steamLayerRef.current,
        {
          opacity: 1,
          duration: 0.85,
          ease: 'power1.out',
          onStart: () =>
            setScenePhaseLabel('البخار طالع من الطنجرة والجبانية كتطلع فوق الراس...'),
        },
        '-=0.55'
      )
      .to(
        widget3dRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: 'back.out(1.4)',
        },
        '-=0.5'
      )
      // Steps 5–8: 3D Jabaniya rotates 180 degrees upside down + thick Bissara pours straight into her open mouth
      .to(
        {},
        {
          duration: 0.85,
          onStart: () => {
            targetBowlTiltRef.current = Math.PI * 0.96;
            setBowlInverted(true);
            setScenePhaseLabel('الجبانية تقلبت... والبصارة كتخوى فالفم مباشرة!');
            soundEngine.playPourWhoosh();
          },
        },
        '-=0.15'
      )
      .to(
        pourRigRef.current,
        {
          opacity: 1,
          scaleY: 1,
          duration: 0.9,
          ease: 'power2.out',
        },
        '-=0.55'
      )
      // Steps 9–11: Smooth slow camera zoom push-in + BISSARA logo reveal
      .to(
        lockedStageRef.current,
        {
          scale: 1.08,
          duration: 5.0,
          ease: 'power1.out',
        },
        '-=0.7'
      )
      .to(
        logoRevealRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          onStart: () => soundEngine.playRevealChime(),
        },
        '-=4.1'
      );
  }, []);

  useEffect(() => {
    runCinematicSequence();
    return () => {
      timelineRef.current?.kill();
    };
  }, [runCinematicSequence]);

  // Mouse-tracking 3D depth parallax across the hero background
  useEffect(() => {
    const hero = heroRef.current;
    const target = parallaxRef.current;
    if (!hero || !target) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const onMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      gsap.to(target, {
        x: -nx * 24,
        y: -ny * 16,
        duration: 0.7,
        ease: 'power2.out',
      });
    };
    const onLeave = () => {
      gsap.to(target, { x: 0, y: 0, duration: 0.9, ease: 'power2.out' });
    };

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Layer 1 Three.js WebGL: Swirling 140+ golden olive-oil bokeh spheres, spice embers & rising steam vortex across full background
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 5.5;

    // Two distinct particle layers: rising golden amber embers + swirling warm olive-cream mist motes
    const makeLayer = (count: number, hexColor: string, size: number, opacity: number) => {
      const positions = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      const phases = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 11;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
        speeds[i] = 0.008 + Math.random() * 0.016;
        phases[i] = Math.random() * Math.PI * 2;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        color: new THREE.Color(hexColor),
        size,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);
      return { geo, mat, speeds, phases, count };
    };

    const goldLayer = makeLayer(95, '#F3CA62', 0.085, 0.68);
    const terracottaLayer = makeLayer(45, '#E07B39', 0.06, 0.52);

    const resize = () => {
      if (!canvas || !renderer) return;
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let contextLost = false;
    const clock = new THREE.Clock();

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

    const updateLayer = (
      layer: ReturnType<typeof makeLayer>,
      t: number,
      boost: number
    ) => {
      const attr = layer.geo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < layer.count; i++) {
        let y = attr.getY(i) + layer.speeds[i] * boost;
        let x = attr.getX(i) + Math.sin(t * 1.4 + layer.phases[i]) * 0.006;
        if (y > 3.4) {
          y = -3.4;
          x = (Math.random() - 0.5) * 11;
        }
        attr.setXY(i, x, y);
      }
      attr.needsUpdate = true;
    };

    const animate = () => {
      if (contextLost || !renderer) return;
      const t = clock.getElapsedTime();
      const boost = pourBoostRef.current ? 1.85 : 1.0;
      updateLayer(goldLayer, t, boost);
      updateLayer(terracottaLayer, t * 0.85, boost);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      goldLayer.geo.dispose();
      goldLayer.mat.dispose();
      terracottaLayer.geo.dispose();
      terracottaLayer.mat.dispose();
      renderer?.dispose();
    };
  }, []);

  // Layer 2 Three.js WebGL: Live Synchronized 3D Flipping Jabaniya Bowl + Pouring Stream inside Hero HUD
  useEffect(() => {
    const canvas = bowlCanvasRef.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.2, 4.9);

    scene.add(new THREE.AmbientLight('#FBF5E8', 0.9));
    const keyLight = new THREE.DirectionalLight('#FFD27D', 2.2);
    keyLight.position.set(3, 4.2, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight('#E0A422', 2.6, 12);
    rimLight.position.set(-2, 2.5, -2.5);
    scene.add(rimLight);

    const bowlGroup = new THREE.Group();
    bowlGroup.position.set(0, 0.72, 0);
    scene.add(bowlGroup);

    const lathePoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.55, 0.02),
      new THREE.Vector2(0.52, 0.14),
      new THREE.Vector2(0.75, 0.25),
      new THREE.Vector2(1.12, 0.62),
      new THREE.Vector2(1.24, 1.02),
      new THREE.Vector2(1.28, 1.15),
      new THREE.Vector2(1.18, 1.16),
      new THREE.Vector2(1.06, 0.92),
      new THREE.Vector2(0.74, 0.42),
      new THREE.Vector2(0.0, 0.2),
    ];

    const bowlGeo = new THREE.LatheGeometry(lathePoints, 42);
    const bowlMat = new THREE.MeshStandardMaterial({
      color: '#B54D22',
      roughness: 0.34,
      metalness: 0.08,
    });
    const bowlMesh = new THREE.Mesh(bowlGeo, bowlMat);
    bowlMesh.position.y = -0.58;
    bowlGroup.add(bowlMesh);

    const bandGeo = new THREE.TorusGeometry(1.22, 0.04, 12, 42);
    const bandMat = new THREE.MeshStandardMaterial({
      color: '#F3CA62',
      roughness: 0.25,
      metalness: 0.2,
    });
    const bandMesh = new THREE.Mesh(bandGeo, bandMat);
    bandMesh.rotation.x = Math.PI / 2;
    bandMesh.position.y = 0.45;
    bowlGroup.add(bandMesh);

    const soupGeo = new THREE.CircleGeometry(1.06, 32);
    const soupMat = new THREE.MeshStandardMaterial({
      color: '#A6B336',
      emissive: '#5E6612',
      emissiveIntensity: 0.3,
      roughness: 0.15,
      side: THREE.DoubleSide,
    });
    const soupMesh = new THREE.Mesh(soupGeo, soupMat);
    soupMesh.rotation.x = -Math.PI / 2;
    soupMesh.position.y = 0.36;
    bowlGroup.add(soupMesh);

    // 3D Pouring golden-olive Bissara cylinder directly out of inverted Jabaniya
    const streamGeo = new THREE.CylinderGeometry(0.24, 0.1, 2.55, 24);
    const streamMat = new THREE.MeshStandardMaterial({
      color: '#D5B22C',
      emissive: '#876B0D',
      emissiveIntensity: 0.32,
      roughness: 0.12,
      metalness: 0.18,
      transparent: true,
      opacity: 0.95,
    });
    const streamMesh = new THREE.Mesh(streamGeo, streamMat);
    streamMesh.position.set(0, -1.1, 0);
    scene.add(streamMesh);

    const resize = () => {
      if (!canvas || !renderer) return;
      const w = canvas.clientWidth || 220;
      const h = canvas.clientHeight || 220;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let contextLost = false;
    let currentTilt = targetBowlTiltRef.current;
    const clock = new THREE.Clock();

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

    const animate = () => {
      if (contextLost || !renderer) return;
      const t = clock.getElapsedTime();
      currentTilt += (targetBowlTiltRef.current - currentTilt) * 0.08;
      bowlGroup.rotation.z = currentTilt;
      bowlGroup.rotation.y = t * 0.55;

      const pourFactor = Math.max(0, Math.min(1, (currentTilt - 1.4) / 1.55));
      const wobble = 1 + Math.sin(t * 9) * 0.08;
      streamMesh.scale.set(pourFactor * wobble, pourFactor, pourFactor * wobble);
      streamMesh.position.y = 0.18 - 1.25 * pourFactor;
      streamMesh.visible = pourFactor > 0.05;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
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
      renderer?.dispose();
    };
  }, []);

  useEffect(() => {
    return () => {
      soundEngine.stopAmbience();
    };
  }, []);

  const toggleSound = () => {
    if (soundEnabled) {
      soundEngine.stopAmbience();
      setIsSpeaking(false);
      setSoundEnabled(false);
    } else {
      const started = soundEngine.startAmbience(setIsSpeaking);
      setSoundEnabled(started);
    }
  };

  const handleToggle3DBowlFlip = () => {
    const next = !bowlInverted;
    setBowlInverted(next);
    targetBowlTiltRef.current = next ? Math.PI * 0.96 : 0.14;
    if (next) {
      soundEngine.playPourWhoosh();
      if (soundEnabled) {
        soundEngine.speakCatchphrase(setIsSpeaking);
      }
      pourBoostRef.current = true;
      setIsPourBoosted(true);
      window.setTimeout(() => {
        pourBoostRef.current = false;
        setIsPourBoosted(false);
      }, 1800);
    }
  };

  const handleReplayScene = () => {
    if (soundEnabled) {
      soundEngine.speakCatchphrase(setIsSpeaking);
    }
    runCinematicSequence();
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label="المشهد الافتتاحي لمطعم بصارة"
      className="relative flex min-h-[94svh] w-full items-end overflow-hidden bg-gradient-to-b from-[#160D06] via-[#26160A] to-[#120A04] pt-24 pb-8 sm:min-h-[98svh] sm:pb-12"
    >
      {/* Layer 1 (Deep Background): Animated Moroccan Zellige & Warm Terracotta/Olive Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="hero-zellige-backdrop pointer-events-none absolute inset-0 z-0"
      />

      {/* Layer 2 (Background Lighting): Swaying Brass Lanterns & Sweeping Golden God-Rays Behind the Woman */}
      <div
        ref={lanternGlowRef}
        aria-hidden="true"
        className="lantern-ambient-glow pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 52% 40%, rgba(224,164,34,0.34) 0%, rgba(194,89,43,0.16) 36%, transparent 66%), radial-gradient(circle at 20% 28%, rgba(243,202,98,0.22) 0%, transparent 32%), radial-gradient(circle at 82% 28%, rgba(243,202,98,0.22) 0%, transparent 32%)',
        }}
      />
      <div
        aria-hidden="true"
        className="lantern-god-ray pointer-events-none absolute -top-[8%] left-[18%] z-0 h-[92%] w-52 rotate-6 bg-gradient-to-b from-[#F3CA62]/24 via-[#E0A422]/8 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="lantern-god-ray pointer-events-none absolute -top-[8%] right-[16%] z-0 h-[92%] w-56 -rotate-6 bg-gradient-to-b from-[#F3CA62]/24 via-[#E0A422]/8 to-transparent blur-2xl"
        style={{ animationDelay: '2.1s' }}
      />

      {/* Swaying Brass Lanterns Behind Subject */}
      <div
        aria-hidden="true"
        className="lantern-sway-left pointer-events-none absolute top-16 left-6 z-0 opacity-85 sm:left-14"
      >
        <svg width="52" height="140" viewBox="0 0 52 140" fill="none">
          <line x1="26" y1="0" x2="26" y2="48" stroke="#E0A422" strokeWidth="1.6" strokeOpacity="0.7" />
          <path
            d="M26 48 L40 64 L36 106 L26 120 L16 106 L12 64 Z"
            fill="rgba(224,164,34,0.24)"
            stroke="#F3CA62"
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />
          <circle cx="26" cy="84" r="7" fill="#F3CA62" fillOpacity="0.88" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="lantern-sway-right pointer-events-none absolute top-14 right-6 z-0 opacity-85 sm:right-14"
      >
        <svg width="52" height="130" viewBox="0 0 52 130" fill="none">
          <line x1="26" y1="0" x2="26" y2="42" stroke="#E0A422" strokeWidth="1.6" strokeOpacity="0.7" />
          <path
            d="M26 42 L39 58 L35 98 L26 112 L17 98 L13 58 Z"
            fill="rgba(224,164,34,0.24)"
            stroke="#F3CA62"
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />
          <circle cx="26" cy="76" r="6.5" fill="#F3CA62" fillOpacity="0.88" />
        </svg>
      </div>

      {/* Layer 3 (Behind Subject): Three.js WebGL 140+ Rising Golden Olive-Oil Motes & Spice Embers */}
      {webglReady && (
        <canvas
          ref={bgCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      )}

      {/* Layer 4 (Behind Subject): Rising Hot Steam Columns Passing Behind Woman's Silhouette */}
      <div
        ref={steamLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        <div className="steam-wisp absolute bottom-[18%] left-[22%] h-52 w-32 rounded-full bg-[#FBF5E8]/22 blur-3xl" />
        <div
          className="steam-wisp absolute bottom-[14%] right-[22%] h-56 w-36 rounded-full bg-[#F3CA62]/18 blur-3xl"
          style={{ animationDelay: '1.1s' }}
        />
        <div
          className="steam-wisp absolute top-[18%] left-[48%] h-44 w-36 -translate-x-1/2 rounded-full bg-[#FBF5E8]/20 blur-3xl"
          style={{ animationDelay: '0.6s' }}
        />
      </div>

      {/* Layer 5 (Transparent Foreground Cutout Stage): Elderly Woman Completely Isolated (No Background!) */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden will-change-transform"
      >
        <div
          ref={lockedStageRef}
          className="absolute bottom-0 left-1/2 aspect-video h-[88%] max-w-none -translate-x-1/2 origin-bottom will-change-transform sm:h-[95%]"
        >
          {/* Halo-free transparent RGBA cutout */}
          <img
            src={BISSARA_ASSETS.mosinaTransparent}
            alt="امرأة مغربية تقليدية بدون خلفية ترفع الجبانية مقلوبة فوق رأسها وتنظر للأعلى بفم مفتوح بينما تنسكب البصارة السخونة مباشرة في فمها"
            referrerPolicy="no-referrer"
            className="hero-scene-breathe h-full w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.72)] select-none"
          />

          {/* SVG Gooey Filter + Animated Viscous Golden-Olive Bissara Pour Stream Locked Directly from Inverted Bowl Rim to Open Mouth */}
          <div
            ref={pourRigRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-[33.5%] left-[51.2%] h-[15%] w-[6%]"
          >
            <svg
              viewBox="0 0 80 180"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bissaraGoldStream" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F3CA62" stopOpacity="0.92" />
                  <stop offset="50%" stopColor="#A6B336" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#E0A422" stopOpacity="0.82" />
                </linearGradient>
                <filter id="gooeyPour">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
                  <feColorMatrix
                    in="blur"
                    mode="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
                    result="goo"
                  />
                </filter>
              </defs>

              <g filter="url(#gooeyPour)">
                <path
                  d="M14,2 Q28,76 44,160"
                  fill="none"
                  stroke="url(#bissaraGoldStream)"
                  strokeWidth={isPourBoosted ? '14' : '10'}
                  strokeLinecap="round"
                />
                <circle
                  cx="22"
                  cy="24"
                  r="5.5"
                  fill="#F3CA62"
                  className="bissara-drop"
                />
                <circle
                  cx="31"
                  cy="16"
                  r="4.5"
                  fill="#C4CE3D"
                  className="bissara-drop"
                  style={{ animationDelay: '0.35s' }}
                />
                <circle
                  cx="38"
                  cy="10"
                  r="5"
                  fill="#E0A422"
                  className="bissara-drop"
                  style={{ animationDelay: '0.68s' }}
                />
              </g>
            </svg>

            <div className="bissara-pour-stream absolute top-1 left-[28%] h-[88%] w-2.5 rotate-[-14deg] rounded-full opacity-90 mix-blend-screen" />
            <div className="mouth-splash-pulse absolute right-[24%] bottom-[2%] h-6 w-6 rounded-full bg-[#F3CA62]/65 blur-md mix-blend-screen" />
          </div>
        </div>
      </div>

      {/* Subtle bottom contrast scrim only for crisp Arabic headline readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-64 bg-gradient-to-t from-[#100803] via-[#100803]/70 to-transparent"
      />

      {/* Cinematic Intro Curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[#100904]"
      />

      {/* Foreground Content + Live Synchronized 3D Flipping Jabaniya Widget */}
      <div className="relative z-40 mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
        {/* Brand & Story Reveal */}
        <div ref={logoRevealRef} className="max-w-2xl text-right">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#F3CA62]">
            <Flame className="h-3.5 w-3.5 text-[#E0A422]" />
            <span>مطبخ بصارة التراثي</span>
            <span aria-hidden="true">·</span>
            <span>
              {isSpeaking ? '«أرا يوسف تالخشة!»' : scenePhaseLabel}
            </span>
          </div>

          <h1
            className="font-display-ar text-4xl leading-[1.14] font-bold text-[#FBF5E8] sm:text-5xl md:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            <span className="font-brand-latin block text-lg font-bold tracking-[0.22em] text-[#E0A422] sm:text-xl">
              {RESTAURANT_CONFIG.brandLatin}
            </span>
            {RESTAURANT_CONFIG.tagline}
          </h1>

          <p className="mt-3 max-w-xl text-sm font-medium text-[#F4EAD3]/90 sm:text-lg">
            {RESTAURANT_CONFIG.secondarySlogan} — من طنجرة الفخار مباشرة إلى
            الجبانية السخونة بزيت العود الحرة والكمون البلدي.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl bg-[#C2592B] px-6 py-3 text-sm font-bold text-[#FBF5E8] shadow-[0_10px_28px_rgba(194,89,43,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9B421B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A422] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>طلب دابا</span>
            </button>

            <button
              type="button"
              onClick={onOpenMenu}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#F4EAD3]/35 bg-[#2A1C11]/80 px-5 py-3 text-sm font-semibold text-[#FBF5E8] backdrop-blur-sm transition-colors hover:border-[#E0A422] hover:text-[#F3CA62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A422] whitespace-nowrap shrink-0"
            >
              <span>اكتشف المينيو</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Left Column: Live 3D Flipping Jabaniya Simulator + Cinema Sound / Replay Controls */}
        <div className="flex flex-col items-start gap-3 lg:items-end">
          {/* Interactive 3D Jabaniya Flipping Monitor */}
          <div
            ref={widget3dRef}
            className="hidden w-56 overflow-hidden rounded-2xl border border-[#E0A422]/35 bg-[#191008]/78 p-3 shadow-2xl backdrop-blur-md md:block"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#F3CA62]">
              <span>حركة الجبانية (3D)</span>
              <button
                type="button"
                onClick={handleToggle3DBowlFlip}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#C2592B] px-2.5 py-1 text-[11px] text-[#FBF5E8] transition-colors hover:bg-[#9B421B]"
              >
                <RotateCw className="h-3 w-3" />
                <span>{bowlInverted ? 'رجّع' : 'اقلب وصبّ'}</span>
              </button>
            </div>
            <div className="mt-1.5 h-40 w-full">
              <canvas
                ref={bowlCanvasRef}
                aria-label="محاكاة ثلاثية الأبعاد لقلب الجبانية وصب البصارة"
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Control Strip */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggle3DBowlFlip}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-[#E0A422]/45 bg-[#C2592B]/85 px-4 py-2 text-xs font-bold text-[#FBF5E8] backdrop-blur-md transition-colors hover:bg-[#C2592B] md:hidden whitespace-nowrap shrink-0"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>{bowlInverted ? 'رجّع الجبانية' : 'اقلب وصبّ البصارة'}</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-white/20 bg-[#1D130A]/85 px-4 py-2 text-xs font-semibold text-[#FBF5E8] backdrop-blur-md transition-colors hover:border-[#E0A422] hover:text-[#F3CA62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A422] whitespace-nowrap shrink-0"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[#E0A422]" />
                  <span>كتم الصوت</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-[#F4EAD3]/80" />
                  <span>صوت: أرا يوسف تالخشة</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReplayScene}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-white/20 bg-[#1D130A]/85 px-4 py-2 text-xs font-semibold text-[#FBF5E8] backdrop-blur-md transition-colors hover:border-[#E0A422] hover:text-[#F3CA62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A422] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>إعادة المشهد</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
