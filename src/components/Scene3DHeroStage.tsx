"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  buildInteractiveHeroComputer,
  disposeObject3D,
  InteractiveHeroRig,
} from "@/lib/models3d";

export type HeroVibeId = "cyber" | "synth" | "acid";

export const HERO_VIBES: Record<
  HeroVibeId,
  { label: string; accent: string; secondary: string }
> = {
  cyber: { label: "Cyber Cyan", accent: "#00C2FF", secondary: "#7DD3FC" },
  synth: { label: "Hyper Violet", accent: "#C084FC", secondary: "#F472B6" },
  acid: { label: "Acid Lime", accent: "#A3E635", secondary: "#22D3EE" },
};

interface Scene3DHeroStageProps {
  vibe: HeroVibeId;
  exploded: boolean;
  screenFeedIndex: number;
  onPartClick?: (partName: string) => void;
  onToggleExplode?: () => void;
}

export default function Scene3DHeroStage({
  vibe,
  exploded,
  screenFeedIndex,
  onPartClick,
  onToggleExplode,
}: Scene3DHeroStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<InteractiveHeroRig | null>(null);
  const explodedRef = useRef(exploded);
  const vibeRef = useRef(vibe);
  const screenRef = useRef(screenFeedIndex);
  const onPartClickRef = useRef(onPartClick);
  const onToggleExplodeRef = useRef(onToggleExplode);

  const [contextLost, setContextLost] = useState(false);
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    onPartClickRef.current = onPartClick;
    onToggleExplodeRef.current = onToggleExplode;
  }, [onPartClick, onToggleExplode]);

  useEffect(() => {
    vibeRef.current = vibe;
    screenRef.current = screenFeedIndex;
    const rig = rigRef.current;
    if (rig) {
      rig.updateScreen(screenFeedIndex, HERO_VIBES[vibe].accent);
    }
  }, [vibe, screenFeedIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let isVisible = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      const isMobile = width < 768;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 0.45, 7.6);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
        stencil: false,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
      };
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      // Ambient Background Constellation + Geodesic Sphere
      const ambientGroup = new THREE.Group();
      scene.add(ambientGroup);

      const wireSphereGeo = new THREE.IcosahedronGeometry(3.2, 1);
      const wireSphereMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(HERO_VIBES[vibeRef.current].accent),
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      });
      const wireSphere = new THREE.Mesh(wireSphereGeo, wireSphereMat);
      ambientGroup.add(wireSphere);

      const ringGeo = new THREE.TorusGeometry(4.1, 0.012, 10, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(HERO_VIBES[vibeRef.current].secondary),
        transparent: true,
        opacity: 0.24,
      });
      const orbitRing = new THREE.Mesh(ringGeo, ringMat);
      orbitRing.rotation.x = Math.PI * 0.38;
      orbitRing.rotation.y = Math.PI * 0.14;
      ambientGroup.add(orbitRing);

      const particleCount = isMobile ? 70 : 140;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const radius = 3.0 + Math.random() * 4.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: new THREE.Color(HERO_VIBES[vibeRef.current].secondary),
        size: 0.048,
        transparent: true,
        opacity: 0.68,
      });
      const particles = new THREE.Points(pGeo, pMat);
      ambientGroup.add(particles);

      // Interactive Box-Free 3D Computer Pack with GLSL Shader Base
      const computerAnchor = new THREE.Group();
      const rig = buildInteractiveHeroComputer(HERO_VIBES[vibeRef.current].accent);
      rigRef.current = rig;
      computerAnchor.add(rig.root);
      scene.add(computerAnchor);

      const positionResponsive = (w: number, h: number) => {
        const wide = w >= 1024;
        if (wide) {
          computerAnchor.position.set(1.95, -0.05, 0.35);
          computerAnchor.scale.setScalar(0.84);
          ambientGroup.position.set(1.6, 0.1, -1.2);
        } else {
          computerAnchor.position.set(0, -1.55, -0.3);
          computerAnchor.scale.setScalar(0.58);
          ambientGroup.position.set(0, -0.4, -1.4);
        }
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      positionResponsive(width, height);

      // 3-light studio rig (<= 3 lights per Awwwards rule)
      const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.45);
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
      keyLight.position.set(4, 6, 5);
      const accentRim = new THREE.PointLight(new THREE.Color(HERO_VIBES[vibeRef.current].accent), 3.0, 18);
      accentRim.position.set(-2.5, 2.5, -2.5);
      scene.add(ambientLight, keyLight, accentRim);

      // Raycaster for per-part hover + click impulse
      const raycaster = new THREE.Raycaster();
      const pointerNdc = new THREE.Vector2(99, 99);
      const interactiveParts = [
        rig.parts.monitor,
        rig.parts.keyboard,
        rig.parts.drive,
        rig.parts.joystick,
      ];
      let activeHoveredGroup: THREE.Group | null = null;
      let isDragging = false;
      let dragDistance = 0;
      let dragStartX = 0;
      let dragStartY = 0;
      let baseYaw = -0.52;
      let basePitch = 0.16;
      let targetTiltX = 0;
      let targetTiltY = 0;
      let explodeSmooth = 0;
      let pulseImpulse = 0;
      let stickWobble = 0;

      const updatePointerNdc = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };

      const findPartGroup = (obj: THREE.Object3D | null): THREE.Group | null => {
        let cur: THREE.Object3D | null = obj;
        while (cur) {
          if (cur.userData && typeof cur.userData.partName === "string") {
            return cur as THREE.Group;
          }
          cur = cur.parent;
        }
        return null;
      };

      const onPointerDown = (e: PointerEvent) => {
        if ((e.target as HTMLElement)?.closest("a, button")) return;
        isDragging = true;
        dragDistance = 0;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        updatePointerNdc(e);
      };

      const onPointerMove = (e: PointerEvent) => {
        updatePointerNdc(e);
        if (isDragging) {
          const dx = e.clientX - dragStartX;
          const dy = e.clientY - dragStartY;
          dragDistance += Math.hypot(dx, dy);
          baseYaw += dx * 0.007;
          basePitch = THREE.MathUtils.clamp(basePitch + dy * 0.004, -0.25, 0.55);
          dragStartX = e.clientX;
          dragStartY = e.clientY;
        } else {
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          targetTiltY = nx * 0.16;
          targetTiltX = ny * 0.1;

          // Raycast interactive hardware assemblies
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObjects(interactiveParts, true);
          const hitGroup = hits.length > 0 ? findPartGroup(hits[0].object) : null;
          if (hitGroup !== activeHoveredGroup) {
            activeHoveredGroup = hitGroup;
            const label = hitGroup ? String(hitGroup.userData.partName) : null;
            setHoveredPart(label);
            container.style.cursor = hitGroup ? "pointer" : "grab";
          }
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        if (!isDragging) return;
        isDragging = false;
        // Treat crisp click (< 6px drag) on a 3D hardware part as an interactive trigger
        if (dragDistance < 6) {
          updatePointerNdc(e);
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObjects(interactiveParts, true);
          const hitGroup = hits.length > 0 ? findPartGroup(hits[0].object) : null;
          if (hitGroup) {
            pulseImpulse = 1.0;
            if (hitGroup === rig.parts.joystick) {
              stickWobble = 1.0;
            }
            onPartClickRef.current?.(String(hitGroup.userData.partName));
          }
        }
      };

      const onDoubleClick = (e: MouseEvent) => {
        if ((e.target as HTMLElement)?.closest("a, button")) return;
        pulseImpulse = 1.0;
        onToggleExplodeRef.current?.();
      };

      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      window.addEventListener("dblclick", onDoubleClick);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        positionResponsive(w, h);
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      const io = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const onVisibility = () => {
        isVisible = !document.hidden;
      };
      document.addEventListener("visibilitychange", onVisibility);

      renderer.compile(scene, camera);

      const startTime = performance.now();
      const targetAccent = new THREE.Color();
      const targetSecondary = new THREE.Color();
      const desiredPos = new THREE.Vector3();

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!isVisible) return;

        const t = (performance.now() - startTime) * 0.001;
        const activePalette = HERO_VIBES[vibeRef.current];
        targetAccent.set(activePalette.accent);
        targetSecondary.set(activePalette.secondary);

        // Smooth color transitions across shader, rim light, wireframe & particles
        wireSphereMat.color.lerp(targetAccent, 0.08);
        ringMat.color.lerp(targetSecondary, 0.08);
        pMat.color.lerp(targetSecondary, 0.08);
        accentRim.color.lerp(targetAccent, 0.08);
        rig.shaderMat.uniforms.uColor.value.lerp(targetAccent, 0.08);

        // Unified state updates & exponential decay
        const targetExplode = explodedRef.current ? 1 : 0;
        explodeSmooth += (targetExplode - explodeSmooth) * 0.1;
        pulseImpulse *= 0.92;
        stickWobble *= 0.9;

        rig.shaderMat.uniforms.uTime.value = t;
        rig.shaderMat.uniforms.uPulse.value = pulseImpulse;
        rig.shaderMat.uniforms.uExplode.value = explodeSmooth;
        rig.screenMat.emissiveIntensity = 0.8 + pulseImpulse * 0.9;

        if (!reducedMotion && !isDragging) {
          baseYaw += 0.0022 + pulseImpulse * 0.015;
          rig.root.position.y = Math.sin(t * 1.15) * 0.07;
          wireSphere.rotation.y = t * 0.08;
          orbitRing.rotation.z = t * 0.1;
          particles.rotation.y = t * 0.025 + pulseImpulse * 0.02;
        }

        // Per-part explode + hover lift choreography
        interactiveParts.forEach((part) => {
          const rest = part.userData.restPos as THREE.Vector3;
          const offset = part.userData.explodeOffset as THREE.Vector3;
          const hoverBoost = part === activeHoveredGroup ? 0.18 : 0;
          desiredPos
            .copy(rest)
            .addScaledVector(offset, explodeSmooth)
            .add(new THREE.Vector3(0, hoverBoost, 0));
          part.position.lerp(desiredPos, 0.12);
        });

        // Arcade stick wobble on click
        rig.stickPivot.rotation.z = Math.sin(t * 28) * stickWobble * 0.35;
        rig.stickPivot.rotation.x = Math.cos(t * 24) * stickWobble * 0.25;

        rig.root.rotation.y += (baseYaw + targetTiltY - rig.root.rotation.y) * 0.08;
        rig.root.rotation.x += (basePitch + targetTiltX - rig.root.rotation.x) * 0.08;

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        io.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("dblclick", onDoubleClick);
        window.removeEventListener("resize", onResize);
        renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
        rigRef.current = null;
        envTex.dispose();
        pmrem.dispose();
        disposeObject3D(ambientGroup);
        disposeObject3D(computerAnchor);
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setContextLost(true);
      return undefined;
    }
  }, []);

  if (contextLost) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        touchAction: "pan-y",
      }}
    >
      {hoveredPart && (
        <div
          style={{
            position: "absolute",
            bottom: "62px",
            right: "var(--gutter)",
            zIndex: 6,
            padding: "6px 14px",
            borderRadius: "999px",
            background: "rgba(7, 9, 13, 0.85)",
            border: `1px solid ${HERO_VIBES[vibe].accent}`,
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            letterSpacing: "0.12em",
            color: HERO_VIBES[vibe].secondary,
            pointerEvents: "none",
          }}
        >
          {hoveredPart} · CLICK TO PULSE
        </div>
      )}
    </div>
  );
}
