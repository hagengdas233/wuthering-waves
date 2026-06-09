"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  s: number;
  a: number;
};

export default function TideCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const currentCanvas = canvasRef.current;
    const currentContext = currentCanvas?.getContext("2d");

    if (!currentCanvas || !currentContext) {
      return;
    }

    const canvas = currentCanvas;
    const ctx = currentContext;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: Math.round(width / 18) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.4 + 0.5,
        s: Math.random() * 0.65 + 0.18,
        a: Math.random() * Math.PI * 2,
      }));
    }

    function wave(t: number, offset: number, color: string, amp: number, speed: number) {
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 18) {
        const y =
          height * offset +
          Math.sin(x * 0.008 + t * speed) * amp +
          Math.sin(x * 0.021 + t * speed * 0.68) * amp * 0.42;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    function draw(time: number) {
      const t = time * 0.001;
      ctx.clearRect(0, 0, width, height);

      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "rgba(7, 21, 31, .20)");
      sky.addColorStop(0.55, "rgba(5, 12, 18, .65)");
      sky.addColorStop(1, "rgba(1, 4, 7, .95)");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        p.y -= p.s;
        p.x += Math.sin(t + p.a) * 0.25;
        if (p.y < -10) p.y = height + 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(130, 222, 255, .38)";
        ctx.fill();
      }

      wave(t, 0.64, "rgba(84, 214, 255, .10)", 34, 0.9);
      wave(t, 0.72, "rgba(242, 199, 110, .08)", 26, 1.2);
      wave(t, 0.8, "rgba(2, 8, 12, .78)", 30, 1.45);

      ctx.save();
      ctx.translate(width * 0.76, height * 0.28);
      ctx.rotate(t * 0.12);
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, 88 + i * 36, 18 + i * 7, i * 0.75, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(84, 214, 255, ${0.22 - i * 0.035})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();

      frame = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    frame = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas id="tideCanvas" ref={canvasRef} aria-hidden="true" />;
}
