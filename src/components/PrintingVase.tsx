"use client";

import { useEffect, useRef, useState } from "react";

const WIDTH = 600;
const HEIGHT = 260;
const LAYERS = 46;
const LAYER_H = 3.8;
const SIDES = 7;
const BED = HEIGHT - 34;
const SECONDS = 9;

// A point on the outline of one layer: a seven-sided vase that twists as it rises.
function point(layer: number, along: number): [number, number] {
  const t = layer / (LAYERS - 1);
  const radius = 62 + 24 * Math.sin(t * Math.PI * 1.7 - 0.3);
  const side = along * SIDES;
  const i = Math.floor(side);
  const corner = (n: number) => {
    const angle = (n / SIDES) * Math.PI * 2 + t * 1.3;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  };
  const [x1, y1] = corner(i);
  const [x2, y2] = corner(i + 1);
  const f = side - i;
  // squash the depth so the circle reads as seen from slightly above
  return [WIDTH / 2 + x1 + (x2 - x1) * f, BED - layer * LAYER_H + (y1 + (y2 - y1) * f) * 0.28];
}

export default function PrintingVase() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const scale = window.devicePixelRatio || 1;
    canvas.width = WIDTH * scale;
    canvas.height = HEIGHT * scale;
    ctx.scale(scale, scale);

    // progress runs from 0 to LAYERS, one unit per layer, bottom up
    function draw(progress: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.fillRect(WIDTH / 2 - 150, BED + 28, 300, 2);

      const current = Math.min(Math.floor(progress), LAYERS - 1);
      const along = Math.min(progress - current, 1);
      ctx.lineWidth = 2.2;
      ctx.lineJoin = "round";
      for (let layer = 0; layer <= current; layer++) {
        const end = layer === current ? along : 1;
        ctx.strokeStyle = `rgba(255,255,255,${0.55 + 0.45 * (layer / LAYERS)})`;
        ctx.beginPath();
        ctx.moveTo(...point(layer, 0));
        for (let i = 1; i <= SIDES; i++) {
          if (i / SIDES < end) ctx.lineTo(...point(layer, i / SIDES));
        }
        ctx.lineTo(...point(layer, end));
        ctx.stroke();
      }

      if (progress >= LAYERS) return;
      const [x, y] = point(current, along);
      ctx.fillStyle = "#fff";
      ctx.fillRect(x - 10, y - 30, 20, 17);
      ctx.fillStyle = "#ffb020";
      ctx.beginPath();
      ctx.moveTo(x - 6, y - 13);
      ctx.lineTo(x + 6, y - 13);
      ctx.lineTo(x, y);
      ctx.fill();
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(LAYERS);
      return;
    }

    let frame = 0;
    let start = 0;
    function tick(now: number) {
      start ||= now;
      const progress = Math.min(((now - start) / (SECONDS * 1000)) * LAYERS, LAYERS);
      draw(progress);
      if (progress < LAYERS) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run]);

  return (
    <button
      type="button"
      onClick={() => setRun((n) => n + 1)}
      aria-label="Replay the animation of a 3D printer printing a vase"
      title="Print it again"
      className="block w-full max-w-xl mx-auto cursor-pointer"
    >
      <canvas ref={canvasRef} className="block w-full h-auto" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }} />
    </button>
  );
}
