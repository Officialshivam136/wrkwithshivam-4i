'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ShotKeyframe {
  scroll: number;
  camPos: [number, number, number];
  lookAt: [number, number, number];
  sculpturePos: [number, number, number];
  sculptureScale: number;
  keyColor: string;
  rimColor: string;
  accentColor: string;
}

// Camera + lighting keyframes inspired by @genz.webdeveloper's scroll-directed 3D cinema chapters.
const SHOTS: ShotKeyframe[] = [
  {
    scroll: 0.0,
    camPos: [0.6, 0.35, 7.6],
    lookAt: [-0.8, 0.1, 0],
    sculpturePos: [2.4, 0.15, -0.4],
    sculptureScale: 1.0,
    keyColor: '#ffcf7a', // Sunrise gold
    rimColor: '#7ba4d9', // Cool steel sky
    accentColor: '#e9b93a',
  },
  {
    scroll: 0.2,
    camPos: [-2.4, 1.8, 8.2],
    lookAt: [0.6, -0.1, 0],
    sculpturePos: [-2.8, -0.25, -1.8],
    sculptureScale: 0.88,
    keyColor: '#f5a642', // Golden hour amber
    rimColor: '#e8795f', // Warm dusk coral
    accentColor: '#ffcf7a',
  },
  {
    scroll: 0.42,
    camPos: [3.2, -0.4, 7.4],
    lookAt: [-0.4, 0.2, -0.5],
    sculpturePos: [2.6, 0.5, -1.2],
    sculptureScale: 0.92,
    keyColor: '#5eead4', // Studio cyan key
    rimColor: '#60a5fa', // Electric cobalt
    accentColor: '#38bdf8',
  },
  {
    scroll: 0.65,
    camPos: [-1.2, 2.6, 9.2],
    lookAt: [0, 0, -0.6],
    sculpturePos: [0, 0.1, -2.5],
    sculptureScale: 1.12,
    keyColor: '#e9b93a', // Architectural gold
    rimColor: '#f3efe7', // Warm bone fill
    accentColor: '#ffcf7a',
  },
  {
    scroll: 0.84,
    camPos: [2.8, 0.9, 6.8],
    lookAt: [-0.3, 0, 0],
    sculpturePos: [-2.4, 0.2, -1.4],
    sculptureScale: 0.86,
    keyColor: '#818cf8', // Night indigo rim
    rimColor: '#ffcf7a', // Cinema gold counter-key
    accentColor: '#c084fc',
  },
  {
    scroll: 1.0,
    camPos: [0, 1.1, 8.8],
    lookAt: [0, 0.1, -1.0],
    sculpturePos: [0, 0.55, -1.8],
    sculptureScale: 1.06,
    keyColor: '#ffcf7a', // Soundstage horizon gold
    rimColor: '#34d399', // Subtle emerald rim
    accentColor: '#e9b93a',
  },
];

function sampleShot(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  let i = 0;
  while (i < SHOTS.length - 2 && clamped > SHOTS[i + 1].scroll) i++;
  const a = SHOTS[i];
  const b = SHOTS[i + 1];
  const span = Math.max(0.0001, b.scroll - a.scroll);
  const raw = Math.max(0, Math.min(1, (clamped - a.scroll) / span));
  // Smoothstep easing
  const t = raw * raw * (3 - 2 * raw);

  const lerp = (x: number, y: number) => x + (y - x) * t;
  const lerpVec = (v1: [number, number, number], v2: [number, number, number]): [number, number, number] => [
    lerp(v1[0], v2[0]),
    lerp(v1[1], v2[1]),
    lerp(v1[2], v2[2]),
  ];

  return {
    camPos: lerpVec(a.camPos, b.camPos),
    lookAt: lerpVec(a.lookAt, b.lookAt),
    sculpturePos: lerpVec(a.sculpturePos, b.sculpturePos),
    sculptureScale: lerp(a.sculptureScale, b.sculptureScale),
    keyColor: new THREE.Color(a.keyColor).lerp(new THREE.Color(b.keyColor), t),
    rimColor: new THREE.Color(a.rimColor).lerp(new THREE.Color(b.rimColor), t),
    accentColor: new THREE.Color(a.accentColor).lerp(new THREE.Color(b.accentColor), t),
  };
}

/**
 * Real-time Three.js WebGL 3D studio scene fixed behind the portfolio.
 * Builds a Blender-inspired obsidian + brushed-gold sculpture rig, orbiting gyro rings,
 * floating metallic polyhedra, studio grid horizon, and scroll-driven camera/lighting choreography.
 */
export function SceneCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2('#05060a', 0.048);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      80
    );
    camera.position.set(0.6, 0.35, 7.6);

    // ── Studio Lighting Rig (Blender 3-point + subtle hemisphere) ──
    const hemi = new THREE.HemisphereLight('#f3efe7', '#10121a', 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#ffcf7a', 2.8);
    keyLight.position.set(6, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#7ba4d9', 2.1);
    rimLight.position.set(-7, 3, -5);
    scene.add(rimLight);

    const pointGlow = new THREE.PointLight('#e9b93a', 3.4, 18, 1.6);
    pointGlow.position.set(2.5, 1.2, 3.2);
    scene.add(pointGlow);

    // ── Procedural Hero Sculpture Group ("The Monolith Core") ──
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    // Main sculpted obsidian torus-knot (Blender clearcoat feel)
    const knotGeo = new THREE.TorusKnotGeometry(1.12, 0.34, 160, 28, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#131620'),
      metalness: 0.88,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: new THREE.Color('#1a1408'),
      emissiveIntensity: 0.35,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    heroGroup.add(knotMesh);

    // Inner warm luminous glass core
    const coreGeo = new THREE.IcosahedronGeometry(0.62, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffcf7a'),
      emissive: new THREE.Color('#e9b93a'),
      emissiveIntensity: 0.85,
      metalness: 0.4,
      roughness: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.68,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    heroGroup.add(coreMesh);

    // Outer geodesic architectural cage
    const cageGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f3efe7'),
      wireframe: true,
      transparent: true,
      opacity: 0.085,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    heroGroup.add(cageMesh);

    // 3 Brushed-gold gyroscope orbital rings
    const ringMatPrimary = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffcf7a'),
      metalness: 0.96,
      roughness: 0.22,
      emissive: new THREE.Color('#5a3d0a'),
      emissiveIntensity: 0.25,
    });
    const ringMatSecondary = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#9db4d8'),
      metalness: 0.92,
      roughness: 0.28,
      transparent: true,
      opacity: 0.72,
    });

    const ring1Geo = new THREE.TorusGeometry(2.38, 0.022, 16, 120);
    const ring1 = new THREE.Mesh(ring1Geo, ringMatPrimary);
    ring1.rotation.set(Math.PI * 0.38, 0.25, 0);
    heroGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.75, 0.014, 16, 120);
    const ring2 = new THREE.Mesh(ring2Geo, ringMatSecondary);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.4, 0.2);
    heroGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(1.9, 0.012, 12, 96);
    const ring3 = new THREE.Mesh(ring3Geo, ringMatPrimary);
    ring3.rotation.set(Math.PI * 0.5, 0.5, 0);
    heroGroup.add(ring3);

    // Orbiting metallic prisms / satellite nodes
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; yAmp: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const sat = new THREE.Mesh(satGeo, i % 2 === 0 ? ringMatPrimary : ringMatSecondary);
      const radius = 2.4 + (i % 3) * 0.55;
      const speed = (0.35 + (i % 4) * 0.14) * (i % 2 === 0 ? 1 : -1);
      const phase = (i / 8) * Math.PI * 2;
      const yAmp = 0.65 + (i % 3) * 0.32;
      heroGroup.add(sat);
      satellites.push({ mesh: sat, radius, speed, phase, yAmp });
    }

    // ── Studio Architectural Floor Grid ──
    const gridHelper = new THREE.GridHelper(44, 44, '#e9b93a', '#2c3140');
    gridHelper.position.y = -3.4;
    const gridMats = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material];
    gridMats.forEach((m, idx) => {
      m.transparent = true;
      m.opacity = idx === 0 ? 0.22 : 0.14;
      m.depthWrite = false;
    });
    scene.add(gridHelper);

    // ── Floating Cinematic Dust / Starfield Particles ──
    const particleCount = 460;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cGold = new THREE.Color('#ffcf7a');
    const cCream = new THREE.Color('#f3efe7');
    const cCyan = new THREE.Color('#7ba4d9');
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 3;
      const pick = i % 5 === 0 ? cGold : i % 3 === 0 ? cCyan : cCream;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // ── Theme synchronization (dark cinema vs light studio clay) ──
    const applyTheme = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        fog.color.set('#efe9de');
        fog.density = 0.036;
        hemi.intensity = 1.15;
        knotMat.color.set('#2c2823');
        knotMat.roughness = 0.28;
        knotMat.emissive.set('#1f1508');
        knotMat.emissiveIntensity = 0.08;
        cageMat.color.set('#1b1915');
        cageMat.opacity = 0.09;
        dustMat.blending = THREE.NormalBlending;
        dustMat.opacity = 0.35;
        gridMats.forEach((m, idx) => {
          m.opacity = idx === 0 ? 0.18 : 0.08;
        });
      } else {
        fog.color.set('#05060a');
        fog.density = 0.048;
        hemi.intensity = 0.55;
        knotMat.color.set('#131620');
        knotMat.roughness = 0.16;
        knotMat.emissive.set('#1a1408');
        knotMat.emissiveIntensity = 0.35;
        cageMat.color.set('#f3efe7');
        cageMat.opacity = 0.085;
        dustMat.blending = THREE.AdditiveBlending;
        dustMat.opacity = 0.72;
        gridMats.forEach((m, idx) => {
          m.opacity = idx === 0 ? 0.22 : 0.14;
        });
      }
    };
    applyTheme();

    const themeObs = new MutationObserver(applyTheme);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // ── Scroll & Pointer State ──
    let targetScroll = 0;
    let currentScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / max));
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    // Responsive adjustment: keep sculpture framed subtly on narrow screens
    const getResponsiveScale = () => (window.innerWidth < 768 ? 0.62 : window.innerWidth < 1100 ? 0.82 : 1);

    const lookVec = new THREE.Vector3();
    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      const lerpFactor = prefersReduced ? 1 : 0.055;
      currentScroll += (targetScroll - currentScroll) * lerpFactor;
      mouseX += (targetMouseX - mouseX) * lerpFactor;
      mouseY += (targetMouseY - mouseY) * lerpFactor;

      const shot = sampleShot(currentScroll);
      const rScale = getResponsiveScale();
      const xOffsetScale = window.innerWidth < 768 ? 0.25 : 1;

      // Smooth camera rig with subtle handheld parallax
      camera.position.set(
        shot.camPos[0] * xOffsetScale + mouseX * 0.55,
        shot.camPos[1] - mouseY * 0.35,
        shot.camPos[2]
      );
      lookVec.set(
        shot.lookAt[0] * xOffsetScale + mouseX * 0.15,
        shot.lookAt[1] - mouseY * 0.12,
        shot.lookAt[2]
      );
      camera.lookAt(lookVec);

      // Sculpture placement + scale
      heroGroup.position.set(
        shot.sculpturePos[0] * xOffsetScale,
        shot.sculpturePos[1] + (prefersReduced ? 0 : Math.sin(elapsed * 0.7) * 0.12),
        shot.sculpturePos[2]
      );
      const s = shot.sculptureScale * rScale;
      heroGroup.scale.setScalar(s);

      // Continuous cinema-rig motion
      if (!prefersReduced) {
        knotMesh.rotation.x = elapsed * 0.16 + currentScroll * Math.PI * 1.4;
        knotMesh.rotation.y = elapsed * 0.24 + currentScroll * Math.PI * 1.8;
        coreMesh.rotation.x = -elapsed * 0.35;
        coreMesh.rotation.y = elapsed * 0.28;
        cageMesh.rotation.y = -elapsed * 0.08 + currentScroll * 0.9;
        cageMesh.rotation.z = elapsed * 0.05;
        ring1.rotation.z = elapsed * 0.28;
        ring2.rotation.x = -Math.PI * 0.28 + Math.sin(elapsed * 0.22) * 0.2;
        ring2.rotation.z = -elapsed * 0.2;
        ring3.rotation.y = elapsed * 0.36;
        dust.rotation.y = elapsed * 0.018 + currentScroll * 0.35;
      }

      satellites.forEach(({ mesh, radius, speed, phase, yAmp }) => {
        const a = phase + (prefersReduced ? 0 : elapsed * speed);
        mesh.position.set(
          Math.cos(a) * radius,
          Math.sin(a * 1.4) * yAmp,
          Math.sin(a) * radius
        );
        mesh.rotation.x = a * 2;
        mesh.rotation.y = a * 1.5;
      });

      // Dynamic chapter lighting morph
      keyLight.color.copy(shot.keyColor);
      rimLight.color.copy(shot.rimColor);
      pointGlow.color.copy(shot.accentColor);
      pointGlow.position.set(
        heroGroup.position.x + Math.sin(elapsed * 0.45) * 1.8,
        heroGroup.position.y + 1.1,
        heroGroup.position.z + 2.6
      );

      // Endless scrolling horizon feel on the grid
      gridHelper.position.z = ((currentScroll * 18) % 2) - 1;

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    // If reduced motion is enabled, still re-render on scroll/theme changes.
    const onReducedScroll = () => {
      if (prefersReduced) renderFrame();
    };
    if (prefersReduced) {
      window.addEventListener('scroll', onReducedScroll, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      themeObs.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', onReducedScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      knotGeo.dispose();
      knotMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ring3Geo.dispose();
      ringMatPrimary.dispose();
      ringMatSecondary.dispose();
      satGeo.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      gridHelper.geometry.dispose();
      gridMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_25%,rgba(233,185,58,0.16),transparent_48%),radial-gradient(ellipse_at_15%_75%,rgba(123,164,217,0.12),transparent_50%)]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-screen w-screen overflow-hidden opacity-90"
    />
  );
}
