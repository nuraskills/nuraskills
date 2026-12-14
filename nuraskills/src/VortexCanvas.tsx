
import { useEffect, useRef, useState } from 'react';
import './VortexCanvas.css';

const FIN_COUNT = 196;
const POINT_COUNT = 41;

const WORDS = ['Skills', 'Systems', 'Future'];

export function VortexTypewriter() {
  const [word, setWord] = useState('Skills');

  useEffect(() => {
    let frame = 0;
    let previous = '';
    let start = performance.now();

    const durations = WORDS.map(value => ({
      hold: 2200,
      erase: value.length * 65,
      blank: 260,
      type: value.length * 105,
      pause: 180
    }));

    const cycle = durations.reduce(
      (sum, item) => sum + item.hold + item.erase + item.blank + item.type + item.pause,
      0
    );

    const animate = (now: number) => {
      let elapsed = (now - start) % cycle;
      let visible = '';

      for (let i = 0; i < WORDS.length; i++) {
        const value = WORDS[i];
        const timing = durations[i];
        const total = timing.hold + timing.erase + timing.blank + timing.type + timing.pause;

        if (elapsed >= total) {
          elapsed -= total;
          continue;
        }

        if (elapsed < timing.hold) {
          visible = value;
        } else if (elapsed < timing.hold + timing.erase) {
          const removed = Math.floor((elapsed - timing.hold) / 65) + 1;
          visible = value.slice(0, Math.max(0, value.length - removed));
        } else if (elapsed < timing.hold + timing.erase + timing.blank) {
          visible = '';
        } else if (elapsed < timing.hold + timing.erase + timing.blank + timing.type) {
          const typed = Math.floor(
            (elapsed - timing.hold - timing.erase - timing.blank) / 105
          ) + 1;
          visible = value.slice(0, Math.min(value.length, typed));
        } else {
          visible = value;
        }
        break;
      }

      if (visible !== previous) {
        previous = visible;
        setWord(visible);
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <span className="nura-type-line">
      <span className="nura-type-word">{word}</span>
      <span className="nura-type-caret" aria-hidden="true" />
    </span>
  );
}

export default function VortexCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !wrap || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 1;
    let height = 1;
    let dpr = 1;
    let raf = 0;
    let start = performance.now();
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let visible = !document.hidden;

    const clamp = (v: number, min: number, max: number) =>
      Math.max(min, Math.min(max, v));

    const smoothstep = (a: number, b: number, x: number) => {
      const t = clamp((x - a) / (b - a), 0, 1);
      return t * t * (3 - 2 * t);
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now(), true);

      if (!reducedMotion.matches && visible) startLoop();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      pointerX = clamp(((event.clientX - rect.left) / width - 0.5) * 2, -1, 1);
      pointerY = clamp(((event.clientY - rect.top) / height - 0.5) * 2, -1, 1);
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    function draw(now: number, still = false) {
      if (!ctx) return;

      const u = Math.min(width / 1440, height / 960);
      const inner = 435 * u;
      const outer = 652 * u;
      const elapsed = still ? 0 : (now - start) / 1000;
      const spin = elapsed * 0.06;
      const curl = 0.42 * (1 + 0.12 * Math.sin(elapsed * 0.55));

      smoothX += (pointerX - smoothX) * 0.035;
      smoothY += (pointerY - smoothY) * 0.035;

      const cx = width / 2 + 34 * u + smoothX * 14 * u;
      const cy = -212 * u + smoothY * 10 * u;

      ctx.clearRect(0, 0, width, height);

      // Warm ambient light in the ring.
      const ambient = ctx.createRadialGradient(cx, cy, inner * 0.88, cx, cy, outer * 1.12);
      ambient.addColorStop(0, 'rgba(80, 5, 23, 0)');
      ambient.addColorStop(0.28, 'rgba(170, 18, 53, 0.23)');
      ambient.addColorStop(0.62, 'rgba(245, 58, 79, 0.17)');
      ambient.addColorStop(0.86, 'rgba(255, 119, 69, 0.12)');
      ambient.addColorStop(1, 'rgba(255, 119, 69, 0)');
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, width, height);

      // Soft outer bloom.
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.shadowColor = '#ff315f';
      ctx.shadowBlur = 34 * u;
      const halo = ctx.createRadialGradient(cx, cy, outer * 0.78, cx, cy, outer * 1.14);
      halo.addColorStop(0, 'rgba(255, 55, 91, 0)');
      halo.addColorStop(0.6, 'rgba(255, 54, 95, 0.15)');
      halo.addColorStop(0.82, 'rgba(255, 130, 72, 0.12)');
      halo.addColorStop(1, 'rgba(255, 130, 72, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, outer * 1.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // The dark centre keeps the vortex hollow.
      const hole = ctx.createRadialGradient(cx, cy, inner * 0.04, cx, cy, inner * 1.02);
      hole.addColorStop(0, '#030204');
      hole.addColorStop(0.78, '#050205');
      hole.addColorStop(0.94, '#100309');
      hole.addColorStop(1, 'rgba(35, 4, 17, 0)');
      ctx.fillStyle = hole;
      ctx.beginPath();
      ctx.arc(cx, cy, inner * 1.04, 0, Math.PI * 2);
      ctx.fill();

      // Draw each curved metallic fin.
      for (let i = 0; i < FIN_COUNT; i++) {
        const base = (i / FIN_COUNT) * Math.PI * 2 + spin;
        const phase = i * 0.17;
        const left: { x: number; y: number }[] = [];
        const right: { x: number; y: number }[] = [];

        for (let j = 0; j < POINT_COUNT; j++) {
          const q = j / (POINT_COUNT - 1);
          const eased = smoothstep(0, 0.28, q);
          const radius = inner + (outer - inner) * q;
          const bend = curl * Math.sin(q * Math.PI) + 0.035 * Math.sin(phase + q * 5);
          const angle = base + bend;
          const r = radius + Math.sin(phase + q * 8) * 2.5 * u;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r * 1.03;
          const half = (0.18 + 3.25 * eased * (1 - 0.24 * q)) * u;

          const tangentX = -Math.sin(angle);
          const tangentY = Math.cos(angle) * 1.03;
          const normalLength = Math.hypot(tangentX, tangentY) || 1;
          const nx = tangentX / normalLength;
          const ny = tangentY / normalLength;

          left.push({ x: x + nx * half, y: y + ny * half });
          right.push({ x: x - nx * half, y: y - ny * half });
        }

        const path = new Path2D();
        path.moveTo(left[0].x, left[0].y);
        for (let j = 1; j < left.length; j++) path.lineTo(left[j].x, left[j].y);
        for (let j = right.length - 1; j >= 0; j--) path.lineTo(right[j].x, right[j].y);
        path.closePath();

        const grad = ctx.createLinearGradient(
          left[0].x, left[0].y,
          left[left.length - 1].x, left[left.length - 1].y
        );

        grad.addColorStop(0, '#3b0718');
        grad.addColorStop(0.18, '#9d123b');
        grad.addColorStop(0.43, '#f04470');
        grad.addColorStop(0.68, '#ff795c');
        grad.addColorStop(0.88, '#ffb16d');
        grad.addColorStop(1, '#5d1029');

        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.82 + 0.18 * Math.sin(phase);
        ctx.fill(path);

        ctx.globalAlpha = 0.4;
        ctx.strokeStyle = i % 3 === 0 ? '#ffb2a1' : '#ff5579';
        ctx.lineWidth = 0.55 * u;
        ctx.stroke(path);
      }

      ctx.globalAlpha = 1;

      // Fine luminous inner rim.
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, inner, inner * 1.03, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 91, 119, 0.32)';
      ctx.lineWidth = 1.2 * u;
      ctx.shadowColor = '#ff315f';
      ctx.shadowBlur = 16 * u;
      ctx.stroke();
      ctx.restore();
    }

    function animate(now: number) {
      if (!visible || reducedMotion.matches) return;
      draw(now);
      raf = requestAnimationFrame(animate);
    }

    function startLoop() {
      cancelAnimationFrame(raf);
      if (!visible || reducedMotion.matches) return;
      raf = requestAnimationFrame(animate);
    }

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible) {
        start = performance.now();
        if (reducedMotion.matches) draw(start, true);
        else startLoop();
      } else {
        cancelAnimationFrame(raf);
      }
    };

    const onMotionChange = () => {
      cancelAnimationFrame(raf);
      if (reducedMotion.matches) draw(performance.now(), true);
      else if (visible) {
        start = performance.now();
        startLoop();
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(wrap);
    wrap.addEventListener('pointermove', onPointerMove);
    wrap.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);
    reducedMotion.addEventListener('change', onMotionChange);

    resize();
    if (!reducedMotion.matches && visible) startLoop();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div className="hero-vortex" ref={wrapRef} aria-hidden="true">
      <canvas className="vortex-canvas" ref={canvasRef} />
    </div>
  );
}
