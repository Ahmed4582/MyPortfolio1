import { useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import { LazyMotion, domAnimation, m } from "framer-motion";

const CODE_PANELS = [
  { label: "JS", code: "const app = createInterface();", className: "one", x: 228, y: 112, rx: 6, ry: 12, rz: -3 },
  { label: "CSS", code: ".app { display: grid; }", className: "two", x: -220, y: 18, rx: -7, ry: -15, rz: 3 },
  { label: "JSX", code: "<Interface />", className: "three", x: 178, y: -112, rx: 9, ry: 10, rz: 2 },
];

const DESKTOP_TIMING = {
  duration: 3.05,
  compileAt: 2.35,
  openAt: 2.56,
  revealAt: 2880,
  completeAt: 3130,
  panelAppearAt: 0.25,
  panelStagger: 0.11,
  panelEntrance: 0.28,
  panelCollapseAt: 1.57,
  panelAbsorbAt: 1.86,
  panelAbsorbStagger: 0.06,
};
const MOBILE_TIMING = {
  duration: 2.18,
  compileAt: 1.64,
  openAt: 1.79,
  revealAt: 2000,
  completeAt: 2260,
  panelAppearAt: 0.2,
  panelStagger: 0.08,
  panelEntrance: 0.2,
  panelCollapseAt: 1.15,
  panelAbsorbAt: 1.36,
  panelAbsorbStagger: 0.05,
};

const CodeIntroOverlay = ({ onRevealStart, onComplete }) => {
  const isCompact = useMemo(
    () => window.matchMedia("(max-width: 767px), (pointer: coarse)").matches,
    [],
  );
  const timing = isCompact ? MOBILE_TIMING : DESKTOP_TIMING;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("intro-scroll-lock");

    const revealTimer = window.setTimeout(() => {
      root.classList.remove("intro-scroll-lock");
      onRevealStart();
    }, timing.revealAt);
    const completeTimer = window.setTimeout(onComplete, timing.completeAt);
    const safetyTimer = window.setTimeout(() => {
      root.classList.remove("intro-scroll-lock");
      onRevealStart();
      onComplete();
    }, timing.completeAt + 500);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(completeTimer);
      window.clearTimeout(safetyTimer);
      root.classList.remove("intro-scroll-lock");
    };
  }, [onComplete, onRevealStart, timing.completeAt, timing.revealAt]);

  return (
    <LazyMotion features={domAnimation}>
      <div className={`code-core-intro${isCompact ? " code-core-intro--compact" : ""}`} data-testid="code-intro-overlay" aria-hidden="true">
        <m.div
          className="code-core-intro__curtain code-core-intro__curtain--left"
          animate={{ x: ["0%", "0%", "-102%"] }}
          transition={{ duration: timing.duration, times: [0, timing.openAt / timing.duration, 1], ease: [0.76, 0, 0.24, 1] }}
        />
        <m.div
          className="code-core-intro__curtain code-core-intro__curtain--right"
          animate={{ x: ["0%", "0%", "102%"] }}
          transition={{ duration: timing.duration, times: [0, timing.openAt / timing.duration, 1], ease: [0.76, 0, 0.24, 1] }}
        />
        <m.div
          className="code-core-intro__atmosphere"
          animate={{ opacity: [0.66, 0.95, 0.95, 0] }}
          transition={{ duration: timing.duration, times: [0, 0.3, timing.openAt / timing.duration, 1], ease: "easeInOut" }}
        />

        <div className="code-core-intro__stage">
          {CODE_PANELS.map((panel, index) => (
            (() => {
              const appearAt = timing.panelAppearAt + index * timing.panelStagger;
              const absorbAt = timing.panelAbsorbAt + index * timing.panelAbsorbStagger;
              const panelDuration = absorbAt - appearAt;

              return (
                <m.div
                  key={panel.label}
                  className={`code-panel code-panel--${panel.className}`}
                  initial={{ opacity: 0, scale: 0.72, z: -70, filter: "blur(2px)" }}
                  animate={{
                    opacity: [0, 0.96, 0.96, 0.82, 0],
                    scale: [0.72, 1, 1, 0.72, 0.06],
                    x: [0, 0, 0, panel.x * 0.45, panel.x],
                    y: [8, 0, 0, panel.y * 0.45, panel.y],
                    z: [-70, 0, 0, 16, 42],
                    rotateX: [panel.rx * 1.6, panel.rx, panel.rx, panel.rx * 0.45, 0],
                    rotateY: [panel.ry * 1.45, panel.ry, panel.ry, panel.ry * -0.4, 0],
                    rotateZ: [panel.rz * 1.4, panel.rz, panel.rz, panel.rz * 0.4, 0],
                    filter: ["blur(2px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(1px)"],
                  }}
                  transition={{
                    delay: appearAt,
                    duration: panelDuration,
                    times: [
                      0,
                      timing.panelEntrance / panelDuration,
                      (timing.panelCollapseAt - appearAt) / panelDuration,
                      0.88,
                      1,
                    ],
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span>{panel.label}</span>
                  <code>{panel.code}</code>
                </m.div>
              );
            })()
          ))}

          <m.div
            className="code-core"
            initial={{ opacity: 0, scale: 0.7, rotateX: 12, rotateY: -16, rotateZ: -2 }}
            animate={{
              opacity: [0, 1, 1, 1],
              scale: [0.7, 1, 1, 1.08],
              rotateX: [12, 0, 0.8, 0],
              rotateY: [-16, 0, -1.2, 0],
              rotateZ: [-2, 0, 0.4, 0],
            }}
            transition={{ duration: timing.duration, times: [0, 0.34 / timing.duration, timing.openAt / timing.duration, 1], ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="code-core__depth" />
            <div className="code-core__module">
              {[["a", -1, -1], ["b", 1, -1], ["c", -1, 1], ["d", 1, 1]].map(([name, x, y]) => (
                <m.span
                  key={name}
                  className={`code-core__gate code-core__gate--${name}`}
                  animate={{ x: [0, 0, x * (isCompact ? 180 : 320)], y: [0, 0, y * (isCompact ? 150 : 250)], scale: [1, 1, isCompact ? 3.6 : 5.2], opacity: [1, 1, 0] }}
                  transition={{ duration: timing.duration - timing.openAt, delay: timing.openAt, times: [0, 0.18, 1], ease: [0.76, 0, 0.24, 1] }}
                />
              ))}
            </div>
            <m.div
              className="code-core__inner"
              animate={{ rotate: [0, 0.8, -0.6, 0], opacity: [0.78, 0.94, 0.86, 0] }}
              transition={{ duration: timing.duration, times: [0.45, 0.62, timing.openAt / timing.duration, 1], ease: "easeInOut" }}
            />
            <m.div
              className="code-core__signal"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: [0, 1, 0], scaleX: [0, 1, 1.15] }}
              transition={{ delay: timing.compileAt, duration: isCompact ? 0.17 : 0.23, times: [0, 0.42, 1], ease: "easeOut" }}
            />
          </m.div>
        </div>
      </div>
    </LazyMotion>
  );
};

CodeIntroOverlay.propTypes = {
  onRevealStart: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
};

export default CodeIntroOverlay;
