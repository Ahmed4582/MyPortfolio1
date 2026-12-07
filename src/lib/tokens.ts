/**
 * Runtime theme tokens. The signal colour is the one token visitors can change
 * (ADR-006 playground); everything — Tailwind utilities, CSS and the canvas — follows it.
 */
export const signalSwatches = [
  { id: "lime", hex: "#d4ff3a", name: "Lime" },
  { id: "cyan", hex: "#5ce1e6", name: "Cyan" },
  { id: "coral", hex: "#ff7a59", name: "Coral" },
  { id: "violet", hex: "#b18cff", name: "Violet" },
  { id: "gold", hex: "#ffc94d", name: "Gold" },
] as const;

export type SignalId = (typeof signalSwatches)[number]["id"];

const STORAGE_KEY = "an:signal";
export const TOKENS_EVENT = "tokens:change";

const toChannels = (hex: string) => {
  const value = Number.parseInt(hex.slice(1), 16);
  return `${(value >> 16) & 255} ${(value >> 8) & 255} ${value & 255}`;
};

export const applySignal = (id: SignalId, persist = true) => {
  const swatch = signalSwatches.find((item) => item.id === id) ?? signalSwatches[0];
  const root = document.documentElement;
  root.style.setProperty("--signal", swatch.hex);
  root.style.setProperty("--signal-rgb", toChannels(swatch.hex));
  root.dataset.signal = swatch.id;
  if (persist) {
    try {
      if (swatch.id === "lime") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, swatch.id);
    } catch {
      /* storage can be unavailable (private mode); the theme still applies for this visit */
    }
  }
  window.dispatchEvent(new Event(TOKENS_EVENT));
};

export const currentSignal = (): SignalId => {
  const id = document.documentElement.dataset.signal;
  return signalSwatches.some((item) => item.id === id) ? (id as SignalId) : "lime";
};

export const applyStoredSignal = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && signalSwatches.some((item) => item.id === stored)) applySignal(stored as SignalId, false);
  } catch {
    /* ignore */
  }
};
