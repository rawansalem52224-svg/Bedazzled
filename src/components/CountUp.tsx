"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

export function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)([\d,]+)(\D*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion();
  const hasMatch = match !== null;
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;
  // Only add thousands separators if the original value had them,
  // so a year like "2024" never shows as "2,024".
  const useGrouping = match ? match[2].includes(",") : false;
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) =>
    Math.round(v).toLocaleString("en-US", { useGrouping })
  );
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => setDisplay(v));
    return unsubscribe;
  }, [rounded]);

  useEffect(() => {
    if (!inView || !hasMatch) return;
    if (shouldReduceMotion) {
      motionValue.set(target);
      return;
    }
    const controls = animate(motionValue, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [inView, target, shouldReduceMotion, motionValue, hasMatch]);

  if (!match) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref}>
      {match[1]}
      {display}
      {match[3]}
    </span>
  );
}
