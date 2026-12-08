import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { TOKENS_EVENT } from "../../lib/tokens";

/**
 * Generative identity: a particle field that drifts through a flow field, then
 * assembles into a figure, holds, releases — and assembles the next one:
 * a robot (eyes follow the pointer and blink), a neural network, and code.
 *
 * - Canvas 2D, zero dependencies (replaced a ~230 KB gzip WebGL stack).
 * - Shapes are drawn procedurally and sampled into points by role
 *   (outline → fg, accents → signal, details → iris), so colour carries meaning.
 * - Colours come from the CSS tokens and follow them live (see the token playground).
 * - Pauses when off-screen or when the tab is hidden.
 * - Reduced motion renders a single, settled frame.
 */

const PERIOD = 11;
/** Shape order per cycle: the robot returns every other cycle. */
const SEQUENCE = [0, 1, 0, 2];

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

type Point = [number, number];
type Draw = (context: CanvasRenderingContext2D) => void;

interface Eye {
  x: number;
  y: number;
  r: number;
}

interface Shape {
  main: Point[];
  accent: Point[];
  detail: Point[];
  eyes: Eye[];
  center: Point;
}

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
  /** Eye particles: their target is offset by gaze and squashed by blinks. */
  eye: Uint8Array;
  eyeCy: Float32Array;
  groups: Group[];
  shapes: Shape[];
  shape: number;
}

const readToken = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

const shuffle = (points: Point[]) => {
  for (let i = points.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j]!, points[i]!];
  }
  return points;
};

/** Rasterises one drawing and returns its filled pixels on a grid. */
const sampler = (width: number, height: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(width));
  canvas.height = Math.max(1, Math.floor(height));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const step = Math.max(3, Math.round(width / 210));
  return {
    step,
    sample: (draw: Draw): Point[] => {
      if (!context) return [];
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.save();
      context.fillStyle = "#fff";
      context.strokeStyle = "#fff";
      context.lineCap = "round";
      context.lineJoin = "round";
      draw(context);
      context.restore();
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      const points: Point[] = [];
      for (let y = 0; y < canvas.height; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
          if ((data[(y * canvas.width + x) * 4 + 3] ?? 0) > 128) points.push([x, y]);
        }
      }
      return shuffle(points);
    },
  };
};

const roundRect = (context: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  context.beginPath();
  context.roundRect(x, y, w, h, r);
};

/** A friendly, wireframe robot bust; `s` is the bounding size. */
const robot = (cx: number, cy: number, s: number, step: number, sample: (draw: Draw) => Point[]): Shape => {
  const stroke = Math.max(step * 1.15, s * 0.026);
  const headW = s * 0.7;
  const headH = s * 0.48;
  const top = cy - s * 0.3;
  const eyeR = s * 0.056;
  const eyes: Eye[] = [
    { x: cx - s * 0.13, y: top + s * 0.225, r: eyeR },
    { x: cx + s * 0.13, y: top + s * 0.225, r: eyeR },
  ];

  const main = sample((c) => {
    c.lineWidth = stroke;
    roundRect(c, cx - headW / 2, top, headW, headH, s * 0.12); // head
    c.stroke();
    c.lineWidth = stroke * 0.7;
    roundRect(c, cx - s * 0.27, top + s * 0.11, s * 0.54, s * 0.23, s * 0.11); // visor
    c.stroke();
    c.lineWidth = stroke;
    c.beginPath(); // antenna
    c.moveTo(cx, top);
    c.lineTo(cx, top - s * 0.11);
    c.stroke();
    roundRect(c, cx - s * 0.07, top + headH, s * 0.14, s * 0.06, s * 0.02); // neck
    c.stroke();
    c.save(); // shoulders, cropped into a bust
    c.beginPath();
    c.rect(cx - s, top + headH + s * 0.06, s * 2, s * 0.34);
    c.clip();
    roundRect(c, cx - s * 0.46, top + headH + s * 0.08, s * 0.92, s * 0.6, s * 0.2);
    c.stroke();
    c.restore();
  });

  const accent = sample((c) => {
    for (const eye of eyes) {
      c.beginPath();
      c.arc(eye.x, eye.y, eye.r, 0, Math.PI * 2);
      c.fill();
    }
    c.beginPath(); // antenna beacon
    c.arc(cx, top - s * 0.14, s * 0.034, 0, Math.PI * 2);
    c.fill();
  });

  const detail = sample((c) => {
    for (let i = -2; i <= 2; i += 1) {
      roundRect(c, cx + i * s * 0.055 - s * 0.012, top + s * 0.385, s * 0.024, s * 0.05, s * 0.01); // speaker grill
      c.fill();
    }
    for (const side of [-1, 1]) {
      roundRect(c, cx + side * (headW / 2 + s * 0.035) - s * 0.03, top + s * 0.15, s * 0.06, s * 0.17, s * 0.025); // ears
      c.fill();
    }
    c.lineWidth = stroke * 0.8; // chest core
    c.beginPath();
    c.arc(cx, top + headH + s * 0.25, s * 0.045, 0, Math.PI * 2);
    c.stroke();
  });

  return { main, accent, detail, eyes, center: [cx, top + s * 0.225] };
};

/** A small feed-forward network: edges in fg, neurons as signal, outputs as iris. */
const network = (cx: number, cy: number, s: number, step: number, sample: (draw: Draw) => Point[]): Shape => {
  const layers = [3, 5, 5, 2];
  const spanX = s * 0.8;
  const nodes = layers.map((size, layer) =>
    Array.from({ length: size }, (_, i): Point => [cx - spanX / 2 + (spanX * layer) / (layers.length - 1), cy + (i - (size - 1) / 2) * s * 0.17]),
  );
  const r = s * 0.034;
  const main = sample((c) => {
    c.lineWidth = Math.max(step * 0.9, s * 0.008);
    nodes.slice(0, -1).forEach((from, layer) => {
      for (const a of from) {
        for (const b of nodes[layer + 1]!) {
          c.beginPath();
          c.moveTo(a[0], a[1]);
          c.lineTo(b[0], b[1]);
          c.stroke();
        }
      }
    });
  });
  const dots = (list: Point[][]) => (c: CanvasRenderingContext2D) => {
    for (const [x, y] of list.flat()) {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
    }
  };
  return { main, accent: sample(dots(nodes.slice(0, -1))), detail: sample(dots(nodes.slice(-1))), eyes: [], center: [cx, cy] };
};

const code = (cx: number, cy: number, s: number, _step: number, sample: (draw: Draw) => Point[]): Shape => {
  const draw = (text: string) => (c: CanvasRenderingContext2D) => {
    c.font = `800 ${s * 0.5}px 'Manrope Variable', system-ui, sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, cx, cy);
  };
  return { main: sample(draw("< >")), accent: sample(draw("/")), detail: [], eyes: [], center: [cx, cy] };
};

const buildShapes = (width: number, height: number, rtl: boolean) => {
  const { step, sample } = sampler(width, height);
  // On wide canvases the figure sits away from the headline: right of centre in LTR, left in RTL.
  const wide = width > 640;
  const size = wide ? Math.min(height * 0.84, width * 0.56) : Math.min(height * 0.76, width * 0.7);
  const cx = wide ? width * (rtl ? 0.38 : 0.62) : width / 2;
  // Narrow: lift the figure so the caption underneath stays clear.
  const cy = height * (wide ? 0.5 : 0.42);
  return [robot, network, code].map((make) => make(cx, cy, size, step, sample));
};

const colorize = (field: Field) => {
  const fg = readToken("--fg", "#eceae4");
  const signal = readToken("--signal", "#d4ff3a");
  const iris = readToken("--iris", "#8b7cff");
  const colors = [fg, fg, signal, iris];
  field.groups.forEach((group, index) => {
    group.color = colors[index] ?? fg;
  });
};

/** Points each colour group at the matching role of a shape; roles with fewer samples wrap around. */
const target = (field: Field, index: number) => {
  const shape = field.shapes[index];
  field.shape = index;
  if (!shape) return;
  const roles = [shape.main, shape.main, shape.accent, shape.detail];
  field.groups.forEach((group, g) => {
    if (g === 0) return; // ambient particles never form
    const points = roles[g]!.length > 0 ? roles[g]! : shape.main;
    if (points.length === 0) return;
    for (let i = group.start, k = 0; i < group.end; i += 1, k += 1) {
      const [x, y] = points[k % points.length]!;
      field.tx[i] = x;
      field.ty[i] = y;
      const eye = shape.eyes.find((item) => Math.hypot(x - item.x, y - item.y) <= item.r * 1.6);
      field.eye[i] = eye ? 1 : 0;
      field.eyeCy[i] = eye?.y ?? 0;
    }
  });
};

const createField = (width: number, height: number, rtl: boolean): Field => {
  const shapes = buildShapes(width, height, rtl);
  const cap = width < 640 ? 1000 : 2400;
  const available = Math.max(...shapes.map((shape) => shape.main.length + shape.accent.length + shape.detail.length));
  const targetedCount = Math.min(available, Math.round(cap * 0.8));
  const ambientCount = Math.min(cap - targetedCount, Math.round(targetedCount * 0.35) + 80);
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
    eye: new Uint8Array(count),
    eyeCy: new Float32Array(count),
    groups: [],
    shapes,
    shape: 0,
  };

  // Particles are laid out contiguously by colour so each frame needs only a handful of fillStyle changes.
  const signalCount = Math.round(targetedCount * 0.16);
  const irisCount = Math.round(targetedCount * 0.1);
  const alphas = [0.2, 0.8, 1, 0.92];
  const sizes = [ambientCount, targetedCount - signalCount - irisCount, signalCount, irisCount];

  let cursor = 0;
  alphas.forEach((alpha, index) => {
    const size = sizes[index] ?? 0;
    field.groups.push({ color: "#fff", alpha, start: cursor, end: cursor + size });
    cursor += size;
  });
  colorize(field);

  for (let i = 0; i < count; i += 1) {
    field.x[i] = Math.random() * width;
    field.y[i] = Math.random() * height;
    if (i >= ambientCount) field.targeted[i] = 1;
  }
  target(field, SEQUENCE[0]!);
  return field;
};

export const SignalField = ({ className, rtl = false }: { className?: string; rtl?: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !host || !context) return undefined;

    let ink = readToken("--ink", "#0b0c0e");
    const pointer = { x: -9999, y: -9999 };
    let field: Field | null = null;
    let frame = 0;
    let visible = true;
    let disposed = false;
    // Start part-way into the first cycle so the robot assembles soon after load.
    const startedAt = performance.now() - 1400;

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
      const next = SEQUENCE[Math.floor(t / PERIOD) % SEQUENCE.length]!;
      if (next !== field.shape) target(field, next);

      // Gaze: eyes follow the pointer, or look around idly when there is none. Blink every ~4.2s.
      const shape = field.shapes[field.shape];
      const eyeR = shape?.eyes[0]?.r ?? 0;
      const [centerX, centerY] = shape?.center ?? [0, 0];
      const idle = pointer.x < -9000;
      const lookX = idle ? Math.sin(t * 0.6) * 0.8 : Math.max(-1, Math.min(1, (pointer.x - centerX) / (width * 0.35)));
      const lookY = idle ? Math.sin(t * 0.43) * 0.4 : Math.max(-1, Math.min(1, (pointer.y - centerY) / (height * 0.35)));
      const blinkPhase = t % 4.2;
      const blink = blinkPhase < 0.18 ? 1 - 0.88 * Math.sin((Math.PI * blinkPhase) / 0.18) : 1;

      for (let i = 0; i < field.count; i += 1) {
        const x = field.x[i]!;
        const y = field.y[i]!;
        const angle = flowAngle(x, y, t);
        let ax = Math.cos(angle) * 0.32;
        let ay = Math.sin(angle) * 0.32;

        if (field.targeted[i]) {
          let gx = field.tx[i]!;
          let gy = field.ty[i]!;
          if (field.eye[i]) {
            const cy = field.eyeCy[i]!;
            gx += lookX * eyeR * 0.9;
            gy = cy + (gy - cy) * blink + lookY * eyeR * 0.5;
          }
          ax = ax * (1 - form) + (gx - x) * 0.05 * form;
          ay = ay * (1 - form) + (gy - y) * 0.05 * form;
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
        await Promise.race([document.fonts.load("800 100px 'Manrope Variable'"), new Promise((resolve) => setTimeout(resolve, 1200))]);
      } catch {
        /* sample with the fallback font */
      }
      if (disposed) return;
      field = createField(rect.width, rect.height, rtl);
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
    const onTokens = () => {
      ink = readToken("--ink", "#0b0c0e");
      if (!field) return;
      colorize(field);
      if (reduceMotion) paint(true);
    };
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
    window.addEventListener(TOKENS_EVENT, onTokens);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener(TOKENS_EVENT, onTokens);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduceMotion, rtl]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" data-testid="signal-field" />;
};
