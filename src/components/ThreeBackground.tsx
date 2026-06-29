import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeBackgroundProps {
  activeSection: string;
}

export default function ThreeBackground({
  activeSection,
}: ThreeBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let particles: THREE.Points | null = null;
    let lineSegments: THREE.LineSegments | null = null;
    let animationFrameId: number;

    const width = containerRef.current.clientWidth || window.innerWidth;
    const height = containerRef.current.clientHeight || window.innerHeight;

    // Mouse tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse to -1 to 1
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    try {
      // Initialize Three.js Scene
      scene = new THREE.Scene();

      // We want a background color matching #F6F4EF
      scene.background = new THREE.Color("#F6F4EF");

      camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
      camera.position.z = 8;

      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Generate particles geometry
      const particleCount = 1800;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const originalPositions = new Float32Array(particleCount * 3);
      const randomOffsets = new Float32Array(particleCount);

      // Create a sphere distribution
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Spherical coordinate math
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);

        // Radius
        const r = 3.2 + Math.random() * 0.4;

        positions[i3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i3 + 2] = r * Math.cos(phi);

        originalPositions[i3] = positions[i3];
        originalPositions[i3 + 1] = positions[i3 + 1];
        originalPositions[i3 + 2] = positions[i3 + 2];

        randomOffsets[i] = Math.random() * Math.PI * 2;
      }

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );

      // Custom elegant particle texture (circle)
      const canvasTexture = document.createElement("canvas");
      canvasTexture.width = 16;
      canvasTexture.height = 16;
      const ctx = canvasTexture.getContext("2d");
      if (ctx) {
        ctx.beginPath();
        ctx.arc(8, 8, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#111111";
        ctx.fill();
      }
      const texture = new THREE.CanvasTexture(canvasTexture);

      // Custom shader material for depth and color shifts
      const material = new THREE.PointsMaterial({
        size: 0.05,
        color: new THREE.Color("#5B5BFF"),
        transparent: true,
        opacity: 0.35,
        map: texture,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      particles = new THREE.Points(geometry, material);
      scene.add(particles);

      // Create elegant, ultra-fine connecting lines
      const lineCount = 300;
      const lineGeometry = new THREE.BufferGeometry();
      const linePositions = new Float32Array(lineCount * 2 * 3);

      let lineIndex = 0;
      for (let i = 0; i < lineCount; i++) {
        const p1 = Math.floor(Math.random() * particleCount);
        const p2 = Math.floor(Math.random() * particleCount);

        const i1 = p1 * 3;
        const i2 = p2 * 3;

        // Line segment points
        linePositions[lineIndex++] = positions[i1];
        linePositions[lineIndex++] = positions[i1 + 1];
        linePositions[lineIndex++] = positions[i1 + 2];

        linePositions[lineIndex++] = positions[i2];
        linePositions[lineIndex++] = positions[i2 + 1];
        linePositions[lineIndex++] = positions[i2 + 2];
      }

      lineGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(linePositions, 3),
      );
      const lineMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color("#FF6B4A"),
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
      });

      lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lineSegments);

      let time = 0;

      // Render & Animation loop
      const animate = () => {
        time += 0.003;

        // Ease mouse positions for smooth momentum
        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        if (particles && scene && camera) {
          // Subtle overall rotation
          particles.rotation.y = time * 0.4;
          particles.rotation.x = time * 0.15;
          if (lineSegments) {
            lineSegments.rotation.y = time * 0.4;
            lineSegments.rotation.x = time * 0.15;
          }

          // Mouse parallax tilt
          particles.rotation.y += mouse.x * 0.25;
          particles.rotation.x -= mouse.y * 0.25;
          if (lineSegments) {
            lineSegments.rotation.y += mouse.x * 0.25;
            lineSegments.rotation.x -= mouse.y * 0.25;
          }

          // Section adaptation logic
          let targetColor = "#5B5BFF";
          let targetScale = 1.0;
          let waveIntensity = 0.12;

          if (activeSection === "manifesto") {
            targetColor = "#FF6B4A"; // Accent coral
            targetScale = 1.25;
            waveIntensity = 0.28;
          } else if (activeSection === "projects") {
            targetColor = "#00D4FF"; // Tech Cyan
            targetScale = 0.85;
            waveIntensity = 0.08;
          } else if (activeSection === "contato") {
            targetColor = "#111111"; // Deep Charcoal
            targetScale = 1.1;
            waveIntensity = 0.4;
          }

          // Lerp material color
          const currentColor = material.color;
          const targetRGB = new THREE.Color(targetColor);
          currentColor.lerp(targetRGB, 0.03);

          if (lineSegments) {
            (lineSegments.material as THREE.LineBasicMaterial).color.lerp(
              targetRGB,
              0.03,
            );
          }

          // Pulsing and morphing math
          const posAttr = particles.geometry.attributes
            .position as THREE.BufferAttribute;
          const linePosAttr = lineSegments?.geometry.attributes
            .position as THREE.BufferAttribute;

          // Scale transition
          const currentScale = particles.scale.x;
          const nextScale = currentScale + (targetScale - currentScale) * 0.04;
          particles.scale.set(nextScale, nextScale, nextScale);
          if (lineSegments) {
            lineSegments.scale.set(nextScale, nextScale, nextScale);
          }

          // Morph vertices based on noise math (sine loops)
          for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            const offset = randomOffsets[i];

            // Base sphere position
            const bx = originalPositions[i3];
            const by = originalPositions[i3 + 1];
            const bz = originalPositions[i3 + 2];

            // Wave factor depending on position and section morphing
            let wave = Math.sin(time * 3 + offset) * waveIntensity;

            // Apply wave displacement along normals
            const len = Math.sqrt(bx * bx + by * by + bz * bz) || 1;
            const nx = bx / len;
            const ny = by / len;
            const nz = bz / len;

            posAttr.setX(i, bx + nx * wave);
            posAttr.setY(i, by + ny * wave);
            posAttr.setZ(i, bz + nz * wave);
          }

          posAttr.needsUpdate = true;

          // Re-sync a subset of lines to active particles
          if (lineSegments && linePosAttr) {
            let lineIdx = 0;
            // Draw lines connecting nearby particles
            for (let i = 0; i < lineCount; i++) {
              // Just connect particles deterministically or based on active positions
              const p1 = (i * 3) % particleCount;
              const p2 = (i * 7 + 13) % particleCount;

              linePosAttr.setX(lineIdx, posAttr.getX(p1));
              linePosAttr.setY(lineIdx, posAttr.getY(p1));
              linePosAttr.setZ(lineIdx, posAttr.getZ(p1));
              lineIdx++;

              linePosAttr.setX(lineIdx, posAttr.getX(p2));
              linePosAttr.setY(lineIdx, posAttr.getY(p2));
              linePosAttr.setZ(lineIdx, posAttr.getZ(p2));
              lineIdx++;
            }
            linePosAttr.needsUpdate = true;
          }

          renderer.render(scene, camera);
        }

        animationFrameId = requestAnimationFrame(animate);
      };

      animate();

      // Handle Resize
      const handleResize = () => {
        if (!containerRef.current || !camera || !renderer) return;
        const w = containerRef.current.clientWidth;
        const h = containerRef.current.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObserver = new ResizeObserver(() => {
        handleResize();
      });
      resizeObserver.observe(containerRef.current);

      // Clean up
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        resizeObserver.disconnect();
        cancelAnimationFrame(animationFrameId);

        if (renderer) {
          renderer.dispose();
        }
        if (geometry) {
          geometry.dispose();
        }
        if (material) {
          material.dispose();
        }
        if (lineGeometry) {
          lineGeometry.dispose();
        }
        if (lineMaterial) {
          lineMaterial.dispose();
        }
      };
    } catch (e) {
      console.warn(
        "WebGL not supported or failed to load. Initializing 2D Canvas Fallback.",
        e,
      );

      // FALLBACK TO AN IMMERSIVE 2D CANVAS WAVE FIELD (100% reliable, zero failures)
      const ctx2d = canvasRef.current.getContext("2d");
      if (!ctx2d) return;

      let time = 0;
      const animate2d = () => {
        time += 0.015;
        const w = canvasRef.current?.width || window.innerWidth;
        const h = canvasRef.current?.height || window.innerHeight;

        if (canvasRef.current && containerRef.current) {
          if (canvasRef.current.width !== containerRef.current.clientWidth) {
            canvasRef.current.width = containerRef.current.clientWidth;
            canvasRef.current.height = containerRef.current.clientHeight;
          }
        }

        ctx2d.fillStyle = "#F6F4EF";
        ctx2d.fillRect(0, 0, w, h);

        // Generate elegant math waves based on active section
        let color = "#5B5BFF";
        let waveCount = 3;
        let spacing = 45;

        if (activeSection === "manifesto") {
          color = "#FF6B4A";
          waveCount = 5;
          spacing = 25;
        } else if (activeSection === "projects") {
          color = "#00D4FF";
          waveCount = 2;
          spacing = 60;
        } else if (activeSection === "contato") {
          color = "#111111";
          waveCount = 4;
          spacing = 35;
        }

        ctx2d.strokeStyle = color;
        ctx2d.lineWidth = 1.0;

        for (let wave = 0; wave < waveCount; wave++) {
          ctx2d.beginPath();
          ctx2d.globalAlpha = 0.05 + (waveCount - wave) * 0.03;

          for (let x = 0; x < w; x += 10) {
            const angle = (x / w) * Math.PI * 3 + time + wave * 0.8;
            const y = h / 2 + Math.sin(angle) * spacing * (wave + 1) * 1.5;
            if (x === 0) {
              ctx2d.moveTo(x, y);
            } else {
              ctx2d.lineTo(x, y);
            }
          }
          ctx2d.stroke();
        }

        animationFrameId = requestAnimationFrame(animate2d);
      };

      animate2d();

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        cancelAnimationFrame(animationFrameId);
      };
    }
  }, [activeSection]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 w-full h-full -z-10 bg-[#F6F4EF] transition-all duration-1000 ease-in-out ${
        activeSection === "hero"
          ? "opacity-100 scale-100"
          : "opacity-0 scale-95 pointer-events-none"
      }`}
      id="threejs-canvas-wrapper"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
