import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GraphicTitle } from "./Graphics";

const projects = [
  { file: "mylocalelectrician", name: "My Local Electrician", url: "mylocalelectrician.co.uk", category: "Local trades · London", glow: "#2f6bff" },
  { file: "anaajpur", name: "Anaajpur", url: "anaajpur.com", category: "E-commerce · Pakistan", glow: "#ff9a3d" },
  { file: "toursaintlucia", name: "Tour Saint Lucia", url: "toursaintlucia.com", category: "Tourism · Caribbean", glow: "#22c7a9" },
  { file: "valleerealestate", name: "Vallee Real Estate", url: "valleerealestate.ca", category: "Real estate · Canada", glow: "#9b6bff" },
  { file: "webuydeadstocks", name: "We Buy Dead Stocks", url: "webuydeadstocks.com", category: "B2B surplus · UAE", glow: "#35d07f" },
] as const;

const helpChips = ["Online presence", "Google Business Profile", "Local SEO", "Websites", "WhatsApp leads"];

function WorkCard({ p, i, progress }: { p: typeof projects[number]; i: number; progress: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const N = projects.length;
  const range = [Math.min(.98, (i + .35) / N), Math.min(1, (i + 1.15) / N)];
  const last = i === N - 1;
  const tilt = useTransform(enter, [0, 1], [26, 0]);
  const rise = useTransform(enter, [0, 1], [90, 0]);
  const scale = useTransform(progress, last ? [0, 1] : range, last ? [1, 1] : [1, 0.93]);
  const dim = useTransform(progress, last ? [0, 1] : range, last ? [0, 0] : [0, 0.55]);
  return <div ref={ref} className="wk-slot" style={{ ["--wk-i" as string]: i }}>
    <motion.article className="wk-card" style={{ scale, ["--wk-glow" as string]: p.glow }}>
      <span className="wk-glow" aria-hidden="true" />
      <div className="wk-info">
        <span className="wk-num">{String(i + 1).padStart(2, "0")}<small> / 05</small></span>
        <h3>{p.name}</h3>
        <span className="wk-cat">{p.category}</span>
        <span className="wk-live"><i />Live site <ArrowUpRight aria-hidden="true" /> {p.url}</span>
      </div>
      <motion.div className="wk-device" style={{ rotateX: tilt, y: rise }}>
        <div className="wk-bar"><span className="browser-dots" aria-hidden="true"><i /><i /><i /></span><span className="wk-url">{p.url}</span></div>
        <div className="wk-shot"><motion.img src={`/shots/${p.file}.webp`} alt={`${p.name} website`} loading="lazy" decoding="async" width={1280} height={593} /></div>
      </motion.div>
      <motion.span className="wk-dim" style={{ opacity: dim }} aria-hidden="true" />
    </motion.article>
  </div>;
}

export function WorkShowcase() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  return <section className="work-section wk-section" id="websites" aria-labelledby="work-title">
    <div className="wrap work-content">
      <div className="work-heading"><small className="graphic-eyebrow">WEBSITES WE'VE BUILT <span>03 / WEBSITES</span></small><div id="work-title"><GraphicTitle>Websites we built for them</GraphicTitle></div><p>Live sites for real businesses: e-commerce, trades, tourism, real estate and more. Get one built for you, or learn to do it yourself with the handbook.</p></div>
      <div className="wk-stack" ref={stackRef}>{projects.map((p, i) => <WorkCard p={p} i={i} progress={scrollYProgress} key={p.file} />)}</div>
      <div className="work-chips" aria-label="How we help businesses get online">{helpChips.map(chip => <span key={chip}>{chip}</span>)}</div>
    </div>
  </section>;
}
