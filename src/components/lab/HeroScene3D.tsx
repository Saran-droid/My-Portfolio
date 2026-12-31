'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.4);

    // Master sculpture group
    const root = new THREE.Group();
    scene.add(root);

    const INK = 0x141413;
    const VERMILION = 0xd9381e;

    // 1. Central architectural orchestrator core (wireframe + faint solid inner shell)
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeo),
      new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.72 })
    );
    root.add(coreWire);

    const innerSolidGeo = new THREE.OctahedronGeometry(0.5, 0);
    const innerSolid = new THREE.Mesh(
      innerSolidGeo,
      new THREE.MeshBasicMaterial({ color: VERMILION, transparent: true, opacity: 0.92 })
    );
    root.add(innerSolid);

    const innerHaloGeo = new THREE.OctahedronGeometry(0.68, 0);
    const innerHalo = new THREE.LineSegments(
      new THREE.EdgesGeometry(innerHaloGeo),
      new THREE.LineBasicMaterial({ color: VERMILION, transparent: true, opacity: 0.45 })
    );
    root.add(innerHalo);

    // 2. Outer drafting rings (precision gyroscope feel)
    const makeRing = (radius: number, tiltX: number, tiltZ: number, opacity: number, color = INK) => {
      const pts: THREE.Vector3[] = [];
      const segments = 128;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity })
      );
      line.rotation.x = tiltX;
      line.rotation.z = tiltZ;
      return line;
    };

    const ringA = makeRing(1.95, Math.PI * 0.36, 0.2, 0.28);
    const ringB = makeRing(2.25, -Math.PI * 0.28, -0.5, 0.16);
    const ringC = makeRing(1.48, Math.PI * 0.5, 0.0, 0.32, VERMILION);
    root.add(ringA, ringB, ringC);

    // 3. Orbiting Agent / Tool Nodes + connecting vectors + traveling vermilion pulses
    const nodeConfigs = [
      { radius: 1.95, speed: 0.32, phase: 0.0, tiltX: Math.PI * 0.36, tiltZ: 0.2, size: 0.11 },
      { radius: 1.95, speed: 0.32, phase: Math.PI * 0.68, tiltX: Math.PI * 0.36, tiltZ: 0.2, size: 0.09 },
      { radius: 1.95, speed: 0.32, phase: Math.PI * 1.35, tiltX: Math.PI * 0.36, tiltZ: 0.2, size: 0.12 },
      { radius: 2.25, speed: -0.22, phase: 0.5, tiltX: -Math.PI * 0.28, tiltZ: -0.5, size: 0.095 },
      { radius: 2.25, speed: -0.22, phase: 2.6, tiltX: -Math.PI * 0.28, tiltZ: -0.5, size: 0.085 },
      { radius: 1.48, speed: 0.44, phase: 1.1, tiltX: Math.PI * 0.5, tiltZ: 0.0, size: 0.075 },
    ];

    const nodeGeo = new THREE.OctahedronGeometry(1, 0);
    const pulseGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const edgeMat = new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.22 });
    const pulseMat = new THREE.MeshBasicMaterial({ color: VERMILION });

    const orbiters = nodeConfigs.map((cfg, i) => {
      const mesh = new THREE.Mesh(
        nodeGeo,
        new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? VERMILION : INK })
      );
      mesh.scale.setScalar(cfg.size);

      // Edge connecting node -> center core
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, 0),
      ]);
      const line = new THREE.Line(lineGeo, edgeMat);

      // Traveling packet dot
      const pulse = new THREE.Mesh(pulseGeo, pulseMat);

      const euler = new THREE.Euler(cfg.tiltX, 0, cfg.tiltZ);
      root.add(mesh, line, pulse);
      return { cfg, mesh, line, lineGeo, pulse, euler, pos: new THREE.Vector3() };
    });

    // 4. Subtle embedding point cloud halo
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.6 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const cloud = new THREE.Points(
      cloudGeo,
      new THREE.PointsMaterial({ color: INK, size: 0.025, transparent: true, opacity: 0.35 })
    );
    root.add(cloud);

    // Interactive pointer + drag inertia
    let targetRotX = 0.16;
    let targetRotY = -0.3;
    let dragVelX = 0;
    let dragVelY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let scrollTilt = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        dragVelY = dx * 0.008;
        dragVelX = dy * 0.008;
        targetRotY += dragVelY;
        targetRotX += dragVelX;
      } else {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        targetRotY = -0.2 + nx * 0.7;
        targetRotX = 0.14 + ny * 0.45;
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onScroll = () => {
      const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
      scrollTilt = progress * 1.1;
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('scroll', onScroll, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        dragVelX *= 0.94;
        dragVelY *= 0.94;
      }

      const spin = prefersReduced ? 0 : t * 0.18;
      root.rotation.y += (targetRotY + spin + scrollTilt * 0.65 - root.rotation.y) * 0.05 + dragVelY;
      root.rotation.x += (targetRotX + scrollTilt * 0.28 - root.rotation.x) * 0.05 + dragVelX;

      // Subtle breathing core
      const breath = 1 + Math.sin(t * 2.1) * 0.05;
      innerSolid.scale.setScalar(breath);
      innerSolid.rotation.y = -t * 0.7;
      innerSolid.rotation.x = t * 0.45;
      innerHalo.rotation.y = t * 0.35;
      coreWire.rotation.y = t * 0.12;
      cloud.rotation.y = -t * 0.05;

      // Update orbiting nodes, connectors, and traveling pulses
      orbiters.forEach((orb, idx) => {
        const angle = orb.cfg.phase + (prefersReduced ? 0 : t * orb.cfg.speed);
        orb.pos.set(Math.cos(angle) * orb.cfg.radius, Math.sin(angle) * orb.cfg.radius, 0);
        orb.pos.applyEuler(orb.euler);
        orb.mesh.position.copy(orb.pos);
        orb.mesh.rotation.x = t * 0.9 + idx;
        orb.mesh.rotation.y = t * 0.7;

        const attr = orb.lineGeo.getAttribute('position') as THREE.BufferAttribute;
        attr.setXYZ(1, orb.pos.x, orb.pos.y, orb.pos.z);
        attr.needsUpdate = true;

        const u = ((t * 0.55 + idx * 0.19) % 1);
        const travel = idx % 2 === 0 ? u : 1 - u;
        orb.pulse.position.set(
          orb.pos.x * travel,
          orb.pos.y * travel,
          orb.pos.z * travel
        );
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      if (el.parentNode === container) container.removeChild(el);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-native-cursor="true"
      className="relative h-[340px] w-full cursor-grab select-none active:cursor-grabbing sm:h-[420px] lg:h-[540px]"
      aria-label="Interactive 3D agent constellation sculpture"
    />
  );
}
