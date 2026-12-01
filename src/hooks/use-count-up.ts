import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "./use-motion-preference";

// Final values are rendered on the server and during hydration. Animation is optional enhancement.
export function useCountUp(finalValue: number, visible: boolean, duration = 1400) {
  const [value, setValue] = useState(finalValue);
  const started = useRef(false);
  const reduced = useMotionPreference();

  useEffect(() => {
    if (reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(finalValue);
      return;
    }
    if (!visible || started.current) return;
    started.current = true;
    const lowerValue = finalValue * 0.5;
    setValue(lowerValue);
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / duration));
      setValue(lowerValue + (finalValue - lowerValue) * (1 - Math.pow(1 - progress, 4)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [finalValue, visible, duration, reduced]);

  return reduced ? finalValue : value;
}