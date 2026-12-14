import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Dumbbell3DProps {
  reducedMotionOverride?: 'system' | 'reduce' | 'animate';
}

export function Dumbbell3D({ reducedMotionOverride = 'system' }: Dumbbell3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [systemReduced, setSystemReduced] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setSystemReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setSystemReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const shouldReduceMotion =
    reducedMotionOverride === 'reduce' ||
    (reducedMotionOverride === 'system' && systemReduced);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 220;
    const height = container.clientHeight || 160;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 5.4);
    camera.lookAt(0, 0, 0);

    // Monochrome studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe4e4e7, 1.5);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffffff, 1.2, 12);
    fillLight.position.set(0, 2.5, 3);
    scene.add(fillLight);

    // Sculpted monochrome dumbbell group
    const group = new THREE.Group();
    scene.add(group);

    const brushedSteel = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.82,
      roughness: 0.24,
    });

    const darkCharcoalIron = new THREE.MeshStandardMaterial({
      color: 0x1c1c1f,
      metalness: 0.55,
      roughness: 0.38,
    });

    const satinCollar = new THREE.MeshStandardMaterial({
      color: 0x52525b,
      metalness: 0.78,
      roughness: 0.28,
    });

    // Center bar (knurled shaft)
    const barGeo = new THREE.CylinderGeometry(0.11, 0.11, 2.45, 32);
    barGeo.rotateZ(Math.PI / 2);
    const bar = new THREE.Mesh(barGeo, brushedSteel);
    group.add(bar);

    // Subtle center grip band
    const gripGeo = new THREE.CylinderGeometry(0.125, 0.125, 1.15, 32);
    gripGeo.rotateZ(Math.PI / 2);
    const grip = new THREE.Mesh(gripGeo, satinCollar);
    group.add(grip);

    // Build symmetrical weight stacks on left (-1) and right (+1)
    const plateSpecs = [
      { offset: 0.76, radius: 0.68, thickness: 0.16, mat: darkCharcoalIron },
      { offset: 0.95, radius: 0.58, thickness: 0.14, mat: darkCharcoalIron },
      { offset: 1.11, radius: 0.44, thickness: 0.11, mat: satinCollar },
    ];

    [-1, 1].forEach((side) => {
      // Inner collar ring
      const collarGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.08, 32);
      collarGeo.rotateZ(Math.PI / 2);
      const collar = new THREE.Mesh(collarGeo, brushedSteel);
      collar.position.x = side * 0.63;
      group.add(collar);

      plateSpecs.forEach((spec) => {
        const plateGeo = new THREE.CylinderGeometry(
          spec.radius,
          spec.radius,
          spec.thickness,
          48
        );
        plateGeo.rotateZ(Math.PI / 2);
        const plate = new THREE.Mesh(plateGeo, spec.mat);
        plate.position.x = side * spec.offset;
        group.add(plate);

        // Metallic chamfer rim ring
        const rimGeo = new THREE.TorusGeometry(spec.radius * 0.86, 0.014, 12, 48);
        rimGeo.rotateY(Math.PI / 2);
        const rim = new THREE.Mesh(rimGeo, brushedSteel);
        rim.position.x = side * (spec.offset + spec.thickness * 0.48);
        group.add(rim);
      });

      // End cap bolt
      const capGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 24);
      capGeo.rotateZ(Math.PI / 2);
      const cap = new THREE.Mesh(capGeo, brushedSteel);
      cap.position.x = side * 1.22;
      group.add(cap);
    });

    // Subtle studio tilt
    group.rotation.z = 0.24;
    group.rotation.x = 0.18;
    group.rotation.y = -0.45;

    let frameId = 0;
    const startTime = performance.now();

    const renderScene = (now: number) => {
      if (!shouldReduceMotion) {
        const elapsed = (now - startTime) * 0.001;
        group.rotation.y = -0.45 + elapsed * 0.35;
        group.position.y = Math.sin(elapsed * 1.2) * 0.05;
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(renderScene);
      } else {
        renderer.render(scene, camera);
      }
    };

    if (shouldReduceMotion) {
      renderer.render(scene, camera);
    } else {
      frameId = requestAnimationFrame(renderScene);
    }

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 220;
      const h = container.clientHeight || 160;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      brushedSteel.dispose();
      darkCharcoalIron.dispose();
      satinCollar.dispose();
      renderer.dispose();
    };
  }, [shouldReduceMotion]);

  if (webglUnavailable) {
    return (
      <div
        className="flex h-full w-full items-center justify-center"
        aria-label="Monochrome dumbbell emblem"
      >
        <svg viewBox="0 0 180 90" className="h-28 w-44 text-zinc-900" fill="none">
          <rect x="28" y="20" width="12" height="50" rx="4" fill="currentColor" />
          <rect x="14" y="27" width="10" height="36" rx="3" fill="#52525b" />
          <rect x="44" y="39" width="92" height="12" rx="4" fill="#d4d4d8" />
          <rect x="140" y="20" width="12" height="50" rx="4" fill="currentColor" />
          <rect x="156" y="27" width="10" height="36" rx="3" fill="#52525b" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div
        ref={containerRef}
        className="h-full w-full"
        role="img"
        aria-label="3D monochrome studio dumbbell visual"
      />
    </div>
  );
}
