'use client';

import { useEffect, useRef } from 'react';
import land from '@/lib/globe-land.json';

// Orthographic 3D projection, drawn without a WebGL runtime or external requests.
export default function HeroGlobe({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext('2d');
    if (!element || !ctx) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;
    let angle = 0.4;
    let previous = 0;
    let size = 132;
    const radians = Math.PI / 180;
    const points = land.map(([lon, lat]) => {
      const phi = lat * radians,
        theta = lon * radians;
      return [
        Math.cos(phi) * Math.sin(theta),
        Math.sin(phi),
        Math.cos(phi) * Math.cos(theta),
      ];
    });
    const mesh: number[][] = [];
    const rows = 15,
      columns = 28;
    for (let row = 0; row <= rows; row++) {
      const phi = -Math.PI / 2 + (row / rows) * Math.PI;
      for (let col = 0; col < columns; col++) {
        const theta =
          (col / columns) * Math.PI * 2 + ((row % 2) * Math.PI) / columns;
        mesh.push([
          Math.cos(phi) * Math.sin(theta),
          Math.sin(phi),
          Math.cos(phi) * Math.cos(theta),
        ]);
      }
    }
    const draw = () => {
      const radius = size * 0.475,
        center = size / 2;
      const cosine = Math.cos(angle),
        sine = Math.sin(angle),
        tilt = 0.14;
      const project = ([x, y, z]: number[]) => {
        const xx = x * cosine + z * sine,
          zz = z * cosine - x * sine;
        return [
          center + xx * radius,
          center - (y * Math.cos(tilt) - zz * Math.sin(tilt)) * radius,
          y * Math.sin(tilt) + zz * Math.cos(tilt),
        ];
      };
      ctx.clearRect(0, 0, size, size);
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#070707';
      ctx.fill();
      const projected = mesh.map(project);
      ctx.lineWidth = 0.45;
      ctx.strokeStyle = '#626262';
      ctx.beginPath();
      const edge = (a: number, b: number) => {
        const p = projected[a],
          q = projected[b];
        if (p[2] < 0 || q[2] < 0) return;
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(q[0], q[1]);
      };
      for (let row = 0; row < rows; row++)
        for (let col = 0; col < columns; col++) {
          const a = row * columns + col,
            b = row * columns + ((col + 1) % columns),
            c = (row + 1) * columns + col,
            d = (row + 1) * columns + ((col + 1) % columns);
          edge(a, b);
          edge(a, c);
          edge(a, d);
          if (row === rows - 1) edge(c, d);
        }
      ctx.stroke();
      for (const point of points) {
        const p = project(point);
        if (p[2] <= 0) continue;
        ctx.globalAlpha = 0.35 + p[2] * 0.6;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(p[0], p[1], Math.max(0.35, size * 0.0042), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const tick = (time: number) => {
      frame = 0;
      if (previous) angle += Math.min(50, time - previous) * 0.00009;
      previous = time;
      draw();
      if (visible && !document.hidden && !media.matches)
        frame = requestAnimationFrame(tick);
    };
    const synchronize = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      draw();
      if (visible && !document.hidden && !media.matches)
        frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      size = element.clientWidth;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      element.width = Math.round(size * dpr);
      element.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      synchronize();
    });
    resize.observe(element);
    observer.observe(element);
    media.addEventListener('change', synchronize);
    document.addEventListener('visibilitychange', synchronize);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      media.removeEventListener('change', synchronize);
      document.removeEventListener('visibilitychange', synchronize);
    };
  }, []);
  return (
    <canvas
      ref={canvas}
      className={className}
      role="img"
      aria-label="Globo terráqueo negro con continentes punteados"
    />
  );
}
