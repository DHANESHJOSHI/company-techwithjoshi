"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  buildAcademyLabModel,
  buildAiWorkstation,
  buildCreativeStudioModel,
  buildTalentHubModel,
  disposeObject3D,
} from "@/lib/models3d";

interface Scene3DEcosystemProps {
  verticalId?: string;
  accentHex?: string;
}

export default function Scene3DEcosystem({
  verticalId = "it-consulting",
  accentHex = "#00C2FF",
}: Scene3DEcosystemProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const width = container.clientWidth || 440;
      const height = container.clientHeight || 400;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(3.2, 1.9, 5.2);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.4;

      const ambient = new THREE.AmbientLight(0xffffff, 0.55);
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
      keyLight.position.set(4, 6, 5);
      const rimLight = new THREE.PointLight(new THREE.Color(accentHex), 2.5, 18);
      rimLight.position.set(-4, 3, -3);
      scene.add(ambient, keyLight, rimLight);

      let model: THREE.Group;
      if (verticalId === "branding-studio") {
        model = buildCreativeStudioModel(false);
      } else if (verticalId === "skill-training") {
        model = buildAcademyLabModel(false);
      } else if (verticalId === "placement-recruitment") {
        model = buildTalentHubModel(false);
      } else {
        model = buildAiWorkstation(false);
      }
      model.scale.setScalar(0.88);
      scene.add(model);

      const startTime = performance.now();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = (performance.now() - startTime) * 0.001;
        model.position.y = Math.sin(t * 1.15) * 0.05;
        controls.update();
        renderer?.render(scene, camera);
      };
      animate();

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 440;
        const h = container.clientHeight || 400;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);
        controls.dispose();
        envTex.dispose();
        pmrem.dispose();
        disposeObject3D(model);
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, [verticalId, accentHex]);

  return (
    <div
      ref={mountRef}
      title="Drag to rotate 3D vertical model"
      style={{
        width: "100%",
        maxWidth: "480px",
        height: "390px",
        cursor: "grab",
        position: "relative",
      }}
    />
  );
}
