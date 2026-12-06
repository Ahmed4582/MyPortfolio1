import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Generative identity: a particle field that drifts through a flow field,
 * then assembles into the "AN" monogram, holds, and releases again.
 *
 * - Canvas 2D, zero dependencies (replaced a ~230 KB gzip WebGL stack).
 * - Colours come from the CSS tokens, so the identity stays in one place.
 * - Pauses when off-screen or when the tab is hidden.
 * - Reduced motion renders a single, settled frame.
 */

const PERIOD = 11;
const MONOGRAM = "AN";

const smooth = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

/** 0 → drifting, 1 → assembled. */
const formAmount = (seconds: number) => {
  const c = seconds % PERIOD;
  if (c < 2.6) return 0;
  if (c < 4.4) return smooth((c - 2.6) / 1.8);
  if (c < 8.2) return 1;
  if (c < 9.6) return 1 - smooth((c - 8.2) / 1.4);
  return 0;
};

const flowAngle = (x: number, y: number, t: number) =>
  (Math.sin(x * 0.0042 + t * 0.35) + Math.cos(y * 0.0051 - t * 0.27) + Math.sin((x + y) * 0.0023 + t * 0.18)) * 1.4;

interface Group {
  color: string;
  alpha: number;
  start: number;
  end: number;
}

interface Field {
  width: number;
  height: number;
  count: number;
  x: Float32Array;
  y: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  tx: Float32Array;
  ty: Float32Array;
  targeted: Uint8Array;
  groups: Group[];
}

const readToken = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

const sampleMonogram = (width: number, height: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(width));
  canvas.height = Math.max(1, Math.floor(height));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return [];
  // On wide canvases the monogram sits right of centre so it never collides with the headline.
  const wide = width > 640;
  const size = wide ? Math.min(height * 0.5, width * 0.36) : Math.min(height * 0.5, width * 0.6);
  const centerX = wide ? width * 0.64 : width / 2;
  context.fillStyle = "#fff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `800 ${size}px 'Manrope Variable', system-ui, sans-serif`;
  context.fillText(MONOGRAM, centerX, height * 0.5 + size * 0.04);

  const step = Math.max(4, Math.round(width / 160));
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const points: [number, number][] = [];
  for (let y = 0; y < canvas.height; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      if ((data[(y * canvas.width + x) * 4 + 3] ?? 0) > 128) points.push([x, y]);
    }
  }
  for (let i = points.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j]!, points[i]!];
  }
  return points;
};

const createField = (width: number, height: number): Field => {
  const points = sampleMonogram(width, height);
  const cap = width < 640 ? 900 : 2200;
  const targetedCount = Math.min(points.length, Math.round(cap * 0.78));
  const ambientCount = Math.min(cap - targetedCount, Math.round(targetedCount * 0.4) + 80);
  const count = targetedCount + ambientCount;

  const field: Field = {
    width,
    height,
    count,
    x: new Float32Array(count),
    y: new Float32Array(count),
    vx: new Float32Array(count),
    vy: new Float32Array(count),
    tx: new Float32Array(count),
    ty: new Float32Array(count),
    targeted: new Uint8Array(count),
    groups: [],
  };

  const fg = readToken("--fg", "#eceae4");
  const signal = readToken("--signal", "#d4ff3a");
  const iris = readToken("--iris", "#8b7cff");

  // Particles are laid out contiguously by colour so each frame needs only a handful of fillStyle changes.
  const signalCount = Math.round(targetedCount * 0.12);
  const irisCount = Math.round(targetedCount * 0.08);
  const plan: Omit<Group, "start" | "end">[] = [
    { color: fg, alpha: 0.22 },
    { color: fg, alpha: 0.78 },
    { color: signal, alpha: 0.95 },
    { color: iris, alpha: 0.9 },
  ];
  const sizes = [ambientCount, targetedCount - signalCount - irisCount, signalCount, irisCount];

  let cursor = 0;
  plan.forEach((group, index) => {
    const size = sizes[index] ?? 0;
    field.groups.push({ ...group, start: cursor, end: cursor + size });
    cursor += size;
  });

  let pointIndex = 0;
  for (let i = 0; i < count; i += 1) {
    field.x[i] = Math.random() * width;
    field.y[i] = Math.random() * height;
    if (i >= ambientCount) {
      const point = points[pointIndex];
      pointIndex += 1;
      if (point) {
        field.tx[i] = point[0];
        field.ty[i] = point[1];
        field.targeted[i] = 1;
      }
    }
  }
  return field;
};

export const SignalField = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !host || !context) return undefined;

    const ink = readToken("--ink", "#0b0c0e");
    const pointer = { x: -9999, y: -9999 };
    let field: Field | null = null;
    let frame = 0;
    let visible = true;
    let disposed = false;
    const startedAt = performance.now();

    const paint = (settled: boolean) => {
      if (!field) return;
      context.globalAlpha = settled ? 1 : 0.24;
      context.fillStyle = ink;
      context.fillRect(0, 0, field.width, field.height);
      for (const group of field.groups) {
        context.globalAlpha = group.alpha;
        context.fillStyle = group.color;
        for (let i = group.start; i < group.end; i += 1) {
          context.fillRect(field.x[i]!, field.y[i]!, 1.6, 1.6);
        }
      }
      context.globalAlpha = 1;
    };

    const settle = () => {
      if (!field) return;
      for (let i = 0; i < field.count; i += 1) {
        if (field.targeted[i]) {
          field.x[i] = field.tx[i]!;
          field.y[i] = field.ty[i]!;
        }
      }
      paint(true);
    };

    const step = (now: number) => {
      frame = 0;
      if (!field || disposed) return;
      const t = (now - startedAt) / 1000;
      const form = formAmount(t);
      const { width, height } = field;

      for (let i = 0; i < field.count; i += 1) {
        const x = field.x[i]!;
        const y = field.y[i]!;
        const angle = flowAngle(x, y, t);
        let ax = Math.cos(angle) * 0.32;
        let ay = Math.sin(angle) * 0.32;

        if (field.targeted[i]) {
          ax = ax * (1 - form) + (field.tx[i]! - x) * 0.05 * form;
          ay = ay * (1 - form) + (field.ty[i]! - y) * 0.05 * form;
        }

        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distanceSq = dx * dx + dy * dy;
        if (distanceSq < 8100 && distanceSq > 0.01) {
          const distance = Math.sqrt(distanceSq);
          const push = (1 - distance / 90) * 2.4;
          ax += (dx / distance) * push;
          ay += (dy / distance) * push;
        }

        const vx = (field.vx[i]! + ax) * 0.86;
        const vy = (field.vy[i]! + ay) * 0.86;
        let nx = x + vx;
        let ny = y + vy;

        if (!field.targeted[i] || form < 0.02) {
          if (nx < 0) nx += width;
          else if (nx > width) nx -= width;
          if (ny < 0) ny += height;
          else if (ny > height) ny -= height;
        }

        field.vx[i] = vx;
        field.vy[i] = vy;
        field.x[i] = nx;
        field.y[i] = ny;
      }

      paint(false);
      schedule();
    };

    const schedule = () => {
      if (!frame && visible && !disposed && !reduceMotion && document.visibilityState === "visible") {
        frame = requestAnimationFrame(step);
      }
    };

    const build = async () => {
      const rect = host.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      try {
        await Promise.race([
          document.fonts.load("800 100px 'Manrope Variable'"),
          new Promise((resolve) => setTimeout(resolve, 1200)),
        ]);
      } catch {
        /* sample with the fallback font */
      }
      if (disposed) return;
      field = createField(rect.width, rect.height);
      canvas.dataset.state = reduceMotion ? "static" : "running";
      if (reduceMotion) settle();
      else schedule();
    };

    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = 0;
      void build();
    });
    resizeObserver.observe(host);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      schedule();
    });
    intersection.observe(canvas);

    const onVisibility = () => schedule();
    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!field || reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      if (px < 0 || py < 0 || px > rect.width || py > rect.height) return;
      for (let i = 0; i < field.count; i += 1) {
        const dx = field.x[i]! - px;
        const dy = field.y[i]! - py;
        const distance = Math.max(12, Math.hypot(dx, dy));
        const impulse = Math.min(14, 1800 / distance);
        field.vx[i] = field.vx[i]! + (dx / distance) * impulse;
        field.vy[i] = field.vy[i]! + (dy / distance) * impulse;
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" data-testid="signal-field" />;
};
