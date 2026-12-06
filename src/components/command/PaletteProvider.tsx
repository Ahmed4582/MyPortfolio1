import { lazy, Suspense, useEffect, useMemo, useState, type ReactNode } from "react";
import { PaletteContext } from "../../lib/palette";

// The palette is code-split: its JavaScript loads on first use, not on page load.
const CommandPalette = lazy(() => import("./CommandPalette"));

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

export const PaletteProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(0);

  const controls = useMemo(() => ({
    open: () => {
      setSession((value) => value + 1);
      setOpen(true);
    },
  }), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const shortcut = (event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey);
      const slash = event.key === "/" && !isTypingTarget(event.target);
      if (!shortcut && !slash) return;
      event.preventDefault();
      if (document.querySelector("dialog[open]") && !open) return;
      if (open) setOpen(false);
      else controls.open();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [controls, open]);

  return (
    <PaletteContext.Provider value={controls}>
      {children}
      {session > 0 && (
        <Suspense fallback={null}>
          <CommandPalette key={session} open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </PaletteContext.Provider>
  );
};
