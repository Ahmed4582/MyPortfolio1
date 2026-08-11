import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

const ComputationalArtifact = () => {
  const artifactRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const resetPointer = () => { pointerRef.current = { x: 0, y: 0 }; };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", resetPointer);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", resetPointer);
    };
  }, []);

  useFrame(({ clock }, delta) => {
    if (!artifactRef.current) return;

    artifactRef.current.rotation.x = MathUtils.damp(
      artifactRef.current.rotation.x,
      -pointerRef.current.y * 0.07,
      3,
      delta,
    );
    artifactRef.current.rotation.y = MathUtils.damp(
      artifactRef.current.rotation.y,
      pointerRef.current.x * 0.09,
      3,
      delta,
    );
    artifactRef.current.position.y = Math.sin(clock.elapsedTime * 0.22) * 0.04;

    if (outerRingRef.current) outerRingRef.current.rotation.z += delta * 0.035;
    if (innerRingRef.current) innerRingRef.current.rotation.z -= delta * 0.05;
  });

  return (
    <group ref={artifactRef} rotation={[0.14, -0.2, 0.08]}>
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color="#8fc7be" wireframe transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[0.45, 0.6, 0.2]} scale={0.62}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#f2f0ea" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh ref={innerRingRef} rotation={[1.1, 0.2, 0.5]}>
        <torusGeometry args={[1.42, 0.008, 5, 96]} />
        <meshBasicMaterial color="#b4a7d6" transparent opacity={0.44} />
      </mesh>
      <mesh ref={outerRingRef} rotation={[0.35, 1.05, -0.25]}>
        <torusGeometry args={[1.72, 0.006, 5, 112]} />
        <meshBasicMaterial color="#8fc7be" transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

const HeroScene = () => (
  <Canvas
    camera={{ position: [0, 0, 5], fov: 38 }}
    dpr={[1, 1.5]}
    frameloop="always"
    gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    fallback={null}
  >
    <ComputationalArtifact />
  </Canvas>
);

export default HeroScene;
