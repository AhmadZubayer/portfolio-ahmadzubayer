"use client";

import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import background from "@/library/background.json";

export default function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, strength: 0, targetStrength: 0 };
    let frameId = 0;

    const drawBlob = (x: number, y: number, radius: number, color: string, opacity: number) => {
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, `${color}00`);
      context.globalAlpha = opacity;
      context.fillStyle = gradient;
      context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    };

    const draw = (time: number) => {
      const { width, height } = canvas;
      const size = Math.max(width, height);
      const t = time * background.speed;

      pointer.x += (pointer.targetX - pointer.x) * background.glow.ease;
      pointer.y += (pointer.targetY - pointer.y) * background.glow.ease;
      pointer.strength += (pointer.targetStrength - pointer.strength) * background.glow.ease;

      context.clearRect(0, 0, width, height);

      background.blobs.forEach((blob) => {
        const x = blob.x + Math.sin(t + blob.phase) * blob.driftX + (pointer.x - 0.5) * background.parallax;
        const y = blob.y + Math.cos(t * 0.8 + blob.phase) * blob.driftY + (pointer.y - 0.5) * background.parallax;
        drawBlob(x * width, y * height, blob.radius * size, blob.color, background.opacity);
      });

      drawBlob(
        pointer.x * width,
        pointer.y * height,
        background.glow.radius * size,
        background.glow.color,
        background.glow.opacity * pointer.strength
      );
      context.globalAlpha = 1;

      if (!reduceMotion) {
        frameId = requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      canvas.width = Math.round(window.innerWidth * background.resolution);
      canvas.height = Math.round(window.innerHeight * background.resolution);

      if (reduceMotion) {
        draw(0);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX / window.innerWidth;
      pointer.targetY = event.clientY / window.innerHeight;
      pointer.targetStrength = 1;
    };

    const handlePointerLeave = () => {
      pointer.targetStrength = 0;
    };

    resize();
    frameId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("blur", handlePointerLeave);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", handlePointerLeave);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return <Box component="canvas" ref={canvasRef} aria-hidden="true" className={`mesh-background ${background.className}`} />;
}
