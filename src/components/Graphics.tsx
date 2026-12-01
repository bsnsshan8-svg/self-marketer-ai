import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionPreference } from "../hooks/use-motion-preference";

export function GraphicTitle({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 35%"] });
  const clipPath = useTransform(scrollYProgress, value => `inset(0 ${100 - Math.min(1, value) * 100}% 0 0)`);
  return <h2 ref={ref} className={`graphic-title ${className}`}><span>{children}</span><motion.span className="graphic-title-fill" aria-hidden="true" style={reduced ? { clipPath: "inset(0)" } : { clipPath }}>{children}</motion.span></h2>;
}

export function WordTicker() {
  return <div className="word-ticker" aria-label="WhatsApp. Ads. Websites. Leads. Sales."><div className="word-ticker-track" aria-hidden="true">{[0, 1].map(i => <span key={i}>WhatsApp. <i>Ads.</i> Websites. <i>Leads.</i> Sales. <b>↗</b> </span>)}</div></div>;
}