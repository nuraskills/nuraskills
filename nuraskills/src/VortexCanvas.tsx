
import { useEffect, useRef } from 'react';
import './VortexCanvas.css';

const TAU = Math.PI * 2;
const FIN_COUNT = 196;
const POINT_COUNT = 41;

type Point = {
  x: number;
  y: number;
  width: number;
};

export default function VortexCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas?.getContext('2d');

    if (!canvas || !container || !ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let startTime = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let visible = !document.hidden;

    const resize = () => {
      const rect = container.getBoundingClientRect();

      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0, true);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();

      pointerX = ((event.clientX - rect.left) / width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    const smoothstep = (a: number, b: number, value: number) => {
      const x = Math.max(0, Math.min(1, (value - a) / (b - a)));
      return x * x * (3 - 2 * x);
    };

    function draw(time: number, still = false) {
      if (!ctx || !width || !height) return;

      const unit = Math.min(width, height) / 1304;
      const outerRadius = Math.min(width, height) * 0.47;
      const innerRadius = outerRadius * (435 / 652);

      const cx = width / 2 + smoothX * 14 * unit;
      const cy = height * 0.49 + smoothY * 10 * unit;

      const elapsed = still ? 0 : time / 1000;
      const spin = 0.06 * elapsed;
      const curl = 0.42 * (1 + 0.12 * Math.sin(0.55 * elapsed));

      ctx.clearRect(0, 0, width, height);

      // Deep blue ambient light in the annulus.
      const ambient = ctx.createRadialGradient(
        cx, cy, innerRadius,
        cx, cy, outerRadius
      );

      ambient.addColorStop(0, 'rgba(6,59,130,0.35)');
      ambient.addColorStop(0.4, 'rgba(2,20,55,0.48)');
      ambient.addColorStop(0.75, 'rgba(7,95,229,0.24)');
      ambient.addColorStop(1, 'rgba(22,139,255,0.12)');

      ctx.beginPath();
      ctx.arc(cx, cy, outerRadius, 0, TAU);
      ctx.arc(cx, cy, innerRadius, 0, TAU, true);
      ctx.fillStyle = ambient;
      ctx.fill('evenodd');

      // Outer electric-blue halo.
      const outerGlow = ctx.createRadialGradient(
        cx, cy, outerRadius * 0.91,
        cx, cy, outerRadius * 1.2
      );

      outerGlow.addColorStop(0, 'rgba(7,95,229,0)');
      outerGlow.addColorStop(0.56, 'rgba(22,139,255,0.18)');
      outerGlow.addColorStop(0.78, 'rgba(22,139,255,0.09)');
      outerGlow.addColorStop(1, 'rgba(7,95,229,0)');

      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, outerRadius * 1.2, 0, TAU);
      ctx.fill();

      // Soft inner metallic reflection.
      const innerGlow = ctx.createRadialGradient(
        cx, cy, innerRadius * 0.83,
        cx, cy, innerRadius * 1.18
      );

      innerGlow.addColorStop(0, 'rgba(2,11,27,0)');
      innerGlow.addColorStop(0.78, 'rgba(140,207,255,0.08)');
      innerGlow.addColorStop(1, 'rgba(140,207,255,0)');

      ctx.fillStyle = innerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, innerRadius * 1.18, 0, TAU);
      ctx.fill();

      // Metallic radial colour gradients.
      const bodyGradient = ctx.createRadialGradient(
        cx, cy, innerRadius,
        cx, cy, outerRadius
      );

      bodyGradient.addColorStop(0, '#063B82');
      bodyGradient.addColorStop(0.12, '#075FE5');
      bodyGradient.addColorStop(0.4, '#063B82');
      bodyGradient.addColorStop(0.7, '#075FE5');
      bodyGradient.addColorStop(0.9, '#168BFF');
      bodyGradient.addColorStop(1, '#8CCFFF');

      const edgeGradient = ctx.createRadialGradient(
        cx, cy, innerRadius,
        cx, cy, outerRadius
      );

      edgeGradient.addColorStop(0, 'rgba(140,207,255,0.45)');
      edgeGradient.addColorStop(0.12, 'rgba(22,139,255,0.95)');
      edgeGradient.addColorStop(0.28, 'rgba(7,95,229,0.9)');
      edgeGradient.addColorStop(0.55, 'rgba(22,139,255,0.96)');
      edgeGradient.addColorStop(0.8, 'rgba(140,207,255,0.95)');
      edgeGradient.addColorStop(1, 'rgba(190,230,255,0.95)');

      // Draw a subtle outer metallic rim.
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, outerRadius, 0, TAU);
      ctx.strokeStyle = 'rgba(22,139,255,0.48)';
      ctx.lineWidth = 1.6 * unit;
      ctx.shadowColor = '#168BFF';
      ctx.shadowBlur = 18 * unit;
      ctx.stroke();
      ctx.restore();

      // Draw 196 curved turbine fins.
      for (let i = 0; i < FIN_COUNT; i++) {
        const baseAngle = (TAU * i) / FIN_COUNT + spin;
        const points: Point[] = [];

        for (let j = 0; j < POINT_COUNT; j++) {
          const q = j / (POINT_COUNT - 1);
          const radius = innerRadius + (outerRadius - innerRadius) * q;

          const angle =
            baseAngle +
            curl * Math.pow(1 - q, 4.2) +
            0.05 * curl * q * q +
            0.02 * Math.sin(Math.PI * q) *
            Math.sin(3 * baseAngle + 0.4 * elapsed);

          const taper = smoothstep(0, 0.28, q);
          const halfWidth =
            (0.15 + 3.3 * taper * (1 - 0.25 * q)) * unit;

          points.push({
            x: cx + Math.cos(angle) * radius,
            y: cy + Math.sin(angle) * radius * 1.03,
            width: halfWidth
          });
        }

        // Build the ribbon around its centreline.
        const left: { x: number; y: number }[] = [];
        const right: { x: number; y: number }[] = [];

        for (let j = 0; j < points.length; j++) {
          const p = points[j];
          const before = points[Math.max(0, j - 1)];
          const after = points[Math.min(points.length - 1, j + 1)];

          const dx = after.x - before.x;
          const dy = after.y - before.y;
          const length = Math.hypot(dx, dy) || 1;

          const nx = -dy / length;
          const ny = dx / length;

          left.push({
            x: p.x + nx * p.width,
            y: p.y + ny * p.width
          });

          right.push({
            x: p.x - nx * p.width,
            y: p.y - ny * p.width
          });
        }

        ctx.beginPath();

        left.forEach((p, j) => {
          if (j === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });

        for (let j = right.length - 1; j >= 0; j--) {
          ctx.lineTo(right[j].x, right[j].y);
        }

        ctx.closePath();
        ctx.fillStyle = bodyGradient;
        ctx.globalCompositeOperation = 'source-over';
        ctx.fill();

        // Luminous leading edge.
        ctx.beginPath();

        left.forEach((p, j) => {
          if (j === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });

        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = edgeGradient;
        ctx.lineWidth = Math.max(0.65, 1.15 * unit);
        ctx.shadowColor = '#168BFF';
        ctx.shadowBlur = 7 * unit;
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.globalCompositeOperation = 'source-over';
      }

      // Re-establish the bright outer ring.
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, outerRadius, 0, TAU);
      ctx.strokeStyle = 'rgba(140,207,255,0.72)';
      ctx.lineWidth = 1.3 * unit;
      ctx.shadowColor = '#168BFF';
      ctx.shadowBlur = 12 * unit;
      ctx.stroke();
      ctx.restore();

      // Dark central opening.
      const hole = ctx.createRadialGradient(
        cx, cy, innerRadius * 0.05,
        cx, cy, innerRadius * 1.02
      );

      hole.addColorStop(0, '#020B1B');
      hole.addColorStop(0.72, '#020B1B');
      hole.addColorStop(0.94, 'rgba(2,11,27,0.96)');
      hole.addColorStop(1, 'rgba(2,11,27,0)');

      ctx.fillStyle = hole;
      ctx.beginPath();
      ctx.arc(cx, cy, innerRadius * 1.02, 0, TAU);
      ctx.fill();

      // Fine icy-blue inner rim.
      ctx.beginPath();
      ctx.arc(cx, cy, innerRadius, 0, TAU);
      ctx.strokeStyle = 'rgba(140,207,255,0.58)';
      ctx.lineWidth = 1.5 * unit;
      ctx.shadowColor = '#8CCFFF';
      ctx.shadowBlur = 12 * unit;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = 'source-over';
    }

    const animate = (time: number) => {
      if (!startTime) startTime = time;

      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      draw(time - startTime);
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (!visible || reducedMotion.matches || frame) return;
      frame = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const onVisibilityChange = () => {
      visible = !document.hidden;

      if (visible) start();
      else stop();
    };

    const onMotionChange = () => {
      if (reducedMotion.matches) {
        stop();
        draw(0, true);
      } else {
        start();
      }
    };

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(container);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedMotion.addEventListener('change', onMotionChange);
    window.addEventListener('resize', resize);

    resize();

    if (reducedMotion.matches) draw(0, true);
    else start();

    return () => {
      stop();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotion.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-art vortex-art"
      aria-label="Rotating deep electric metallic blue energy vortex"
      role="img"
    >
      <canvas ref={canvasRef} className="vortex-canvas" />
      <span className="vortex-caption">NURASKILLS / ENGINEERING THE FRONTIER</span>
    </div>
  );
}
