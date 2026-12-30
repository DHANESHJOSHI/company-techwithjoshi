"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene3DHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const scene = new THREE.Scene();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 7.2);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Group for interactive pointer parallax
      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Outer wireframe geodesic sphere
      const outerGeo = new THREE.IcosahedronGeometry(2.1, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: 0x00c2ff,
        wireframe: true,
        transparent: true,
        opacity: 0.24,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      rootGroup.add(outerMesh);

      // Inner faceted polyhedron core
      const innerGeo = new THREE.OctahedronGeometry(1.15, 0);
      const innerMat = new THREE.MeshStandardMaterial({
        color: 0x00f2fe,
        emissive: 0x006699,
        emissiveIntensity: 0.55,
        metalness: 0.75,
        roughness: 0.22,
        transparent: true,
        opacity: 0.42,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      rootGroup.add(innerMesh);

      // Orbital ring 1
      const ring1Geo = new THREE.TorusGeometry(2.85, 0.016, 12, 96);
      const ring1Mat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.35,
      });
      const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
      ring1.rotation.x = Math.PI * 0.36;
      ring1.rotation.y = Math.PI * 0.15;
      rootGroup.add(ring1);

      // Orbital ring 2
      const ring2Geo = new THREE.TorusGeometry(3.35, 0.012, 12, 96);
      const ring2Mat = new THREE.MeshBasicMaterial({
        color: 0x00f2fe,
        transparent: true,
        opacity: 0.2,
      });
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
      ring2.rotation.x = -Math.PI * 0.28;
      ring2.rotation.y = -Math.PI * 0.22;
      rootGroup.add(ring2);

      // Floating particle constellation
      const particleCount = 160;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const radius = 2.4 + Math.random() * 4.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0x7dd3fc,
        size: 0.045,
        transparent: true,
        opacity: 0.72,
      });
      const particles = new THREE.Points(pGeo, pMat);
      rootGroup.add(particles);

      // Lighting
      const ambient = new THREE.AmbientLight(0xffffff, 0.7);
      const pointLight = new THREE.PointLight(0x00f2fe, 2.2, 20);
      pointLight.position.set(4, 3, 5);
      scene.add(ambient, pointLight);

      let targetX = 0;
      let targetY = 0;

      const onPointerMove = (e: PointerEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = -(e.clientY / window.innerHeight) * 2 + 1;
        targetX = nx * 0.35;
        targetY = ny * 0.25;
      };

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("resize", onResize);

      const startTime = performance.now();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = (performance.now() - startTime) * 0.001;

        outerMesh.rotation.y = t * 0.14;
        outerMesh.rotation.x = t * 0.08;
        innerMesh.rotation.y = -t * 0.28;
        innerMesh.rotation.z = t * 0.18;
        ring1.rotation.z = t * 0.12;
        ring2.rotation.z = -t * 0.09;
        particles.rotation.y = t * 0.03;

        rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.04;
        rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.04;

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        outerGeo.dispose();
        outerMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        ring1Geo.dispose();
        ring1Mat.dispose();
        ring2Geo.dispose();
        ring2Mat.dispose();
        pGeo.dispose();
        pMat.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      // Graceful fallback if WebGL is unavailable in headless environments
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
      }}
    />
  );
}
