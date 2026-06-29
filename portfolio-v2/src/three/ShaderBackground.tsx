import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ShaderBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Create Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Create particles (Atmospheric noise)
    const particleCount = 1400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const initialSpeeds = new Float32Array(particleCount);
    const noiseOffsets = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color("#00f0ff"), // Electric Cyan
      new THREE.Color("#7000ff"), // Ultra Violet
      new THREE.Color("#002cff"), // Royal Blue
      new THREE.Color("#ff00aa"), // Magenta Neon
    ];

    for (let i = 0; i < particleCount; i++) {
      // Spread particles in a 3D volume
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 15 - 5;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Assign random color from our atmospheric palette
      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      // Speeds and noise
      initialSpeeds[i] = 0.05 + Math.random() * 0.15;
      noiseOffsets[i * 3] = Math.random() * 100;
      noiseOffsets[i * 3 + 1] = Math.random() * 100;
      noiseOffsets[i * 3 + 2] = Math.random() * 100;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Custom shader-like materials using PointsMaterial
    const pMaterial = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(geometry, pMaterial);
    scene.add(particleSystem);

    // Dynamic Lights to add atmospheric shader glow
    const ambientLight = new THREE.AmbientLight(0x0a0c1a, 2);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x00f0ff, 15, 30);
    blueLight.position.set(-10, 5, 5);
    scene.add(blueLight);

    const magentaLight = new THREE.PointLight(0xff00aa, 15, 30);
    magentaLight.position.set(10, -5, 5);
    scene.add(magentaLight);

    // Track Mouse
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.targetX = x * 10;
      mouseRef.current.targetY = y * 10;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Mouse smoothing (lerp)
      mouseRef.current.x +=
        (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y +=
        (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Update lights based on smoothed mouse
      blueLight.position.x = mouseRef.current.x;
      blueLight.position.y = mouseRef.current.y;

      magentaLight.position.x = -mouseRef.current.x;
      magentaLight.position.y = -mouseRef.current.y;

      // Manipulate particles mathematically
      const positionsArr = geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Base wave movement
        const timeFactor = elapsedTime * initialSpeeds[i];

        // Sine/Cosine waves to simulate fluid currents
        positionsArr[i3] += Math.sin(timeFactor + noiseOffsets[i3]) * 0.005;
        positionsArr[i3 + 1] +=
          Math.cos(timeFactor + noiseOffsets[i3 + 1]) * 0.005;

        // Mouse influence: pull particles slightly toward the mouse depending on depth
        const dx = mouseRef.current.x - positionsArr[i3];
        const dy = mouseRef.current.y - positionsArr[i3 + 1];
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 8) {
          const force = (8 - dist) * 0.0012;
          positionsArr[i3] += dx * force;
          positionsArr[i3 + 1] += dy * force;
        }

        // Boundary reset
        if (positionsArr[i3] > 25) positionsArr[i3] = -25;
        if (positionsArr[i3] < -25) positionsArr[i3] = 25;
        if (positionsArr[i3 + 1] > 25) positionsArr[i3 + 1] = -25;
        if (positionsArr[i3 + 1] < -25) positionsArr[i3 + 1] = 25;
      }

      geometry.attributes.position.needsUpdate = true;

      // Rotate whole particle cluster subtly
      particleSystem.rotation.y = elapsedTime * 0.02;
      particleSystem.rotation.x = elapsedTime * 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handling using ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width || container.clientWidth;
        const h = entry.contentRect.height || container.clientHeight;

        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    });

    resizeObserver.observe(container);

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      pMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
      style={{
        background:
          "linear-gradient(to bottom, #030712 0%, #070b1e 50%, #0c1033 100%)",
      }}
    />
  );
}
