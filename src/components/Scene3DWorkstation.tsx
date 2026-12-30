"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  buildAiWorkstation,
  buildBlockchainMesh,
  buildDatabaseCluster,
  buildRetroComputerPack,
  buildServerRack,
  disposeObject3D,
  HardwareModelId,
} from "@/lib/models3d";

export type { HardwareModelId };

interface Scene3DWorkstationProps {
  modelId: HardwareModelId;
  autoRotate: boolean;
  wireframe: boolean;
  resetSignal: number;
}

export default function Scene3DWorkstation({
  modelId,
  autoRotate,
  wireframe,
  resetSignal,
}: Scene3DWorkstationProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    if (resetSignal > 0 && cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(3.4, 2.1, 5.1);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [resetSignal]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const width = container.clientWidth || 640;
      const height = container.clientHeight || 460;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(3.4, 2.1, 5.1);
      cameraRef.current = camera;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.minDistance = 3.2;
      controls.maxDistance = 9.5;
      controls.maxPolarAngle = Math.PI * 0.54;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 1.3;
      controlsRef.current = controls;

      const ambient = new THREE.AmbientLight(0xffffff, 0.55);
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
      keyLight.position.set(4, 6, 5);
      keyLight.castShadow = true;
      const rimLight = new THREE.PointLight(0x00c2ff, 2.4, 18);
      rimLight.position.set(-4, 3, -3);
      scene.add(ambient, keyLight, rimLight);

      let modelGroup: THREE.Group;
      if (modelId === "retro-pack") {
        modelGroup = buildRetroComputerPack(wireframe);
      } else if (modelId === "database-cluster") {
        modelGroup = buildDatabaseCluster(wireframe);
      } else if (modelId === "blockchain-mesh") {
        modelGroup = buildBlockchainMesh(wireframe);
      } else if (modelId === "ai-workstation") {
        modelGroup = buildAiWorkstation(wireframe);
      } else {
        modelGroup = buildServerRack(wireframe);
      }
      scene.add(modelGroup);

      const startTime = performance.now();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = (performance.now() - startTime) * 0.001;
        modelGroup.position.y = Math.sin(t * 1.1) * 0.04;
        controls.update();
        renderer?.render(scene, camera);
      };
      animate();

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 460;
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
        disposeObject3D(modelGroup);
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
  }, [modelId, wireframe]);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D workstation viewer"
      style={{
        width: "100%",
        height: "460px",
        cursor: "grab",
        position: "relative",
      }}
    />
  );
}
