"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, type SpringOptions } from "framer-motion";

type Blob = {
  color: string;
  size: number;
  spring: SpringOptions;
  opacity: number;
};

const blobs: Blob[] = [
  { color: "#ff5c39", size: 220, spring: { stiffness: 85, damping: 24, mass: 0.7 }, opacity: 0.16 },
  { color: "#ff4d94", size: 180, spring: { stiffness: 55, damping: 22, mass: 1 }, opacity: 0.14 },
  { color: "#3d9bf5", size: 160, spring: { stiffness: 34, damping: 20, mass: 1.3 }, opacity: 0.13 },
];

function AuroraBlob({
  blob,
  mouseX,
  mouseY,
}: {
  blob: Blob;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
}) {
  const x = useSpring(mouseX, blob.spring);
  const y = useSpring(mouseY, blob.spring);

  return (
    <motion.div
      className="absolute rounded-full blur-[50px]"
      style={{
        width: blob.size,
        height: blob.size,
        left: 0,
        top: 0,
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
        opacity: blob.opacity,
        background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
      }}
    />
  );
}

export function CursorAurora() {
  const shouldReduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    function handlePointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setActive(true);
    }

    function handlePointerLeave() {
      setActive(false);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [shouldReduceMotion, mouseX, mouseY]);

  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 overflow-hidden mix-blend-multiply transition-opacity duration-700 ease-out ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      {blobs.map((blob, i) => (
        <AuroraBlob key={i} blob={blob} mouseX={mouseX} mouseY={mouseY} />
      ))}
    </div>
  );
}
