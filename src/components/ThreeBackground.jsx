import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const ThreeBackground = ({ performanceMode = false }) => {
  const mountRef = useRef(null);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0c16, 0.035);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 18;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !performanceMode,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, performanceMode ? 1 : 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Group for objects
    const group = new THREE.Group();
    scene.add(group);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const cyanPoint = new THREE.PointLight(0x00f3ff, 4, 35);
    cyanPoint.position.set(12, 12, 10);
    scene.add(cyanPoint);

    const magentaPoint = new THREE.PointLight(0xff00b7, 4, 35);
    magentaPoint.position.set(-12, -10, 8);
    scene.add(magentaPoint);

    const violetPoint = new THREE.PointLight(0x7000ff, 3, 30);
    violetPoint.position.set(0, 15, -5);
    scene.add(violetPoint);

    // Main central 3D Object: Vibrant Glass Torus Knot
    const knotGeometry = new THREE.TorusKnotGeometry(
      3.2,
      0.9,
      performanceMode ? 64 : 120,
      performanceMode ? 12 : 20
    );
    const knotMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x221144,
      roughness: 0.15,
      metalness: 0.2,
      transmission: 0.6,
      thickness: 1.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      wireframe: false,
      emissive: 0x110033,
      emissiveIntensity: 0.3
    });
    const knotMesh = new THREE.Mesh(knotGeometry, knotMaterial);
    knotMesh.position.set(0, 0, -2);
    group.add(knotMesh);

    // Inner wireframe knot for technical 3D look
    const wireKnotGeo = new THREE.TorusKnotGeometry(3.25, 0.92, 40, 8);
    const wireKnotMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const wireKnotMesh = new THREE.Mesh(wireKnotGeo, wireKnotMat);
    wireKnotMesh.position.set(0, 0, -2);
    group.add(wireKnotMesh);

    // Floating colorful 3D elements (Cubes, Icosahedrons, Octahedrons)
    const floatingObjects = [];
    const colors = [0x00f3ff, 0xff00b7, 0x8000ff, 0x00ffaa, 0xffaa00];
    const objectCount = performanceMode ? 10 : 22;

    for (let i = 0; i < objectCount; i++) {
      let geo;
      const randType = Math.floor(Math.random() * 3);

      if (randType === 0) {
        geo = new THREE.IcosahedronGeometry(0.5 + Math.random() * 0.8, 0);
      } else if (randType === 1) {
        geo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
      } else {
        geo = new THREE.OctahedronGeometry(0.6 + Math.random() * 0.6);
      }

      const mat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        roughness: 0.2,
        metalness: 0.8,
        wireframe: Math.random() > 0.6,
        emissive: colors[i % colors.length],
        emissiveIntensity: 0.25
      });

      const mesh = new THREE.Mesh(geo, mat);
      const radius = 10 + Math.random() * 14;
      const angle = (i / objectCount) * Math.PI * 2 + Math.random();
      const x = Math.cos(angle) * radius;
      const y = (Math.random() - 0.5) * 16;
      const z = (Math.random() - 0.5) * 12 - 4;

      mesh.position.set(x, y, z);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      group.add(mesh);

      floatingObjects.push({
        mesh,
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.02,
          y: (Math.random() - 0.5) * 0.02,
          z: (Math.random() - 0.5) * 0.01
        },
        initialY: y,
        floatOffset: Math.random() * Math.PI * 2
      });
    }

    // Particle Stars / Cloud
    const particleCount = performanceMode ? 400 : 1200;
    const particlesGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colorChoices = [
      new THREE.Color(0x00f3ff),
      new THREE.Color(0xff00b7),
      new THREE.Color(0x9d4edd),
      new THREE.Color(0xffffff)
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

      const c = colorChoices[Math.floor(Math.random() * colorChoices.length)];
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleSystem);

    // Mouse tilt tracking
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Resize using ResizeObserver
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId;
    const startTime = performance.now();
    let frameCounter = 0;
    let lastTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = (performance.now() - startTime) / 1000;

      // FPS Monitor calculation
      frameCounter++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCounter * 1000) / (now - lastTime)));
        frameCounter = 0;
        lastTime = now;
      }

      // Smooth mouse interpolation (Ease Out)
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      // Group smooth rotation & mouse reaction
      group.rotation.y = elapsedTime * 0.15 + currentMouseX * 0.3;
      group.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1 + currentMouseY * 0.2;

      // Rotate Main Torus Knot
      knotMesh.rotation.x = elapsedTime * 0.2;
      knotMesh.rotation.y = elapsedTime * 0.3;
      wireKnotMesh.rotation.x = elapsedTime * 0.2;
      wireKnotMesh.rotation.y = elapsedTime * 0.3;

      // Animate floating objects
      floatingObjects.forEach((obj) => {
        obj.mesh.rotation.x += obj.rotSpeed.x;
        obj.mesh.rotation.y += obj.rotSpeed.y;
        obj.mesh.rotation.z += obj.rotSpeed.z;
        obj.mesh.position.y = obj.initialY + Math.sin(elapsedTime * 1.5 + obj.floatOffset) * 0.8;
      });

      // Gently rotate particle cloud
      particleSystem.rotation.y = -elapsedTime * 0.03;

      // Light color pulsation
      cyanPoint.intensity = 3 + Math.sin(elapsedTime * 2) * 1.2;
      magentaPoint.intensity = 3 + Math.cos(elapsedTime * 2.2) * 1.2;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);

      // Clean GPU memory
      knotGeometry.dispose();
      knotMaterial.dispose();
      wireKnotGeo.dispose();
      wireKnotMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();

      floatingObjects.forEach((obj) => {
        obj.mesh.geometry.dispose();
        if (Array.isArray(obj.mesh.material)) {
          obj.mesh.material.forEach((m) => m.dispose());
        } else {
          obj.mesh.material.dispose();
        }
      });

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [performanceMode]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#090b15]">
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full absolute inset-0 opacity-85" />

      {/* Atmospheric Radial Gradients */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-3xl" />

      {/* Performance Badge & Mode Indicator (Bottom Left) */}
      <div className="pointer-events-auto fixed bottom-3 left-3 z-40 hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-800 text-[11px] font-mono text-slate-400">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-emerald-400 font-semibold">{fps} FPS</span>
        <span className="text-slate-600">|</span>
        <span className="text-slate-300">3D Canvas Engine</span>
      </div>
    </div>
  );
};
