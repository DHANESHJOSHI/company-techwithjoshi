import * as THREE from "three";

export type HardwareModelId =
  | "retro-pack"
  | "database-cluster"
  | "blockchain-mesh"
  | "ai-workstation"
  | "server-rack"
  | "creative-studio"
  | "academy-lab"
  | "talent-hub"
  | "launch-rig";

export function makeTerminalTexture(title: string, lines: string[], accent: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#06111F";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(0, 194, 255, 0.05)";
    for (let y = 0; y < canvas.height; y += 6) {
      ctx.fillRect(0, y, canvas.width, 2);
    }

    ctx.fillStyle = accent;
    ctx.fillRect(24, 24, canvas.width - 48, 34);
    ctx.fillStyle = "#040A12";
    ctx.font = "bold 18px monospace";
    ctx.fillText(title, 38, 47);

    ctx.fillStyle = "#7DD3FC";
    ctx.font = "17px monospace";
    lines.forEach((line, idx) => {
      ctx.fillText(line, 32, 96 + idx * 32);
    });

    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 300, canvas.width - 48, 70);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 16px monospace";
    ctx.fillText("TECHWITHJOSHI PRIVATE LIMITED  //  READY >_", 40, 342);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildRetroComputerPack(wireframe = false, withDeskPad = true): THREE.Group {
  const group = new THREE.Group();

  const plasticBeige = new THREE.MeshStandardMaterial({
    color: 0xd8d0be,
    roughness: 0.42,
    metalness: 0.1,
    wireframe,
  });
  const darkTrim = new THREE.MeshStandardMaterial({
    color: 0x22262e,
    roughness: 0.48,
    metalness: 0.28,
    wireframe,
  });
  const keyMat = new THREE.MeshStandardMaterial({
    color: 0x323742,
    roughness: 0.38,
    metalness: 0.2,
    wireframe,
  });
  const deskMat = new THREE.MeshStandardMaterial({
    color: 0x101520,
    roughness: 0.72,
    metalness: 0.15,
    wireframe,
  });

  if (withDeskPad) {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.08, 3.4), deskMat);
    pad.position.set(0, -0.95, 0.2);
    pad.receiveShadow = true;
    group.add(pad);
  } else {
    // Sleek subtle studio ring under floating hardware instead of a boxy slab
    const haloRing = new THREE.Mesh(
      new THREE.RingGeometry(2.3, 2.34, 64),
      new THREE.MeshBasicMaterial({
        color: 0x00c2ff,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
      })
    );
    haloRing.rotation.x = -Math.PI / 2;
    haloRing.position.set(0.15, -0.98, 0.25);
    group.add(haloRing);
  }

  // CRT Monitor Stand & Body
  const stand = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.22, 1.2), plasticBeige);
  stand.position.set(-0.6, -0.8, -0.45);
  stand.castShadow = true;
  group.add(stand);

  const crtRear = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.35, 1.1), plasticBeige);
  crtRear.position.set(-0.6, 0.05, -0.78);
  crtRear.castShadow = true;
  group.add(crtRear);

  const crtFront = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.75, 0.85), plasticBeige);
  crtFront.position.set(-0.6, 0.1, -0.2);
  crtFront.castShadow = true;
  group.add(crtFront);

  const crtBezel = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.4, 0.12), darkTrim);
  crtBezel.position.set(-0.6, 0.12, 0.22);
  group.add(crtBezel);

  // Live CRT Screen Canvas
  const screenTex = makeTerminalTexture(
    "**** TECHWITHJOSHI 64 BASIC V2 ****",
    [
      "64K RAM SYSTEM  38911 BASIC BYTES FREE",
      "",
      '10 PRINT "WHERE IMAGINATION MEETS IMAGINATION"',
      '20 LOAD "TWJ_ENGINE.SYS",8,1',
      "30 RUN AI_CLOUD_STUDIO",
      "READY.",
    ],
    "#00C2FF"
  );
  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissive: 0x0088cc,
    emissiveMap: screenTex,
    emissiveIntensity: 0.78,
    roughness: 0.2,
    wireframe,
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.22), screenMat);
  screen.position.set(-0.6, 0.12, 0.29);
  group.add(screen);

  // C64-Style Breadbin Keyboard Console
  const consoleBase = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.28, 1.15), plasticBeige);
  consoleBase.position.set(-0.55, -0.76, 0.92);
  consoleBase.rotation.x = 0.08;
  consoleBase.castShadow = true;
  group.add(consoleBase);

  const keyGeo = new THREE.BoxGeometry(0.14, 0.08, 0.14);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 14; c++) {
      const key = new THREE.Mesh(keyGeo, keyMat);
      key.position.set(-1.72 + c * 0.175, -0.59 + r * -0.012, 0.62 + r * 0.18);
      key.rotation.x = 0.08;
      group.add(key);
    }
  }
  const spacebar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.15), keyMat);
  spacebar.position.set(-0.6, -0.63, 1.34);
  spacebar.rotation.x = 0.08;
  group.add(spacebar);

  // External Floppy Disk Drive Unit
  const drive = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.62, 1.65), plasticBeige);
  drive.position.set(1.55, -0.6, -0.15);
  drive.castShadow = true;
  group.add(drive);

  const driveSlot = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 0.08), darkTrim);
  driveSlot.position.set(1.55, -0.55, 0.68);
  group.add(driveSlot);

  const driveLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x00f2fe })
  );
  driveLed.position.set(1.98, -0.72, 0.68);
  group.add(driveLed);

  // Retro Joystick
  const joyBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.72), darkTrim);
  joyBase.position.set(1.55, -0.83, 1.15);
  joyBase.castShadow = true;
  group.add(joyBase);

  const joyStick = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.42, 16), darkTrim);
  joyStick.position.set(1.55, -0.56, 1.15);
  group.add(joyStick);

  const fireBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 0.06, 16),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3, wireframe })
  );
  fireBtn.position.set(1.34, -0.73, 0.94);
  group.add(fireBtn);

  return group;
}

export interface InteractiveHeroRig {
  root: THREE.Group;
  parts: {
    monitor: THREE.Group;
    keyboard: THREE.Group;
    drive: THREE.Group;
    joystick: THREE.Group;
  };
  screenMat: THREE.MeshStandardMaterial;
  driveLedMat: THREE.MeshBasicMaterial;
  stickPivot: THREE.Group;
  shaderMat: THREE.ShaderMaterial;
  updateScreen: (screenIdx: number, accentHex: string) => void;
}

const SCREEN_FEEDS = [
  {
    title: "**** TECHWITHJOSHI // GEN-Z LAB ****",
    lines: [
      "VIBE: WHERE IMAGINATION MEETS IMAGINATION",
      "STACK: Next.js 15 + Three.js GLSL + AI",
      "STATUS: 60FPS WEBGL READY // CLICK TO CYCLE",
      "> BUILD BOLD. SHIP FAST.",
    ],
  },
  {
    title: "**** TWJ AUTONOMOUS AI ENGINE ****",
    lines: [
      "AGENTS : 24 NEURAL WORKFLOWS ONLINE",
      "CLOUD  : ZERO-LATENCY EDGE DEPLOY",
      "DESIGN : AWWWARDS SPATIAL CRAFT",
      "> HOVER & CLICK PARTS TO INTERACT",
    ],
  },
  {
    title: "**** READY PLAYER TWJ // 2026 ****",
    lines: [
      "10 PRINT \"INNOVATION BEYOND BOUNDARIES\"",
      "20 LOAD \"FUTURE_SYSTEMS.GLSL\",8,1",
      "30 EXPLODE_HARDWARE(TRUE)",
      "> DOUBLE-CLICK OR TAP EXPLODE",
    ],
  },
];

export function buildInteractiveHeroComputer(accentHex = "#00C2FF"): InteractiveHeroRig {
  const root = new THREE.Group();

  const plasticBeige = new THREE.MeshStandardMaterial({
    color: 0xd8d0be,
    roughness: 0.38,
    metalness: 0.12,
  });
  const darkTrim = new THREE.MeshStandardMaterial({
    color: 0x1e222b,
    roughness: 0.44,
    metalness: 0.32,
  });
  const keyMat = new THREE.MeshStandardMaterial({
    color: 0x2b303c,
    roughness: 0.34,
    metalness: 0.24,
  });

  // Custom GLSL Shader Holographic Disc underneath hardware
  const shaderMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(accentHex) },
      uPulse: { value: 0 },
      uExplode: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uPulse;
      uniform float uExplode;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float angle = atan(p.y, p.x);

        float outerRing = smoothstep(0.025, 0.0, abs(r - (0.86 + uExplode * 0.08)));
        float innerRing = smoothstep(0.018, 0.0, abs(r - 0.62));
        float wave = 0.5 + 0.5 * sin(r * 24.0 - uTime * 3.5);
        float sweep = smoothstep(0.15, 1.0, 0.5 + 0.5 * cos(angle * 3.0 - uTime * 1.8));
        float grid = smoothstep(0.95, 1.0, abs(sin(p.x * 16.0))) + smoothstep(0.95, 1.0, abs(sin(p.y * 16.0)));

        float alpha = outerRing * (0.65 + 0.35 * sweep)
                    + innerRing * 0.38
                    + wave * 0.09 * smoothstep(0.95, 0.25, r)
                    + grid * 0.08 * smoothstep(0.9, 0.15, r);
        alpha *= (1.0 + uPulse * 0.85) * smoothstep(1.0, 0.88, r);

        vec3 col = mix(uColor, vec3(1.0), outerRing * 0.35 + uPulse * 0.3);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
      }
    `,
  });

  const holoDisc = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), shaderMat);
  holoDisc.rotation.x = -Math.PI / 2;
  holoDisc.position.set(0.1, -1.04, 0.22);
  root.add(holoDisc);

  // 1. CRT Monitor Sub-Assembly
  const monitor = new THREE.Group();
  monitor.userData = {
    partName: "CRT DISPLAY",
    partHint: "Click screen to switch feed",
    restPos: new THREE.Vector3(0, 0, 0),
    explodeOffset: new THREE.Vector3(-0.35, 0.72, -0.55),
  };

  const stand = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.22, 1.2), plasticBeige);
  stand.position.set(-0.6, -0.8, -0.45);
  monitor.add(stand);

  const crtRear = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.35, 1.1), plasticBeige);
  crtRear.position.set(-0.6, 0.05, -0.78);
  monitor.add(crtRear);

  const crtFront = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.75, 0.85), plasticBeige);
  crtFront.position.set(-0.6, 0.1, -0.2);
  monitor.add(crtFront);

  const crtBezel = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.4, 0.12), darkTrim);
  crtBezel.position.set(-0.6, 0.12, 0.22);
  monitor.add(crtBezel);

  const initialFeed = SCREEN_FEEDS[0];
  let currentTex = makeTerminalTexture(initialFeed.title, initialFeed.lines, accentHex);
  const screenMat = new THREE.MeshStandardMaterial({
    map: currentTex,
    emissive: new THREE.Color(accentHex),
    emissiveMap: currentTex,
    emissiveIntensity: 0.85,
    roughness: 0.18,
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.22), screenMat);
  screen.position.set(-0.6, 0.12, 0.29);
  monitor.add(screen);
  root.add(monitor);

  // 2. Mechanical Keyboard Console Sub-Assembly
  const keyboard = new THREE.Group();
  keyboard.userData = {
    partName: "MECHANICAL DECK",
    partHint: "Click to pulse key matrix",
    restPos: new THREE.Vector3(0, 0, 0),
    explodeOffset: new THREE.Vector3(-0.2, -0.25, 0.85),
  };

  const consoleBase = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.28, 1.15), plasticBeige);
  consoleBase.position.set(-0.55, -0.76, 0.92);
  consoleBase.rotation.x = 0.08;
  keyboard.add(consoleBase);

  const keyGeo = new THREE.BoxGeometry(0.14, 0.08, 0.14);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 14; c++) {
      const key = new THREE.Mesh(keyGeo, keyMat);
      key.position.set(-1.72 + c * 0.175, -0.59 + r * -0.012, 0.62 + r * 0.18);
      key.rotation.x = 0.08;
      keyboard.add(key);
    }
  }
  const spacebar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.15), keyMat);
  spacebar.position.set(-0.6, -0.63, 1.34);
  spacebar.rotation.x = 0.08;
  keyboard.add(spacebar);
  root.add(keyboard);

  // 3. Floppy Disk Drive Sub-Assembly
  const drive = new THREE.Group();
  drive.userData = {
    partName: "1541 STORAGE UNIT",
    partHint: "Click to pulse drive",
    restPos: new THREE.Vector3(0, 0, 0),
    explodeOffset: new THREE.Vector3(0.85, 0.35, -0.35),
  };

  const driveBody = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.62, 1.65), plasticBeige);
  driveBody.position.set(1.55, -0.6, -0.15);
  drive.add(driveBody);

  const driveSlot = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 0.08), darkTrim);
  driveSlot.position.set(1.55, -0.55, 0.68);
  drive.add(driveSlot);

  const driveLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(accentHex) });
  const driveLed = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), driveLedMat);
  driveLed.position.set(1.98, -0.72, 0.68);
  drive.add(driveLed);
  root.add(drive);

  // 4. Arcade Joystick Sub-Assembly
  const joystick = new THREE.Group();
  joystick.userData = {
    partName: "ARCADE CONTROLLER",
    partHint: "Click to trigger stick impulse",
    restPos: new THREE.Vector3(0, 0, 0),
    explodeOffset: new THREE.Vector3(0.75, 0.15, 0.85),
  };

  const joyBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.72), darkTrim);
  joyBase.position.set(1.55, -0.83, 1.15);
  joystick.add(joyBase);

  const stickPivot = new THREE.Group();
  stickPivot.position.set(1.55, -0.75, 1.15);
  const joyStick = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.42, 16), darkTrim);
  joyStick.position.set(0, 0.21, 0);
  stickPivot.add(joyStick);
  joystick.add(stickPivot);

  const fireBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 0.06, 16),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.4, roughness: 0.25 })
  );
  fireBtn.position.set(1.34, -0.73, 0.94);
  joystick.add(fireBtn);
  root.add(joystick);

  const updateScreen = (screenIdx: number, nextAccentHex: string) => {
    const feed = SCREEN_FEEDS[screenIdx % SCREEN_FEEDS.length];
    const nextTex = makeTerminalTexture(feed.title, feed.lines, nextAccentHex);
    currentTex.dispose();
    currentTex = nextTex;
    screenMat.map = nextTex;
    screenMat.emissiveMap = nextTex;
    screenMat.emissive.set(nextAccentHex);
    screenMat.needsUpdate = true;
    driveLedMat.color.set(nextAccentHex);
    shaderMat.uniforms.uColor.value.set(nextAccentHex);
  };

  return {
    root,
    parts: { monitor, keyboard, drive, joystick },
    screenMat,
    driveLedMat,
    stickPivot,
    shaderMat,
    updateScreen,
  };
}

export function buildAiWorkstation(wireframe = false): THREE.Group {
  const group = new THREE.Group();

  const matteDark = new THREE.MeshStandardMaterial({
    color: 0x161b26,
    roughness: 0.35,
    metalness: 0.65,
    wireframe,
  });
  const cyanGlow = new THREE.MeshStandardMaterial({
    color: 0x00c2ff,
    emissive: 0x00c2ff,
    emissiveIntensity: 0.9,
    roughness: 0.2,
    wireframe,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    transparent: true,
    opacity: 0.24,
    roughness: 0.1,
    metalness: 0.2,
    wireframe,
  });

  const desk = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.1, 3.2), matteDark);
  desk.position.set(0, -0.95, 0.1);
  desk.receiveShadow = true;
  group.add(desk);

  const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.9, 0.16), matteDark);
  standNeck.position.set(-0.5, -0.45, -0.55);
  group.add(standNeck);

  const monitorBody = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.45, 0.12), matteDark);
  monitorBody.position.set(-0.5, 0.22, -0.42);
  monitorBody.castShadow = true;
  group.add(monitorBody);

  const mainTex = makeTerminalTexture(
    "TWJ LABS // AI & CLOUD ARCHITECTURE",
    [
      "CLUSTER: ap-south-1 (ACTIVE)  |  LATENCY: 12ms",
      "AGENTS : 24 AUTONOMOUS WORKERS ONLINE",
      "PIPELINE: Next.js 15 + Three.js WebGL + LLM",
      "STATUS : DEPLOYED TO PRODUCTION",
      "SLOGAN : Where Imagination Meets Imagination",
    ],
    "#00F2FE"
  );
  const mainScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.94, 1.3),
    new THREE.MeshStandardMaterial({
      map: mainTex,
      emissive: 0x0284c7,
      emissiveMap: mainTex,
      emissiveIntensity: 0.65,
      roughness: 0.18,
      wireframe,
    })
  );
  mainScreen.position.set(-0.5, 0.22, -0.35);
  group.add(mainScreen);

  const tower = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 1.85), matteDark);
  tower.position.set(1.85, 0.05, -0.2);
  tower.castShadow = true;
  group.add(tower);

  const glassSide = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.6), glassMat);
  glassSide.position.set(1.29, 0.05, -0.2);
  glassSide.rotation.y = -Math.PI / 2;
  group.add(glassSide);

  for (let i = 0; i < 3; i++) {
    const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 10, 28), cyanGlow);
    fanRing.position.set(1.85, -0.45 + i * 0.48, 0.74);
    group.add(fanRing);
  }

  const kb = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.09, 0.68), matteDark);
  kb.position.set(-0.65, -0.85, 0.65);
  kb.castShadow = true;
  group.add(kb);

  const kbGlow = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.02, 0.62), cyanGlow);
  kbGlow.position.set(-0.65, -0.8, 0.65);
  group.add(kbGlow);

  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.46), matteDark);
  mouse.position.set(0.65, -0.84, 0.65);
  group.add(mouse);

  return group;
}

export function buildServerRack(wireframe = false): THREE.Group {
  const group = new THREE.Group();

  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.35,
    metalness: 0.75,
    wireframe,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.3,
    metalness: 0.85,
    wireframe,
  });
  const cyanMat = new THREE.MeshStandardMaterial({
    color: 0x00f2fe,
    emissive: 0x00c2ff,
    emissiveIntensity: 1.0,
    wireframe,
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.5, 0.16, 48), chassisMat);
  base.position.set(0, -1.05, 0);
  base.receiveShadow = true;
  group.add(base);

  const rack = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.35, 1.65), chassisMat);
  rack.position.set(0, 0.2, 0);
  rack.castShadow = true;
  group.add(rack);

  for (let i = 0; i < 6; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.26, 0.08), steelMat);
    blade.position.set(0, -0.68 + i * 0.34, 0.84);
    group.add(blade);

    const led = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.04), cyanMat);
    led.position.set(-0.55, -0.68 + i * 0.34, 0.89);
    group.add(led);

    const ledRight = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 10), cyanMat);
    ledRight.position.set(0.68, -0.68 + i * 0.34, 0.89);
    group.add(ledRight);
  }

  const holoTex = makeTerminalTexture(
    "INDUSTRY 4.0 // EDGE CLUSTER",
    [
      "NODES ACTIVE : 128  |  UPTIME: 99.99%",
      "MES / SCADA  : REAL-TIME TELEMETRY",
      "SECURITY     : ZERO-TRUST VERIFIED",
    ],
    "#38BDF8"
  );
  const holoPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 1.05),
    new THREE.MeshStandardMaterial({
      map: holoTex,
      emissive: 0x00c2ff,
      emissiveMap: holoTex,
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      wireframe,
    })
  );
  holoPanel.position.set(0, 1.98, 0.2);
  group.add(holoPanel);

  return group;
}

export function buildDatabaseCluster(wireframe = false): THREE.Group {
  const group = new THREE.Group();

  const platterMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.3,
    metalness: 0.8,
    wireframe,
  });
  const rimMetalMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.25,
    metalness: 0.88,
    wireframe,
  });
  const cyanGlow = new THREE.MeshStandardMaterial({
    color: 0x00f2fe,
    emissive: 0x00c2ff,
    emissiveIntensity: 1.0,
    roughness: 0.2,
    wireframe,
  });

  // Base pedestal ring
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.45, 0.14, 48), platterMat);
  pedestal.position.set(0, -1.15, 0);
  pedestal.receiveShadow = true;
  group.add(pedestal);

  // 5 stacked cylindrical database storage tiers with glowing cyan data rings
  for (let i = 0; i < 5; i++) {
    const y = -0.82 + i * 0.44;
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.28, 48), platterMat);
    disc.position.set(0, y, 0);
    disc.castShadow = true;
    group.add(disc);

    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(1.37, 0.028, 12, 48), cyanGlow);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.set(0, y + 0.08, 0);
    group.add(glowRing);

    const steelBand = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.38, 0.05, 48, 1, true), rimMetalMat);
    steelBand.position.set(0, y - 0.08, 0);
    group.add(steelBand);
  }

  // Top Query Core Cap
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.3, 0.2, 48), rimMetalMat);
  cap.position.set(0, 1.15, 0);
  group.add(cap);

  // 3 Orbiting Replica Shard Cylinders + Connector Pillars
  for (let s = 0; s < 3; s++) {
    const angle = (s * Math.PI * 2) / 3;
    const rx = Math.cos(angle) * 2.15;
    const rz = Math.sin(angle) * 2.15;

    const shard = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.05, 28), platterMat);
    shard.position.set(rx, -0.35, rz);
    shard.castShadow = true;
    group.add(shard);

    const shardRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.022, 10, 28), cyanGlow);
    shardRing.rotation.x = Math.PI / 2;
    shardRing.position.set(rx, 0.0, rz);
    group.add(shardRing);

    const linkBar = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.035, 0.035), cyanGlow);
    linkBar.position.set(rx * 0.55, -0.35, rz * 0.55);
    linkBar.rotation.y = -angle;
    group.add(linkBar);
  }

  // Floating Database Telemetry HUD
  const dbTex = makeTerminalTexture(
    "TWJ CLOUD // DISTRIBUTED DATABASE",
    [
      "ENGINE : PostgreSQL + Vector Index + Redis",
      "SHARDS : 3 ACTIVE REPLICAS  |  SYNC: 0.4ms",
      "IOPS   : 120,000 QPS  |  ENCRYPTION: AES-256",
    ],
    "#00F2FE"
  );
  const hud = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 1.05),
    new THREE.MeshStandardMaterial({
      map: dbTex,
      emissive: 0x00c2ff,
      emissiveMap: dbTex,
      emissiveIntensity: 0.72,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      wireframe,
    })
  );
  hud.position.set(0, 1.95, 0);
  group.add(hud);

  return group;
}

export function buildBlockchainMesh(wireframe = false): THREE.Group {
  const group = new THREE.Group();

  const blockShellMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    roughness: 0.18,
    metalness: 0.7,
    transparent: true,
    opacity: 0.88,
    wireframe,
  });
  const blockEdgeMat = new THREE.MeshBasicMaterial({
    color: 0x00c2ff,
    wireframe: true,
    transparent: true,
    opacity: 0.55,
  });
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x00f2fe,
    emissive: 0x0284c7,
    emissiveIntensity: 0.9,
    metalness: 0.65,
    roughness: 0.2,
    wireframe,
  });
  const linkMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x00c2ff,
    emissiveIntensity: 0.85,
    wireframe,
  });

  // Central Merkle Validator Core
  const centerCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), coreMat);
  centerCore.position.set(0, 0.15, 0);
  group.add(centerCore);

  const centerCage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.02, 1), blockEdgeMat);
  centerCage.position.set(0, 0.15, 0);
  group.add(centerCage);

  // 6 Linked Ledger Blocks in a 3D Orbital Chain
  const blockCount = 6;
  const radius = 2.05;
  const blockPositions: THREE.Vector3[] = [];

  for (let i = 0; i < blockCount; i++) {
    const angle = (i * Math.PI * 2) / blockCount;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = Math.sin(angle * 2) * 0.38 + 0.1;
    const pos = new THREE.Vector3(x, y, z);
    blockPositions.push(pos);

    const blockGroup = new THREE.Group();
    blockGroup.position.copy(pos);
    blockGroup.rotation.y = -angle;

    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.72), blockShellMat);
    cube.castShadow = true;
    blockGroup.add(cube);

    const wireCube = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.76, 0.76), blockEdgeMat);
    blockGroup.add(wireCube);

    const innerNode = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), coreMat);
    blockGroup.add(innerNode);

    group.add(blockGroup);

    // Hash beam from block to central validator
    const radialDir = new THREE.Vector3().subVectors(new THREE.Vector3(0, 0.15, 0), pos);
    const radialLen = radialDir.length();
    const radialBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, radialLen, 8), linkMat);
    radialBeam.position.copy(pos).addScaledVector(radialDir, 0.5);
    radialBeam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), radialDir.clone().normalize());
    group.add(radialBeam);
  }

  // Hash links connecting adjacent blocks into an immutable chain
  for (let i = 0; i < blockCount; i++) {
    const a = blockPositions[i];
    const b = blockPositions[(i + 1) % blockCount];
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const chainLink = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len, 10), linkMat);
    chainLink.position.copy(a).addScaledVector(dir, 0.5);
    chainLink.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    group.add(chainLink);
  }

  // Subtle floor ring
  const floorRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.018, 10, 72),
    new THREE.MeshBasicMaterial({ color: 0x00c2ff, transparent: true, opacity: 0.32 })
  );
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.set(0, -1.02, 0);
  group.add(floorRing);

  return group;
}

export function buildCreativeStudioModel(wireframe = false): THREE.Group {
  const group = new THREE.Group();

  const aluminumMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.28,
    metalness: 0.82,
    wireframe,
  });
  const studioMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.4,
    metalness: 0.65,
    wireframe,
  });
  const cyanMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.85,
    wireframe,
  });

  // Angled Pen-Display Studio Monitor (Wacom/iMac Pro style)
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.9, 0.16), aluminumMat);
  stand.position.set(0, -0.45, -0.55);
  stand.rotation.x = -0.18;
  group.add(stand);

  const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 1.0), aluminumMat);
  standBase.position.set(0, -0.9, -0.35);
  group.add(standBase);

  const displayBody = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.85, 0.12), studioMat);
  displayBody.position.set(0, 0.25, -0.2);
  displayBody.rotation.x = -0.12;
  displayBody.castShadow = true;
  group.add(displayBody);

  const studioTex = makeTerminalTexture(
    "TWJ STUDIO // BRAND & UI/UX LAB",
    [
      "SYSTEM  : DESIGN TOKENS + MOTION UI",
      "CAMPAIGN: 3.4x AVG CONVERSION LIFT",
      "ASSETS  : 3D PRODUCT + EDITORIAL BRAND",
      "STATUS  : 95+ BRANDS SCALED",
    ],
    "#38BDF8"
  );
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 1.66),
    new THREE.MeshStandardMaterial({
      map: studioTex,
      emissive: 0x0284c7,
      emissiveMap: studioTex,
      emissiveIntensity: 0.65,
      roughness: 0.15,
      wireframe,
    })
  );
  screen.position.set(0, 0.25, -0.12);
  screen.rotation.x = -0.12;
  group.add(screen);

  // Sleek Drawing Tablet + Stylus on Desk Front
  const tablet = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 1.1), studioMat);
  tablet.position.set(-0.35, -0.88, 0.88);
  tablet.rotation.x = 0.06;
  group.add(tablet);

  const tabletGlow = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.02, 0.85), cyanMat);
  tabletGlow.position.set(-0.35, -0.83, 0.88);
  tabletGlow.rotation.x = 0.06;
  group.add(tabletGlow);

  const stylus = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.02, 0.95, 16), aluminumMat);
  stylus.rotation.z = Math.PI / 2;
  stylus.rotation.y = 0.35;
  stylus.position.set(0.95, -0.86, 0.98);
  group.add(stylus);

  return group;
}

export function buildAcademyLabModel(wireframe = false): THREE.Group {
  const group = new THREE.Group();

  const laptopBody = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.3,
    metalness: 0.8,
    wireframe,
  });
  const darkKey = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.45,
    metalness: 0.3,
    wireframe,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x0891b2,
    emissiveIntensity: 0.8,
    wireframe,
  });

  // Modern Developer Laptop Base
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.1, 1.7), laptopBody);
  base.position.set(-0.35, -0.85, 0.35);
  base.castShadow = true;
  group.add(base);

  const kbDeck = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.03, 0.9), darkKey);
  kbDeck.position.set(-0.35, -0.79, 0.15);
  group.add(kbDeck);

  const trackpad = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.02, 0.48), darkKey);
  trackpad.position.set(-0.35, -0.79, 0.9);
  group.add(trackpad);

  // Laptop Lid + Live Code Screen
  const lid = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.62, 0.08), laptopBody);
  lid.position.set(-0.35, -0.08, -0.58);
  lid.rotation.x = -0.16;
  lid.castShadow = true;
  group.add(lid);

  const codeTex = makeTerminalTexture(
    "TWJ ACADEMY // BOOTCAMP TERMINAL",
    [
      "$ npx create-next-app@latest career-project",
      "TRACK : FULL STACK + AI + CLOUD",
      "MENTOR: PRODUCTION ARCHITECT REVIEW",
      "ALUMNI: 5,000+ TRAINED  |  91% PLACED",
    ],
    "#22D3EE"
  );
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 1.44),
    new THREE.MeshStandardMaterial({
      map: codeTex,
      emissive: 0x0891b2,
      emissiveMap: codeTex,
      emissiveIntensity: 0.7,
      roughness: 0.15,
      wireframe,
    })
  );
  screen.position.set(-0.35, -0.08, -0.52);
  screen.rotation.x = -0.16;
  group.add(screen);

  // Stacked Technical Curriculum Books on Right
  const bookColors = [0x0284c7, 0x1e293b, 0x0ea5e9];
  bookColors.forEach((col, i) => {
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.18, 1.45),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.55, metalness: 0.2, wireframe })
    );
    book.position.set(1.75, -0.8 + i * 0.19, 0.05);
    book.rotation.y = (i - 1) * 0.14;
    book.castShadow = true;
    group.add(book);
  });

  // Glowing Certification Badge Cube hovering above books
  const badge = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), accentMat);
  badge.position.set(1.75, 0.2, 0.05);
  group.add(badge);

  return group;
}

export function buildTalentHubModel(wireframe = false): THREE.Group {
  const group = new THREE.Group();

  const cardMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.28,
    metalness: 0.72,
    wireframe,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x60a5fa,
    emissive: 0x2563eb,
    emissiveIntensity: 0.9,
    wireframe,
  });

  // Central Executive Talent Core Console
  const hubPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 1.9, 32), cardMat);
  hubPillar.position.set(0, -0.05, 0);
  hubPillar.castShadow = true;
  group.add(hubPillar);

  for (let r = 0; r < 3; r++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.88 + r * 0.15, 0.022, 10, 48), rimMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, -0.5 + r * 0.52, 0);
    group.add(ring);
  }

  // 4 Orbiting Vetted Talent Dossier Monoliths + Connector Beams
  const talentTex = makeTerminalTexture(
    "TWJ TALENT // VETTED ENGINEER",
    [
      "ROLE  : SENIOR FULL-STACK & AI",
      "MATCH : 98% TECHNICAL FIT",
      "TIME  : 14-DAY AVG HIRE",
    ],
    "#60A5FA"
  );
  const screenMat = new THREE.MeshStandardMaterial({
    map: talentTex,
    emissive: 0x2563eb,
    emissiveMap: talentTex,
    emissiveIntensity: 0.68,
    wireframe,
  });

  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    const x = Math.cos(angle) * 2.0;
    const z = Math.sin(angle) * 2.0;

    const monolith = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.35, 0.12), cardMat);
    monolith.position.set(x, 0.15, z);
    monolith.lookAt(0, 0.15, 0);
    group.add(monolith);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.15), screenMat);
    screen.position.set(x * 0.96, 0.15, z * 0.96);
    screen.lookAt(0, 0.15, 0);
    group.add(screen);

    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.03, 0.03), rimMat);
    beam.position.set(x * 0.5, -0.35, z * 0.5);
    beam.rotation.y = -angle;
    group.add(beam);
  }

  return group;
}

export function buildLaunchRigModel(wireframe = false): THREE.Group {
  const group = new THREE.Group();

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.3,
    metalness: 0.82,
    wireframe,
  });
  const cyanMat = new THREE.MeshStandardMaterial({
    color: 0x00c2ff,
    emissive: 0x00c2ff,
    emissiveIntensity: 0.95,
    wireframe,
  });

  // 3 Stacked Architectural Blueprint Layers (01 Idea -> 02 TWJ Vision -> 03 Success)
  for (let i = 0; i < 3; i++) {
    const size = 2.6 - i * 0.45;
    const y = -0.65 + i * 0.55;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(size, 0.12, size), frameMat);
    slab.position.set(0, y, 0);
    slab.castShadow = true;
    group.add(slab);

    const ring = new THREE.Mesh(new THREE.BoxGeometry(size + 0.03, 0.03, size + 0.03), cyanMat);
    ring.position.set(0, y + 0.07, 0);
    group.add(ring);
  }

  // Top Floating Holographic Product Screen
  const tex = makeTerminalTexture(
    "TWJ // IDEA -> ARCHITECTURE -> LAUNCH",
    [
      "01. DISCOVERY & SYSTEM DESIGN",
      "02. FULL-STACK + AI ENGINEERING",
      "03. PRODUCTION SCALE & GROWTH",
    ],
    "#00F2FE"
  );
  const topScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 1.15),
    new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0x0284c7,
      emissiveMap: tex,
      emissiveIntensity: 0.78,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.94,
      wireframe,
    })
  );
  topScreen.position.set(0, 1.25, 0);
  group.add(topScreen);

  return group;
}

export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });
}
