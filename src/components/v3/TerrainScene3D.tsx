'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type SceneMode = 'wave' | 'terrain' | 'tunnel';

export function TerrainScene3D({ mode }: { mode: SceneMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<SceneMode>(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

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

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080b12, 0.055);
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 4.2, 11.5);
    camera.lookAt(0, -0.5, 0);

    const LIME = 0xb8ff2c;
    const CYAN = 0x38bdf8;

    // ── MODE 1: Flowing Wireframe Wave Mesh ──────────────────────────
    const waveGroup = new THREE.Group();
    const planeGeo = new THREE.PlaneGeometry(34, 24, 52, 36);
    planeGeo.rotateX(-Math.PI / 2);
    const waveBaseY = new Float32Array(planeGeo.attributes.position.count);
    const waveMat = new THREE.MeshBasicMaterial({
      color: CYAN,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const waveMesh = new THREE.Mesh(planeGeo, waveMat);
    waveMesh.position.y = -1.6;
    waveGroup.add(waveMesh);

    const wavePoints = new THREE.Points(
      planeGeo,
      new THREE.PointsMaterial({
        color: LIME,
        size: 0.09,
        transparent: true,
        opacity: 0.85,
      })
    );
    wavePoints.position.y = -1.58;
    waveGroup.add(wavePoints);
    scene.add(waveGroup);

    // ── MODE 2: Topographic Vector Point Terrain ─────────────────────
    const terrainGroup = new THREE.Group();
    const cols = 64;
    const rows = 44;
    const tPositions = new Float32Array(cols * rows * 3);
    const tColors = new Float32Array(cols * rows * 3);
    const cLow = new THREE.Color(0x1f3a5f);
    const cHigh = new THREE.Color(LIME);
    const tempCol = new THREE.Color();

    let ptr = 0;
    for (let z = 0; z < rows; z++) {
      for (let x = 0; x < cols; x++) {
        tPositions[ptr * 3] = (x - cols / 2) * 0.56;
        tPositions[ptr * 3 + 1] = -2.2;
        tPositions[ptr * 3 + 2] = (z - rows / 2) * 0.56;
        cLow.toArray(tColors, ptr * 3);
        ptr++;
      }
    }
    const tGeo = new THREE.BufferGeometry();
    tGeo.setAttribute('position', new THREE.BufferAttribute(tPositions, 3));
    tGeo.setAttribute('color', new THREE.BufferAttribute(tColors, 3));
    const tMat = new THREE.PointsMaterial({
      size: 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
    });
    terrainGroup.add(new THREE.Points(tGeo, tMat));
    scene.add(terrainGroup);

    // ── MODE 3: Perspective Routing Ring Tunnel ──────────────────────
    const tunnelGroup = new THREE.Group();
    const ringCount = 22;
    const rings: THREE.LineLoop[] = [];
    for (let i = 0; i < ringCount; i++) {
      const segs = i % 3 === 0 ? 6 : 48;
      const pts: THREE.Vector3[] = [];
      const rad = 4.6;
      for (let s = 0; s < segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rad, Math.sin(a) * rad, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const loop = new THREE.LineLoop(
        geo,
        new THREE.LineBasicMaterial({
          color: i % 4 === 0 ? LIME : CYAN,
          transparent: true,
          opacity: i % 4 === 0 ? 0.55 : 0.25,
        })
      );
      loop.position.z = -i * 1.9 + 6;
      rings.push(loop);
      tunnelGroup.add(loop);
    }
    scene.add(tunnelGroup);

    // Suppress unused variable warning for waveBaseY (kept clear for readability)
    void waveBaseY;

    // Pointer parallax
    let targetMX = 0;
    let targetMY = 0;
    let mx = 0;
    let my = 0;
    const onMove = (e: MouseEvent) => {
      targetMX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const clock = new THREE.Clock();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = prefersReduced ? 0 : clock.getElapsedTime();

      mx += (targetMX - mx) * 0.04;
      my += (targetMY - my) * 0.04;

      const cur = modeRef.current;
      waveGroup.visible = cur === 'wave';
      terrainGroup.visible = cur === 'terrain';
      tunnelGroup.visible = cur === 'tunnel';

      if (cur === 'wave') {
        camera.position.set(mx * 1.4, 4.3 - my * 0.7, 11.2);
        camera.lookAt(0, -0.8, 0);
        const pos = planeGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const z = pos.getZ(i);
          const dx = x - mx * 8;
          const dz = z - my * 6;
          const dist = Math.sqrt(dx * dx + dz * dz);
          const ripple = Math.sin(dist * 0.65 - t * 2.2) * Math.exp(-dist * 0.14) * 1.35;
          const y =
            Math.sin(x * 0.34 + t * 0.9) * 0.62 +
            Math.cos(z * 0.42 + t * 0.75) * 0.48 +
            ripple;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
      } else if (cur === 'terrain') {
        camera.position.set(mx * 2.4, 5.2 - my * 0.9, 13.5);
        camera.lookAt(0, -0.4, 0);
        const pos = tGeo.attributes.position as THREE.BufferAttribute;
        const col = tGeo.attributes.color as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const z = pos.getZ(i);
          const ridge =
            Math.sin(x * 0.28 + t * 0.6) * Math.cos(z * 0.28 - t * 0.45) * 1.7 +
            Math.sin(Math.hypot(x - mx * 7, z - my * 5) * 0.5 - t * 1.5) * 0.95;
          pos.setY(i, ridge - 1.2);
          const norm = Math.max(0, Math.min(1, (ridge + 1.8) / 3.6));
          tempCol.copy(cLow).lerp(cHigh, norm * norm);
          col.setXYZ(i, tempCol.r, tempCol.g, tempCol.b);
        }
        pos.needsUpdate = true;
        col.needsUpdate = true;
      } else {
        camera.position.set(mx * 1.1, -my * 0.9, 8.5);
        camera.lookAt(0, 0, -10);
        rings.forEach((ring, i) => {
          ring.position.z += 0.085;
          if (ring.position.z > 8) ring.position.z -= ringCount * 1.9;
          ring.rotation.z = t * 0.14 * (i % 2 === 0 ? 1 : -1) + i * 0.12;
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('mousemove', onMove);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />;
}
