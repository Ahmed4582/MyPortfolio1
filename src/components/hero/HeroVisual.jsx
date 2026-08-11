import { Component, lazy, Suspense, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useReducedMotion } from "framer-motion";

const HeroScene = lazy(() => import("./HeroScene"));

const supportsWebGL = () => {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
};

const ArtifactFallback = () => (
  <div className="absolute inset-[7%] opacity-55" data-testid="hero-artifact-fallback" aria-hidden="true">
    <div className="absolute inset-[5%] rotate-[18deg] rounded-full border border-portfolio-primary/25" />
    <div className="absolute inset-[17%] -rotate-[34deg] rounded-full border border-portfolio-secondary/30" />
    <div className="absolute inset-[31%] rotate-45 border border-portfolio-text/15" />
    <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-portfolio-primary/55" />
  </div>
);

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

SceneBoundary.propTypes = {
  children: PropTypes.node.isRequired,
  fallback: PropTypes.node.isRequired,
};

const HeroVisual = ({ enabled = true }) => {
  const shouldReduceMotion = useReducedMotion();
  const [canRenderScene, setCanRenderScene] = useState(false);

  useEffect(() => {
    const desktopPointer = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const updateAvailability = () => {
      setCanRenderScene(enabled && !shouldReduceMotion && desktopPointer.matches && supportsWebGL());
    };

    updateAvailability();
    desktopPointer.addEventListener("change", updateAvailability);
    return () => desktopPointer.removeEventListener("change", updateAvailability);
  }, [enabled, shouldReduceMotion]);

  const fallback = <ArtifactFallback />;

  return (
    <div className="pointer-events-none absolute -inset-14 z-0 overflow-hidden opacity-80 sm:-inset-20" aria-hidden="true">
      {canRenderScene ? (
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <HeroScene />
          </Suspense>
        </SceneBoundary>
      ) : fallback}
    </div>
  );
};

HeroVisual.propTypes = {
  enabled: PropTypes.bool,
};

export default HeroVisual;
