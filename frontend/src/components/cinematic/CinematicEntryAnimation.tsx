import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { SkipForward, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface CinematicEntryAnimationProps {
  onComplete?: () => void;
  forcePlay?: boolean;
}

export const CinematicEntryAnimation: React.FC<CinematicEntryAnimationProps> = ({
  onComplete,
  forcePlay = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // UI state
  const [currentScene, setCurrentScene] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const [webGLSupported, setWebGLSupported] = useState<boolean>(true);

  // Refs for animation loop to avoid re-triggering useEffect
  const currentSceneRef = useRef<number>(1);
  const isExitingRef = useRef<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const isMutedRef = useRef<boolean>(false);

  // Always play on initial load / URL opening unless explicitly bypassed via ?intro=false
  const [shouldShow, setShouldShow] = useState<boolean>(() => {
    if (forcePlay) return true;
    try {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('intro') === 'false') return false;
      return true;
    } catch {
      return true;
    }
  });

  const handleFinish = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    setIsExiting(true);

    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
        masterGainRef.current = null;
      } catch {}
    }

    try {
      sessionStorage.setItem('msgi_nexus_cinematic_intro_seen', 'true');
    } catch {
      // storage unavailable
    }

    setTimeout(() => {
      setShouldShow(false);
      onComplete?.();
    }, 1200);
  }, [onComplete]);

  // Ambient sweet acoustic Web Audio Synthesizer (gentle, warm, relaxing ambient chimes)
  const startAudioEngine = useCallback(() => {
    if (isMutedRef.current) return;
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      if (!masterGainRef.current) {
        // Gentle, low-volume master gain (soft, sweet background level)
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
        masterGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 2.0);
        masterGain.connect(ctx.destination);
        masterGainRef.current = masterGain;

        // Warm acoustic low-pass filter (velvety soft, zero harsh frequencies)
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(750, ctx.currentTime);
        filter.connect(masterGain);

        // 1. Soft Warm Velvet Bed (C3: 130.81 Hz & G3: 196.0 Hz - Pure Sine Waves)
        [130.81, 196.0].forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          gain.gain.setValueAtTime(0.05, ctx.currentTime);
          osc.connect(gain);
          gain.connect(filter);
          osc.start();
        });

        // 2. Sweet Major 9th Ambient Harmony (C4: 261.63 Hz, E4: 329.63 Hz, G4: 392.00 Hz, B4: 493.88 Hz)
        [261.63, 329.63, 392.0, 493.88].forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          gain.gain.setValueAtTime(0.035, ctx.currentTime);
          osc.connect(gain);
          gain.connect(filter);
          osc.start();
        });

        // 3. Delicate Crystal Chime Droplets (G5: 783.99 Hz, B5: 987.77 Hz - gentle sweet shimmer)
        [783.99, 987.77].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          gain.gain.setValueAtTime(0.001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.015, ctx.currentTime + 1.5 + idx * 0.8);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();
        });
      } else {
        masterGainRef.current.gain.setTargetAtTime(0.12, ctx.currentTime, 0.05);
      }

      setIsAudioMuted(false);
      isMutedRef.current = false;
    } catch {
      setIsAudioMuted(true);
      isMutedRef.current = true;
    }
  }, []);

  const toggleAudio = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsAudioMuted(nextMuted);

    if (nextMuted) {
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.04);
      }
    } else {
      if (masterGainRef.current && audioCtxRef.current) {
        if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume();
        }
        masterGainRef.current.gain.setTargetAtTime(0.12, audioCtxRef.current.currentTime, 0.04);
      } else {
        startAudioEngine();
      }
    }
  };

  // Synchronize forcePlay prop & start audio
  useEffect(() => {
    if (forcePlay) {
      setShouldShow(true);
      setIsExiting(false);
      isExitingRef.current = false;
      setProgress(0);
      setCurrentScene(1);
      currentSceneRef.current = 1;
      isMutedRef.current = false;
      setIsAudioMuted(false);
      startAudioEngine();
    }
  }, [forcePlay, startAudioEngine]);

  // Auto-play audio on initial mount & gesture unlock
  useEffect(() => {
    if (!shouldShow) return;

    startAudioEngine();

    const unlock = () => {
      if (isMutedRef.current) return;
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
        setIsAudioMuted(false);
      } else if (!audioCtxRef.current) {
        startAudioEngine();
      }
    };

    window.addEventListener('click', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });

    return () => {
      window.removeEventListener('click', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('touchstart', unlock);
    };
  }, [shouldShow, startAudioEngine]);

  // Keyboard shortcut: Escape to skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleFinish();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleFinish]);

  // Main 3D WebGL Canvas Scene Lifecycle
  useEffect(() => {
    if (!shouldShow) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebGLSupported(false);
      const timer = setTimeout(() => handleFinish(), 6000);
      return () => clearTimeout(timer);
    }

    // 1. Initialize Three.js Engine
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030712);
    scene.fog = new THREE.FogExp2(0x030712, 0.012);

    let width = window.innerWidth;
    let height = window.innerHeight;

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.set(0, 32, 70);
    camera.lookAt(0, 4, 0);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.2);
    scene.add(ambientLight);

    const moonLight = new THREE.DirectionalLight(0x38bdf8, 2.0);
    moonLight.position.set(20, 60, 40);
    scene.add(moonLight);

    const goldCoreLight = new THREE.PointLight(0xf59e0b, 3.5, 90);
    goldCoreLight.position.set(0, 8, 0);
    scene.add(goldCoreLight);

    // 4 Dynamic Pillars Lights (Student, Alumni, Faculty, Institution)
    const pillarLightStudent = new THREE.PointLight(0x06b6d4, 0, 45); // Cyan
    pillarLightStudent.position.set(-22, 10, 16);
    scene.add(pillarLightStudent);

    const pillarLightAlumni = new THREE.PointLight(0xf59e0b, 0, 45); // Amber Gold
    pillarLightAlumni.position.set(22, 10, 16);
    scene.add(pillarLightAlumni);

    const pillarLightFaculty = new THREE.PointLight(0x10b981, 0, 45); // Emerald
    pillarLightFaculty.position.set(-20, 10, -20);
    scene.add(pillarLightFaculty);

    const pillarLightInstitution = new THREE.PointLight(0x6366f1, 0, 45); // Royal Blue
    pillarLightInstitution.position.set(20, 10, -20);
    scene.add(pillarLightInstitution);

    // 3. Ground Architectural Grid & Pathways
    const gridHelper = new THREE.GridHelper(160, 80, 0x1e3a8a, 0x091e42);
    gridHelper.position.y = -0.05;
    scene.add(gridHelper);

    // Concentric pulse rings on ground
    const ringsGroup = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
    });
    for (let r = 8; r <= 60; r += 12) {
      const ringGeo = new THREE.RingGeometry(r - 0.15, r, 64);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.02;
      ringsGroup.add(ringMesh);
    }
    scene.add(ringsGroup);

    // 4. The 3D Digital Campus Architectural Structures
    const campusGroup = new THREE.Group();
    const buildingMatDark = new THREE.MeshStandardMaterial({
      color: 0x091428,
      roughness: 0.25,
      metalness: 0.85,
    });
    const buildingMatGlass = new THREE.MeshStandardMaterial({
      color: 0x0e2f56,
      roughness: 0.1,
      metalness: 0.95,
      transparent: true,
      opacity: 0.82,
    });
    const edgeMatCyan = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    const edgeMatGold = new THREE.LineBasicMaterial({
      color: 0xf5c542,
      transparent: true,
      opacity: 0.55,
    });

    // Realistic Building Facade & Window Strip Materials
    const windowMatCyan = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
    });
    const windowMatGold = new THREE.MeshBasicMaterial({
      color: 0xf5c542,
      transparent: true,
      opacity: 0.85,
    });
    const skybridgeMat = new THREE.MeshStandardMaterial({
      color: 0x0e2f56,
      metalness: 0.9,
      roughness: 0.1,
      transparent: true,
      opacity: 0.72,
    });

    interface CampusBuildingConfig {
      x: number;
      z: number;
      w: number;
      d: number;
      h: number;
      isHero?: boolean;
      hasSpire?: boolean;
      spireColor?: number;
      hasHelipad?: boolean;
      windowColor?: 'cyan' | 'gold';
      name: string;
      connectToNexus?: boolean;
    }

    interface BuildingConduit {
      curve: THREE.QuadraticBezierCurve3;
      line: THREE.Line;
      particles: THREE.Mesh[];
      spireLight?: THREE.Mesh;
    }
    const buildingConduits: BuildingConduit[] = [];

    // Factory: Realistic Multi-Tier Campus Building Connected to MSGI NEXUS
    const createCampusBuilding = (cfg: CampusBuildingConfig) => {
      const bGroup = new THREE.Group();
      bGroup.position.set(cfg.x, 0, cfg.z);

      // 1. Base Multi-Storey Tower
      const baseH = cfg.h * 0.72;
      const baseGeo = new THREE.BoxGeometry(cfg.w, baseH, cfg.d);
      const baseMesh = new THREE.Mesh(baseGeo, cfg.isHero ? buildingMatGlass : buildingMatDark);
      baseMesh.position.y = baseH / 2;
      bGroup.add(baseMesh);

      // Neon Edges
      const baseEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(baseGeo),
        cfg.isHero ? edgeMatGold : edgeMatCyan
      );
      baseEdges.position.y = baseH / 2;
      bGroup.add(baseEdges);

      // Horizontal Floor Window Ribbons
      const floorSpacing = 2.4;
      const floorCount = Math.floor(baseH / floorSpacing);
      const winMat = cfg.windowColor === 'gold' ? windowMatGold : windowMatCyan;

      for (let f = 1; f < floorCount; f++) {
        const fy = f * floorSpacing;
        const winGeo = new THREE.BoxGeometry(cfg.w * 1.015, 0.42, cfg.d * 1.015);
        const winMesh = new THREE.Mesh(winGeo, winMat);
        winMesh.position.y = fy;
        bGroup.add(winMesh);
      }

      // 2. Stepped Upper Tier (Penthouse / Crown Observatory)
      const tierW = cfg.w * 0.74;
      const tierD = cfg.d * 0.74;
      const tierH = cfg.h * 0.28;
      const tierGeo = new THREE.BoxGeometry(tierW, tierH, tierD);
      const tierMesh = new THREE.Mesh(tierGeo, buildingMatGlass);
      tierMesh.position.y = baseH + tierH / 2;
      bGroup.add(tierMesh);

      const tierEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(tierGeo),
        edgeMatGold
      );
      tierEdges.position.y = baseH + tierH / 2;
      bGroup.add(tierEdges);

      // Crown Window Band
      const crownWinGeo = new THREE.BoxGeometry(tierW * 1.02, 0.48, tierD * 1.02);
      const crownWinMesh = new THREE.Mesh(crownWinGeo, windowMatGold);
      crownWinMesh.position.y = baseH + tierH * 0.6;
      bGroup.add(crownWinMesh);

      let spireTopY = cfg.h;
      let beaconLightMesh: THREE.Mesh | undefined;

      // 3. Rooftop Architecture: Spire & Helipad
      if (cfg.hasHelipad) {
        const padGeo = new THREE.RingGeometry(cfg.w * 0.18, cfg.w * 0.32, 24);
        const padMesh = new THREE.Mesh(
          padGeo,
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
        );
        padMesh.rotation.x = -Math.PI / 2;
        padMesh.position.y = cfg.h + 0.05;
        bGroup.add(padMesh);
      }

      if (cfg.hasSpire) {
        const spireH = 5.5;
        const spireGeo = new THREE.CylinderGeometry(0.08, 0.22, spireH, 8);
        const spireMesh = new THREE.Mesh(
          spireGeo,
          new THREE.MeshStandardMaterial({ color: 0xf5c542, metalness: 0.95, roughness: 0.1 })
        );
        spireMesh.position.y = cfg.h + spireH / 2;
        bGroup.add(spireMesh);

        // Pulsing Rooftop Beacon Light
        const beaconGeo = new THREE.SphereGeometry(0.35, 12, 12);
        const beaconMat = new THREE.MeshBasicMaterial({
          color: cfg.spireColor || 0x38bdf8,
          transparent: true,
          opacity: 1.0,
        });
        beaconLightMesh = new THREE.Mesh(beaconGeo, beaconMat);
        beaconLightMesh.position.y = cfg.h + spireH;
        bGroup.add(beaconLightMesh);
        spireTopY = cfg.h + spireH;
      }

      // 4. Physical Elevated Glass Skybridge Connecting toward Central MSGI NEXUS
      if (cfg.connectToNexus) {
        const buildingCenter = new THREE.Vector3(cfg.x, 0, cfg.z);
        const centerPos = new THREE.Vector3(0, 0, 0);
        const dist = buildingCenter.distanceTo(centerPos);
        const dir = centerPos.clone().sub(buildingCenter).normalize();

        const bridgeLen = Math.min(dist * 0.52, 18);
        const bridgeGeo = new THREE.BoxGeometry(2.2, 1.8, bridgeLen);
        const bridgeMesh = new THREE.Mesh(bridgeGeo, skybridgeMat);
        const bridgeEdges = new THREE.LineSegments(
          new THREE.EdgesGeometry(bridgeGeo),
          edgeMatCyan
        );
        bridgeMesh.add(bridgeEdges);

        const bridgeMid = dir.clone().multiplyScalar(bridgeLen / 2 + 1.2);
        bridgeMesh.position.set(bridgeMid.x, 4.5, bridgeMid.z);
        bridgeMesh.lookAt(bridgeMid.x + dir.x, 4.5, bridgeMid.z + dir.z);
        bGroup.add(bridgeMesh);
      }

      campusGroup.add(bGroup);

      // 5. Digital Fiber-Optic Conduit & Traveling Energy Stream into MSGI NEXUS Core
      if (cfg.connectToNexus) {
        const startPoint = new THREE.Vector3(cfg.x, spireTopY, cfg.z);
        const nexusTarget = new THREE.Vector3(0, 8, 0); // Center of MSGI NEXUS Core
        const midPoint = new THREE.Vector3(
          (startPoint.x + nexusTarget.x) * 0.5,
          Math.max(startPoint.y, nexusTarget.y) + 4.5,
          (startPoint.z + nexusTarget.z) * 0.5
        );

        const curve = new THREE.QuadraticBezierCurve3(startPoint, midPoint, nexusTarget);
        const points = curve.getPoints(40);
        const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
        const lineMat = new THREE.LineBasicMaterial({
          color: cfg.spireColor || (cfg.windowColor === 'gold' ? 0xf5c542 : 0x38bdf8),
          transparent: true,
          opacity: 0,
        });
        const line = new THREE.Line(lineGeo, lineMat);
        scene.add(line);

        // Energy Photons Streaming Along Conduit into MSGI NEXUS
        const particles: THREE.Mesh[] = [];
        for (let p = 0; p < 3; p++) {
          const pGeo = new THREE.SphereGeometry(0.38, 10, 10);
          const pMat = new THREE.MeshBasicMaterial({
            color: cfg.windowColor === 'gold' ? 0xfcd34d : 0x67e8f9,
            transparent: true,
            opacity: 0,
          });
          const pMesh = new THREE.Mesh(pGeo, pMat);
          scene.add(pMesh);
          particles.push(pMesh);
        }

        buildingConduits.push({
          curve,
          line,
          particles,
          spireLight: beaconLightMesh,
        });
      }

      return bGroup;
    };

    // =========================================================================
    // REDESIGNED CENTRAL MSGI NEXUS PLAZA & CRYSTAL-CLEAR PLATFORM
    // (Replaced murky dark wireframe egg & black cage with luminous glass dais)
    // =========================================================================
    const rotundaGroup = new THREE.Group();

    // 1. Sleek Concentric Glass Technological Dais
    const daisMatGlass = new THREE.MeshStandardMaterial({
      color: 0x091b33,
      roughness: 0.1,
      metalness: 0.95,
      transparent: true,
      opacity: 0.75,
    });
    const daisMatGold = new THREE.MeshBasicMaterial({
      color: 0xf5c542,
      side: THREE.DoubleSide,
    });
    const daisMatCyan = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
    });

    // Base Circular Glass Platform
    const baseDaisGeo = new THREE.CylinderGeometry(10, 11, 0.8, 48);
    const baseDais = new THREE.Mesh(baseDaisGeo, daisMatGlass);
    baseDais.position.y = 0.4;
    rotundaGroup.add(baseDais);

    // Glowing Concentric Gold & Cyan Energy Rings on Ground
    const ring1 = new THREE.Mesh(new THREE.RingGeometry(9.6, 9.9, 48), daisMatGold);
    ring1.rotation.x = -Math.PI / 2;
    ring1.position.y = 0.82;
    rotundaGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.RingGeometry(6.8, 7.1, 48), daisMatCyan);
    ring2.rotation.x = -Math.PI / 2;
    ring2.position.y = 0.83;
    rotundaGroup.add(ring2);

    // Tier 2 Raised Crystal Pedestal
    const tier2Geo = new THREE.CylinderGeometry(5.2, 5.8, 0.6, 32);
    const tier2Mesh = new THREE.Mesh(tier2Geo, daisMatGlass);
    tier2Mesh.position.y = 1.1;
    rotundaGroup.add(tier2Mesh);

    const ring3 = new THREE.Mesh(new THREE.RingGeometry(4.8, 5.0, 32), daisMatGold);
    ring3.rotation.x = -Math.PI / 2;
    ring3.position.y = 1.42;
    rotundaGroup.add(ring3);

    // Vertical Holographic Light Beam (Clean vertical beacon from dais to sky)
    const beaconBeamGeo = new THREE.CylinderGeometry(0.6, 2.0, 38, 16, 1, true);
    const beaconBeamMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const beaconBeam = new THREE.Mesh(beaconBeamGeo, beaconBeamMat);
    beaconBeam.position.y = 19;
    rotundaGroup.add(beaconBeam);

    campusGroup.add(rotundaGroup);

    // =========================================================================
    // REALISTIC CAMPUS BUILDINGS (ALL CONNECTED TO CENTRAL MSGI NEXUS)
    // =========================================================================

    // 1. West Wing: Computer Science & AI Tech Complex
    createCampusBuilding({
      x: -26,
      z: -4,
      w: 12,
      d: 14,
      h: 22,
      isHero: true,
      hasSpire: true,
      spireColor: 0x06b6d4,
      windowColor: 'cyan',
      name: 'AI & Computing Complex',
      connectToNexus: true,
    });

    // 2. West Wing: Technology Quad & Robotics Center
    createCampusBuilding({
      x: -34,
      z: 12,
      w: 10,
      d: 11,
      h: 17,
      isHero: false,
      hasHelipad: true,
      windowColor: 'gold',
      name: 'Tech Quad',
      connectToNexus: true,
    });

    // 3. East Wing: Research, Microelectronics & AI Computing Towers
    createCampusBuilding({
      x: 26,
      z: -4,
      w: 12,
      d: 14,
      h: 24,
      isHero: true,
      hasSpire: true,
      spireColor: 0xf59e0b,
      windowColor: 'gold',
      name: 'Research & AI Towers',
      connectToNexus: true,
    });

    // 4. East Wing: Global Innovation Hub & Incubation Lab
    createCampusBuilding({
      x: 34,
      z: 12,
      w: 10,
      d: 11,
      h: 18,
      isHero: false,
      hasHelipad: true,
      windowColor: 'cyan',
      name: 'Innovation Hub',
      connectToNexus: true,
    });

    // 5. North Wing: Institutional Administration & Great Hall
    createCampusBuilding({
      x: 0,
      z: -28,
      w: 24,
      d: 13,
      h: 18,
      isHero: true,
      hasSpire: true,
      spireColor: 0x6366f1,
      windowColor: 'gold',
      name: 'Great Hall Administration',
      connectToNexus: true,
    });

    // 6. North-West: Mechanical & Civil Engineering Quad
    createCampusBuilding({
      x: -22,
      z: -26,
      w: 11,
      d: 10,
      h: 16,
      isHero: false,
      hasSpire: true,
      spireColor: 0x10b981,
      windowColor: 'cyan',
      name: 'Engineering Quad',
      connectToNexus: true,
    });

    // 7. North-East: Global Incubation & Startup Center
    createCampusBuilding({
      x: 22,
      z: -26,
      w: 11,
      d: 10,
      h: 16,
      isHero: false,
      hasSpire: true,
      spireColor: 0xf59e0b,
      windowColor: 'gold',
      name: 'Incubation Center',
      connectToNexus: true,
    });

    // Glowing Fiber-Optic Arterial Campus Pathways (North, South, East, West)
    const pathwayMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
    });
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 70), pathwayMat);
    p1.rotation.x = -Math.PI / 2;
    p1.position.set(0, 0.05, 0);
    campusGroup.add(p1);

    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(70, 3.5), pathwayMat);
    p2.rotation.x = -Math.PI / 2;
    p2.position.set(0, 0.05, 0);
    campusGroup.add(p2);

    scene.add(campusGroup);

    // 5. Scene 2: Four Community Pillars (Student, Alumni, Faculty, Institution)
    const communityGroup = new THREE.Group();
    const pillarData = [
      { name: 'Student', pos: new THREE.Vector3(-22, 0, 16), color: 0x06b6d4 },
      { name: 'Alumni', pos: new THREE.Vector3(22, 0, 16), color: 0xf59e0b },
      { name: 'Faculty', pos: new THREE.Vector3(-20, 0, -20), color: 0x10b981 },
      { name: 'Institution', pos: new THREE.Vector3(20, 0, -20), color: 0x6366f1 },
    ];

    interface PillarRef {
      base: THREE.Mesh;
      beam: THREE.Mesh;
      pedestal: THREE.Group;
      beaconColor: number;
      pos: THREE.Vector3;
    }
    const pillarMeshes: PillarRef[] = [];

    pillarData.forEach(p => {
      const pGroup = new THREE.Group();
      pGroup.position.copy(p.pos);

      // Base Pedestal
      const baseGeo = new THREE.CylinderGeometry(2.4, 2.8, 1.2, 24);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0x0b192c,
        roughness: 0.3,
        metalness: 0.8,
      });
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.position.y = 0.6;
      pGroup.add(base);

      // Glowing Base Ring
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(2.45, 2.7, 32),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 1.22;
      pGroup.add(ring);

      // Vertical Atmospheric Holographic Beacon Light Beam
      const beamGeo = new THREE.CylinderGeometry(0.8, 2.2, 28, 16, 1, true);
      const beamMat = new THREE.MeshBasicMaterial({
        color: p.color,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.y = 14;
      pGroup.add(beam);

      // Floating 3D Geometric Glyph / Avatar Node
      const nodeGeo = new THREE.OctahedronGeometry(1.2, 0);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: p.color,
        emissive: p.color,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.9,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.y = 4.2;
      pGroup.add(nodeMesh);

      communityGroup.add(pGroup);
      pillarMeshes.push({
        base,
        beam,
        pedestal: pGroup,
        beaconColor: p.color,
        pos: p.pos,
      });
    });
    scene.add(communityGroup);

    // 6. Connected Community Bezier Arcs (Scene 2 & Scene 3)
    const arcsGroup = new THREE.Group();
    interface CurveData {
      curve: THREE.QuadraticBezierCurve3;
      line: THREE.Line;
      particles: THREE.Mesh[];
    }
    const curves: CurveData[] = [];

    const pairs = [
      [pillarData[0].pos, pillarData[1].pos], // Student ↔ Alumni
      [pillarData[0].pos, pillarData[2].pos], // Student ↔ Faculty
      [pillarData[1].pos, pillarData[3].pos], // Alumni ↔ Institution
      [pillarData[2].pos, pillarData[3].pos], // Faculty ↔ Institution
      [pillarData[0].pos, new THREE.Vector3(0, 8, 0)], // To Center
      [pillarData[1].pos, new THREE.Vector3(0, 8, 0)],
      [pillarData[2].pos, new THREE.Vector3(0, 8, 0)],
      [pillarData[3].pos, new THREE.Vector3(0, 8, 0)],
    ];

    pairs.forEach(([start, end], idx) => {
      const mid = new THREE.Vector3(
        (start.x + end.x) / 2,
        Math.max(start.y, end.y) + (idx >= 4 ? 6 : 14),
        (start.z + end.z) / 2
      );
      const curve = new THREE.QuadraticBezierCurve3(start.clone().setY(3.5), mid, end.clone().setY(idx >= 4 ? 8 : 3.5));
      const points = curve.getPoints(50);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const lineMat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? 0x38bdf8 : 0xf5c542,
        transparent: true,
        opacity: 0,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      arcsGroup.add(line);

      // Photons / traveling light pulses on the curve
      const pGroup: THREE.Mesh[] = [];
      for (let pIdx = 0; pIdx < 3; pIdx++) {
        const pMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.35, 12, 12),
          new THREE.MeshBasicMaterial({
            color: idx % 2 === 0 ? 0x38bdf8 : 0xfcd34d,
            transparent: true,
            opacity: 0,
          })
        );
        arcsGroup.add(pMesh);
        pGroup.push(pMesh);
      }

      curves.push({ curve, line, particles: pGroup });
    });
    scene.add(arcsGroup);

    // 7. Central Nexus Core & 6 Modular Satellite Nodes (Luminous Crystal Beacon)
    const nexusCoreGroup = new THREE.Group();
    nexusCoreGroup.position.set(0, 8, 0);

    // Central Luminous Polyhedral Crystal Core (Solid radiant gold diamond, no wireframe cage)
    const coreGeo = new THREE.IcosahedronGeometry(2.5, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xd9aa35,
      emissiveIntensity: 0.95,
      roughness: 0.12,
      metalness: 0.85,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    nexusCoreGroup.add(coreMesh);

    // Outer crystalline accent edge-lines for crisp architectural definition
    const coreWireGeo = new THREE.IcosahedronGeometry(2.55, 0);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const coreWireMesh = new THREE.Mesh(coreWireGeo, coreWireMat);
    nexusCoreGroup.add(coreWireMesh);

    // Inner glowing cyan energy prism
    const innerGeo = new THREE.OctahedronGeometry(1.5, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    nexusCoreGroup.add(innerMesh);

    // Dynamic Gyroscopic Orbital Energy Rings
    const orbitRing1 = new THREE.Mesh(
      new THREE.RingGeometry(4.8, 5.0, 64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
    );
    orbitRing1.rotation.x = Math.PI / 3;
    nexusCoreGroup.add(orbitRing1);

    const orbitRing2 = new THREE.Mesh(
      new THREE.RingGeometry(6.2, 6.4, 64),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
    );
    orbitRing2.rotation.x = -Math.PI / 4;
    nexusCoreGroup.add(orbitRing2);

    // 6 Orbiting Satellites (Academics, Global Connect, Mentorship, Events, Career, Community)
    const satelliteGroup = new THREE.Group();
    const satelliteMeshes: THREE.Mesh[] = [];

    for (let s = 0; s < 6; s++) {
      const sMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.7, 0),
        new THREE.MeshStandardMaterial({
          color: s % 2 === 0 ? 0x38bdf8 : 0xf59e0b,
          emissive: s % 2 === 0 ? 0x06b6d4 : 0xd9aa35,
          emissiveIntensity: 0.85,
          metalness: 0.9,
          roughness: 0.2,
        })
      );
      satelliteGroup.add(sMesh);
      satelliteMeshes.push(sMesh);
    }
    nexusCoreGroup.add(satelliteGroup);
    nexusCoreGroup.scale.set(0.7, 0.7, 0.7); // Visible from Scene 1 as the central radiant beacon
    scene.add(nexusCoreGroup);

    // 8. Shockwave Ring (Scene 4 Logo Reveal)
    const shockwaveGeo = new THREE.RingGeometry(0.5, 1.8, 64);
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: 0xf5c542,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const shockwaveMesh = new THREE.Mesh(shockwaveGeo, shockwaveMat);
    shockwaveMesh.position.set(0, 8, 2);
    scene.add(shockwaveMesh);

    // Window Resize Handler
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // 9. Cinematic Render Loop & Scene Director
    let animationFrameId: number;
    const startTime = performance.now();
    const TOTAL_DURATION = 13.5; // seconds

    const animate = (time: number) => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsed = (time - startTime) / 1000;
      const currentProgress = Math.min(1, elapsed / TOTAL_DURATION);
      setProgress(currentProgress);

      // =====================================================================
      // SCENE 1: THE DIGITAL CAMPUS (0.0s – 3.2s)
      // Front angle dolly forward into campus, buildings reveal from dark horizon
      // =====================================================================
      if (elapsed < 3.2) {
        if (currentSceneRef.current !== 1) {
          currentSceneRef.current = 1;
          setCurrentScene(1);
        }
        const t1 = elapsed / 3.2; // 0 -> 1

        camera.position.x = 0;
        camera.position.y = THREE.MathUtils.lerp(28, 16, t1);
        camera.position.z = THREE.MathUtils.lerp(68, 44, t1);
        camera.lookAt(0, 7, 0);

        moonLight.intensity = THREE.MathUtils.lerp(0.2, 2.0, t1);
        rotundaGroup.rotation.y = t1 * 0.3;

        nexusCoreGroup.scale.set(0.7, 0.7, 0.7);
        coreMesh.rotation.x = elapsed * 0.5;
        coreMesh.rotation.y = elapsed * 0.7;
        coreWireMesh.rotation.x = -elapsed * 0.3;
        coreWireMesh.rotation.y = elapsed * 0.5;
        orbitRing1.rotation.z = elapsed * 0.8;
        orbitRing2.rotation.z = -elapsed * 0.65;
      }

      // =====================================================================
      // SCENE 2: THE CONNECTED COMMUNITY (3.2s – 6.5s)
      // Front angle crane push: 4 Community Beacons emerge & arcs form
      // =====================================================================
      else if (elapsed < 6.5) {
        if (currentSceneRef.current !== 2) {
          currentSceneRef.current = 2;
          setCurrentScene(2);
        }
        const t2 = (elapsed - 3.2) / 3.3; // 0 -> 1

        camera.position.x = 0;
        camera.position.y = THREE.MathUtils.lerp(16, 12, t2);
        camera.position.z = THREE.MathUtils.lerp(44, 34, t2);
        camera.lookAt(0, 7.5, 0);

        nexusCoreGroup.scale.set(0.82, 0.82, 0.82);
        coreMesh.rotation.x = elapsed * 0.6;
        coreMesh.rotation.y = elapsed * 0.8;
        coreWireMesh.rotation.x = -elapsed * 0.4;
        coreWireMesh.rotation.y = elapsed * 0.6;
        orbitRing1.rotation.z = elapsed * 0.9;
        orbitRing2.rotation.z = -elapsed * 0.75;

        const satRadius2 = 3.6;
        satelliteMeshes.forEach((sMesh, sIdx) => {
          const sAngle = (sIdx / 6) * Math.PI * 2 + elapsed * 0.7;
          sMesh.position.x = Math.cos(sAngle) * satRadius2;
          sMesh.position.z = Math.sin(sAngle) * satRadius2;
          sMesh.position.y = Math.sin(sAngle * 2) * 0.8;
          sMesh.rotation.y = elapsed * 1.5;
        });

        pillarLightStudent.intensity = THREE.MathUtils.lerp(0, 3.0, Math.min(1, t2 * 1.5));
        pillarLightAlumni.intensity = THREE.MathUtils.lerp(0, 3.0, Math.min(1, t2 * 1.4));
        pillarLightFaculty.intensity = THREE.MathUtils.lerp(0, 3.0, Math.min(1, t2 * 1.3));
        pillarLightInstitution.intensity = THREE.MathUtils.lerp(0, 3.0, Math.min(1, t2 * 1.2));

        pillarMeshes.forEach((p, idx) => {
          const delay = idx * 0.15;
          const beamFactor = THREE.MathUtils.clamp((t2 - delay) * 2, 0, 1);
          (p.beam.material as THREE.MeshBasicMaterial).opacity = beamFactor * 0.45;
          p.pedestal.rotation.y = elapsed * 0.5;
        });

        curves.slice(0, 4).forEach((c, cIdx) => {
          const arcDelay = 0.25 + cIdx * 0.15;
          const arcFactor = THREE.MathUtils.clamp((t2 - arcDelay) * 2, 0, 1);
          (c.line.material as THREE.LineBasicMaterial).opacity = arcFactor * 0.75;

          c.particles.forEach((part, pIdx) => {
            const pTime = ((elapsed * 0.8) + (pIdx * 0.33)) % 1;
            const point = c.curve.getPoint(pTime);
            part.position.copy(point);
            (part.material as THREE.MeshBasicMaterial).opacity = arcFactor;
          });
        });
      }

      // =====================================================================
      // SCENE 3: THE NEXUS NETWORK (6.5s – 9.2s)
      // Front angle view: connections surge from buildings into central core
      // =====================================================================
      else if (elapsed < 9.2) {
        if (currentSceneRef.current !== 3) {
          currentSceneRef.current = 3;
          setCurrentScene(3);
        }
        const t3 = (elapsed - 6.5) / 2.7; // 0 -> 1

        camera.position.x = 0;
        camera.position.y = THREE.MathUtils.lerp(12, 14, t3);
        camera.position.z = THREE.MathUtils.lerp(34, 25, t3);
        camera.lookAt(0, 8.2, 0);

        curves.slice(4).forEach((c) => {
          const inFactor = THREE.MathUtils.clamp(t3 * 2, 0, 1);
          (c.line.material as THREE.LineBasicMaterial).opacity = inFactor * 0.85;

          c.particles.forEach((part, pIdx) => {
            const pTime = ((elapsed * 1.2) + (pIdx * 0.33)) % 1;
            const point = c.curve.getPoint(pTime);
            part.position.copy(point);
            (part.material as THREE.MeshBasicMaterial).opacity = inFactor;
          });
        });

        const coreScale = THREE.MathUtils.lerp(0.82, 1.15, Math.min(1, t3 * 1.5));
        nexusCoreGroup.scale.set(coreScale, coreScale, coreScale);

        coreMesh.rotation.x = elapsed * 0.7;
        coreMesh.rotation.y = elapsed * 0.9;
        coreWireMesh.rotation.x = -elapsed * 0.5;
        coreWireMesh.rotation.y = elapsed * 0.7;
        orbitRing1.rotation.z = elapsed * 1.1;
        orbitRing2.rotation.z = -elapsed * 0.85;

        const satRadius = THREE.MathUtils.lerp(3.6, 7.8, Math.min(1, t3 * 1.4));
        satelliteMeshes.forEach((sMesh, sIdx) => {
          const sAngle = (sIdx / 6) * Math.PI * 2 + elapsed * 0.9;
          sMesh.position.x = Math.cos(sAngle) * satRadius;
          sMesh.position.z = Math.sin(sAngle) * satRadius;
          sMesh.position.y = Math.sin(sAngle * 2) * 1.8;
          sMesh.rotation.y = elapsed * 2;
        });
      }

      // =====================================================================
      // SCENE 4: MSGI NEXUS LOGO REVEAL (9.2s – 12.0s)
      // Front angle center framing: shockwave & golden logo materialize
      // =====================================================================
      else if (elapsed < 12.0) {
        if (currentSceneRef.current !== 4) {
          currentSceneRef.current = 4;
          setCurrentScene(4);
        }
        const t4 = (elapsed - 9.2) / 2.8; // 0 -> 1

        camera.position.x = 0;
        camera.position.y = 8.5;
        camera.position.z = THREE.MathUtils.lerp(25, 20, t4);
        camera.lookAt(0, 8.5, 0);

        const pulse = 1.0 + Math.sin(elapsed * 6) * 0.15;
        nexusCoreGroup.scale.set(pulse, pulse, pulse);
        goldCoreLight.intensity = 4.5 + Math.sin(elapsed * 8) * 1.5;

        coreMesh.rotation.x = elapsed * 0.8;
        coreMesh.rotation.y = elapsed * 1.0;
        coreWireMesh.rotation.x = -elapsed * 0.6;
        coreWireMesh.rotation.y = elapsed * 0.8;
        orbitRing1.rotation.z = elapsed * 1.4;
        orbitRing2.rotation.z = -elapsed * 1.1;

        if (t4 < 0.8) {
          const swProgress = t4 / 0.8;
          shockwaveMesh.scale.set(1 + swProgress * 28, 1 + swProgress * 28, 1);
          shockwaveMat.opacity = (1 - swProgress) * 0.75;
        } else {
          shockwaveMat.opacity = 0;
        }

        satelliteMeshes.forEach(sMesh => {
          sMesh.rotation.x = elapsed * 3;
          sMesh.rotation.y = elapsed * 3;
        });
      }

      // =====================================================================
      // SCENE 5: ENTER THE PLATFORM (12.0s – 13.5s)
      // Front angle hyper-zoom straight forward into nexus portal
      // =====================================================================
      else {
        if (currentSceneRef.current !== 5) {
          currentSceneRef.current = 5;
          setCurrentScene(5);
        }
        const t5 = (elapsed - 12.0) / 1.5; // 0 -> 1

        camera.position.x = 0;
        camera.position.z = THREE.MathUtils.lerp(20, -10, t5);
        camera.position.y = 8.0;

        if (elapsed >= 13.2 && !isExitingRef.current) {
          handleFinish();
        }
      }

      // =====================================================================
      // CONTINUOUS: ANIMATE CAMPUS BUILDINGS CONNECTING TO MSGI NEXUS
      // Streams of luminous data photons flow from building rooftops to center
      // =====================================================================
      buildingConduits.forEach((bc, idx) => {
        let conduitOpacity = 0;
        if (elapsed < 3.2) {
          conduitOpacity = (elapsed / 3.2) * 0.65;
        } else if (elapsed < 6.5) {
          conduitOpacity = 0.65 + ((elapsed - 3.2) / 3.3) * 0.25;
        } else if (elapsed < 9.2) {
          conduitOpacity = 0.85 + Math.sin(elapsed * 4 + idx) * 0.15;
        } else {
          conduitOpacity = Math.max(0, 1.0 - (elapsed - 9.2) * 0.9);
        }

        (bc.line.material as THREE.LineBasicMaterial).opacity = conduitOpacity;

        // Animate traveling energy photons along conduit into central MSGI NEXUS
        bc.particles.forEach((pMesh, pIdx) => {
          const speed = elapsed < 6.5 ? 0.75 : 1.35;
          const progress = ((elapsed * speed) + (pIdx * 0.33) + (idx * 0.125)) % 1;
          const pt = bc.curve.getPoint(progress);
          pMesh.position.copy(pt);
          (pMesh.material as THREE.MeshBasicMaterial).opacity = conduitOpacity;
        });

        // Animate rooftop beacon lights
        if (bc.spireLight) {
          const blink = Math.sin(elapsed * 6 + idx * 1.2) > 0 ? 1.0 : 0.3;
          (bc.spireLight.material as THREE.MeshBasicMaterial).opacity = blink;
        }
      });

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Cleanup resources
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      scene.clear();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [shouldShow, handleFinish]);

  if (!shouldShow) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[99999] bg-[#030712] overflow-hidden select-none pointer-events-auto"
        role="dialog"
        aria-label="MSGI NEXUS Cinematic Entry"
      >
        {/* WebGL 3D Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover block"
        />

        {/* 2D Fallback if WebGL unsupported */}
        {!webGLSupported && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#030712] p-8 text-center">
            <img
              src="/images/nexus-logo.png"
              alt="MSGI NEXUS"
              className="w-32 h-auto object-contain mb-6 drop-shadow-[0_0_30px_rgba(245,197,66,0.5)] animate-pulse"
            />
            <h1 className="text-3xl font-serif font-bold text-[#F4E9CF]">MSGI NEXUS</h1>
            <p className="text-sm font-mono text-[#F5C542] tracking-widest uppercase mt-2">
              ONE CAMPUS. INFINITE CONNECTIONS.
            </p>
          </div>
        )}

        {/* Cinematic 2.39:1 Letterbox Vignette Overlay */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(3,7,18,0.92)]" />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#030712]/75 via-transparent to-[#030712]/85" />

        {/* Top Control Bar (Skip Intro & Audio Toggle) */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-end z-50 pointer-events-auto">
          <div className="flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              onClick={toggleAudio}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-mono transition-all duration-200 backdrop-blur-md shadow-lg cursor-pointer ${
                !isAudioMuted
                  ? 'bg-[#F5C542]/20 text-[#F5C542] border-[#F5C542]/60 shadow-[0_0_16px_rgba(245,197,66,0.35)]'
                  : 'bg-[#0B1528]/80 hover:bg-[#132342] text-[#93C5FD] hover:text-[#F5C542] border-[#38BDF8]/30 hover:border-[#F5C542]/50 animate-pulse'
              }`}
              title={isAudioMuted ? 'Click to Enable Soundtrack' : 'Soundtrack Active (Click to Mute)'}
            >
              {isAudioMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-[#38BDF8]" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#F5C542] animate-pulse" />
              )}
              <span className="hidden sm:inline">
                {isAudioMuted ? 'Enable Sound' : 'Soundtrack On'}
              </span>
            </button>

            {/* Skip Intro Button */}
            <button
              onClick={handleFinish}
              className="group flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5C542]/10 hover:bg-[#F5C542] text-[#F5C542] hover:text-black border border-[#F5C542]/40 hover:border-[#F5C542] text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 backdrop-blur-md shadow-lg hover:shadow-[0_0_24px_rgba(245,197,66,0.6)] cursor-pointer"
            >
              <span>Skip Intro</span>
              <SkipForward className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              <span className="text-[10px] opacity-60 ml-0.5 hidden sm:inline">[ESC]</span>
            </button>
          </div>
        </div>

        {/* Dynamic Scene Overlay & Storyboard Narrative */}
        <div className="absolute inset-x-0 bottom-12 z-40 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
          <AnimatePresence mode="wait">
            {/* Scene 1: The Digital Campus */}
            {currentScene === 1 && (
              <motion.div
                key="scene-1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl"
              >
                <div className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#38BDF8] mb-2 font-bold flex items-center justify-center gap-2">
                  <span className="w-6 h-px bg-[#38BDF8]/60" />
                  SCENE 01 • THE DIGITAL CAMPUS
                  <span className="w-6 h-px bg-[#38BDF8]/60" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight drop-shadow-md">
                  One Campus. An Architectural Foundation.
                </h2>
                <p className="text-xs sm:text-sm text-[#94A3B8] font-sans mt-2 max-w-md mx-auto">
                  Meenakshi Sundararajan Engineering College (TNEA 1309) emerges as an interconnected sovereign digital ecosystem.
                </p>
              </motion.div>
            )}

            {/* Scene 2: The Connected Community */}
            {currentScene === 2 && (
              <motion.div
                key="scene-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl"
              >
                <div className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#F5C542] mb-2 font-bold flex items-center justify-center gap-2">
                  <span className="w-6 h-px bg-[#F5C542]/60" />
                  SCENE 02 • THE CONNECTED COMMUNITY
                  <span className="w-6 h-px bg-[#F5C542]/60" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  Students • Alumni • Faculty • Institution
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD5E1] font-sans mt-2">
                  A student joins. Alumni guide. Faculty empower. Bilateral mentorship and research pathways form.
                </p>
              </motion.div>
            )}

            {/* Scene 3: The Nexus Network */}
            {currentScene === 3 && (
              <motion.div
                key="scene-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8 }}
                className="max-w-2xl"
              >
                <div className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#38BDF8] mb-2 font-bold flex items-center justify-center gap-2">
                  <span className="w-6 h-px bg-[#38BDF8]/60" />
                  SCENE 03 • THE NEXUS NETWORK
                  <span className="w-6 h-px bg-[#38BDF8]/60" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  Converging Global Opportunities
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
                  {[
                    'Academics',
                    'Global Connect',
                    'Mentorship',
                    'Events',
                    'Career Radar',
                    'Community',
                  ].map(badge => (
                    <span
                      key={badge}
                      className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#0E2442]/80 border border-[#38BDF8]/40 text-[#93C5FD]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Scene 4: MSGI NEXUS Logo Reveal */}
            {currentScene === 4 && (
              <motion.div
                key="scene-4"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center"
              >
                {/* Gold Emblem Logo */}
                <div className="relative mb-4">
                  <div className="absolute inset-0 rounded-full bg-[#F5C542]/30 blur-2xl animate-pulse" />
                  <img
                    src="/images/nexus-logo.png"
                    alt="MSGI NEXUS"
                    className="relative w-28 sm:w-36 h-auto object-contain drop-shadow-[0_0_36px_rgba(245,197,66,0.7)]"
                  />
                </div>

                <h1 className="text-4xl sm:text-5xl font-serif font-extrabold text-[#F4E9CF] tracking-tight drop-shadow-lg">
                  MSGI <span className="text-[#F5C542] drop-shadow-[0_0_20px_rgba(245,197,66,0.8)]">NEXUS</span>
                </h1>

                <div className="text-sm sm:text-base font-mono tracking-[0.35em] text-[#F5C542] uppercase font-bold mt-3 drop-shadow">
                  ONE CAMPUS. INFINITE CONNECTIONS. ONE NEXUS.
                </div>

                <div className="text-xs text-[#94A3B8] font-sans mt-2 tracking-wide">
                  Meenakshi Sundararajan Group of Institutions • TNEA Code 1309
                </div>
              </motion.div>
            )}

            {/* Scene 5: Enter the Platform */}
            {currentScene === 5 && (
              <motion.div
                key="scene-5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <div className="text-xs font-mono tracking-[0.4em] text-[#38BDF8] uppercase font-bold mb-2">
                  ENTERING THE PLATFORM
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Welcome to MSGI NEXUS
                </h3>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
