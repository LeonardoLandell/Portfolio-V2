"use client";

import { useEffect, useRef } from "react";

type Ember = { x: number; y: number; size: number; speed: number; drift: number; phase: number };

const sceneColors: Record<string, [number, number, number]> = {
  hero: [240, 79, 134], projects: [255, 120, 94], lab: [197, 82, 140],
  about: [255, 176, 105], contact: [255, 208, 131],
};

export function CinematicCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const site = document.querySelector<HTMLElement>("[data-site]");
    if (!canvas || !site) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const navigatorHints = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    const constrainedDevice = Boolean(
      navigatorHints.connection?.saveData ||
      (navigatorHints.deviceMemory && navigatorHints.deviceMemory <= 4),
    );
    const pointer = { x: innerWidth * 0.5, y: innerHeight * 0.5 };
    let scene = site.dataset.scene ?? "hero";
    let width = 0, height = 0, dpr = 1, frame = 0, resizeFrame = 0, running = true;
    let lastDraw = Number.NEGATIVE_INFINITY;
    let embers: Ember[] = [];

    const resize = () => {
      dpr = Math.min(devicePixelRatio, constrainedDevice || !finePointer ? 1.2 : 1.5);
      width = innerWidth;
      height = innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const particleCount = constrainedDevice ? 12 : width < 700 ? 16 : width < 1200 ? 24 : 32;
      embers = Array.from({ length: particleCount }, (_, index) => ({
        x: (index * 197.3) % width, y: (index * 113.7) % height,
        size: 0.4 + (index % 5) * 0.32, speed: 0.08 + (index % 7) * 0.025,
        drift: ((index % 3) - 1) * 0.05, phase: index * 0.71,
      }));
    };
    const scheduleResize = () => {
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        resize();
        if (reduced) draw(performance.now());
      });
    };
    const move = (event: PointerEvent) => { pointer.x = event.clientX; pointer.y = event.clientY; };
    const draw = (time = 0) => {
      const minimumFrameTime = constrainedDevice || !finePointer ? 1000 / 30 : 1000 / 45;
      if (!reduced && time - lastDraw < minimumFrameTime) {
        if (running) frame = requestAnimationFrame(draw);
        return;
      }
      lastDraw = time;
      context.clearRect(0, 0, width, height);
      const [r, g, b] = sceneColors[scene] ?? sceneColors.hero;
      const lightX = scene === "hero" ? width * 0.5 : pointer.x;
      const lightY = scene === "hero" ? height * 0.88 : pointer.y;
      const glow = context.createRadialGradient(lightX, lightY, 0, lightX, lightY, Math.min(width, height) * 0.44);
      glow.addColorStop(0, `rgba(${r},${g},${b},.18)`);
      glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";
      embers.forEach((ember) => {
        if (!reduced) {
          ember.y -= ember.speed * (scene === "lab" ? 2.2 : 1);
          ember.x += ember.drift + Math.sin(time * 0.0005 + ember.phase) * 0.04;
        }
        if (ember.y < -8) { ember.y = height + 8; ember.x = (ember.x + width * 0.37) % width; }
        const pulse = 0.35 + Math.sin(time * 0.001 + ember.phase) * 0.18;
        context.beginPath();
        context.fillStyle = `rgba(${r},${g},${b},${pulse})`;
        context.arc(ember.x, ember.y, ember.size, 0, Math.PI * 2);
        context.fill();
      });
      context.globalCompositeOperation = "source-over";
      if (running && !reduced) frame = requestAnimationFrame(draw);
    };
    const sceneObserver = new MutationObserver(() => {
      scene = site.dataset.scene ?? "hero";
      if (reduced) draw(performance.now());
    });
    const visibility = () => {
      running = !document.hidden;
      if (running && !reduced) {
        cancelAnimationFrame(frame);
        lastDraw = Number.NEGATIVE_INFINITY;
        frame = requestAnimationFrame(draw);
      } else if (!running) {
        cancelAnimationFrame(frame);
      }
    };

    resize();
    draw();
    addEventListener("resize", scheduleResize, { passive: true });
    if (finePointer) addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    sceneObserver.observe(site, { attributes: true, attributeFilter: ["data-scene"] });
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      removeEventListener("resize", scheduleResize);
      if (finePointer) removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", visibility);
      sceneObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
