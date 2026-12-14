import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export const HeroScene3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Fallback safely if WebGL is unavailable
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x08090d, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08090d, 0.042);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 140);
    camera.position.set(0, 2.2, 16);

    // Atmospheric Lights
    const ambientLight = new THREE.AmbientLight(0x6b7cff, 0.45);
    scene.add(ambientLight);

    const limeLight = new THREE.PointLight(0xa6ff4d, 4.5, 45);
    limeLight.position.set(8, 6, 8);
    scene.add(limeLight);

    const blueLight = new THREE.PointLight(0x6b7cff, 5.2, 55);
    blueLight.position.set(-10, 4, -4);
    scene.add(blueLight);

    // Ground Tactical Grid
    const grid = new THREE.GridHelper(90, 45, 0x6b7cff, 0x1a2033);
    grid.position.y = -4.5;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.28;
    }
    scene.add(grid);

    // Distant Brutalist Monoliths
    const monolithGroup = new THREE.Group();
    const monolithGeo = new THREE.BoxGeometry(1, 1, 1);
    const monolithMat = new THREE.MeshStandardMaterial({
      color: 0x10131b,
      roughness: 0.55,
      metalness: 0.75,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x6b7cff,
      transparent: true,
      opacity: 0.28,
    });

    const monolithSpecs = [
      { x: -11, y: 1.5, z: -12, sx: 2.2, sy: 14, sz: 2.2 },
      { x: 10, y: 2.8, z: -14, sx: 2.8, sy: 18, sz: 2.6 },
      { x: -5, y: 0.5, z: -22, sx: 3.4, sy: 22, sz: 3.4 },
      { x: 16, y: 0, z: -20, sx: 2.0, sy: 13, sz: 2.0 },
      { x: -17, y: 1, z: -18, sx: 2.5, sy: 16, sz: 2.5 },
      { x: 3.5, y: 3.2, z: -28, sx: 4.5, sy: 24, sz: 4.5 },
    ];

    monolithSpecs.forEach((spec) => {
      const mesh = new THREE.Mesh(monolithGeo, monolithMat);
      mesh.position.set(spec.x, spec.y, spec.z);
      mesh.scale.set(spec.sx, spec.sy, spec.sz);

      const edges = new THREE.EdgesGeometry(monolithGeo);
      const wire = new THREE.LineSegments(edges, edgeMat);
      mesh.add(wire);
      monolithGroup.add(mesh);
    });
    scene.add(monolithGroup);

    // Central Floating Orbital Artifact
    const coreGroup = new THREE.Group();
    coreGroup.position.set(4.5, 0.8, -2);

    const icosaGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const icosaWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(icosaGeo),
      new THREE.LineBasicMaterial({ color: 0xa6ff4d, transparent: true, opacity: 0.55 })
    );
    coreGroup.add(icosaWire);

    const ringGeo = new THREE.TorusGeometry(3.1, 0.025, 16, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x6b7cff,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI * 0.35;
    ring1.rotation.y = Math.PI * 0.15;
    coreGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.8, 0.015, 12, 90),
      new THREE.MeshBasicMaterial({ color: 0xa6ff4d, transparent: true, opacity: 0.25 })
    );
    ring2.rotation.x = -Math.PI * 0.28;
    coreGroup.add(ring2);

    scene.add(coreGroup);

    // Floating Atmospheric Particles
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const limeColor = new THREE.Color(0xa6ff4d);
    const blueColor = new THREE.Color(0x6b7cff);
    const whiteColor = new THREE.Color(0xf4f4f4);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = (Math.random() - 0.35) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40 - 4;

      const pick = Math.random();
      const c = pick < 0.25 ? limeColor : pick < 0.65 ? blueColor : whiteColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer & Scroll Parallax
    let pointerX = 0;
    let pointerY = 0;
    let scrollOffset = 0;

    const onPointerMove = (e: MouseEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollOffset = Math.min(window.scrollY / window.innerHeight, 1.5);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        coreGroup.rotation.y = elapsed * 0.22;
        icosaWire.rotation.x = elapsed * 0.15;
        ring1.rotation.z = elapsed * 0.18;
        ring2.rotation.y = -elapsed * 0.14;
        particles.rotation.y = elapsed * 0.025;
        particles.position.y = Math.sin(elapsed * 0.4) * 0.25;
      }

      const targetCamX = pointerX * 1.4;
      const targetCamY = 2.2 - pointerY * 0.7 - scrollOffset * 1.6;
      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.lookAt(1.5, 0.5 - scrollOffset * 0.8, -6);

      renderer?.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      monolithGeo.dispose();
      monolithMat.dispose();
      edgeMat.dispose();
      icosaGeo.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full overflow-hidden"
      aria-hidden="true"
    />
  );
};
