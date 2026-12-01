import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { clientResults, clients } from "../lib/client-results";
import { useMotionPreference } from "../hooks/use-motion-preference";
import { ClientChip } from "./ClientsMarquee";
import { GraphicTitle } from "./Graphics";

function ResultCard({ result }: { result: (typeof clientResults)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useMotionPreference();
  const [value, setValue] = useState(0);
  const client = clients.find(item => item.file === result.file);
  useEffect(() => {
    if (!visible || reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1200);
      setValue(result.metric * (1 - Math.pow(1 - t, 4)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced, result.metric]);
  const displayed = reduced ? result.display : `${(result.suffix === "K" ? value / 1000 : value).toFixed(result.decimals)}${result.suffix}`;
  return <div ref={ref} className="ppc-reveal"><motion.article className="ppc-card" initial={{ opacity: 0, clipPath: "inset(12% 0 88% 0 round 24px)" }} animate={visible || reduced ? { opacity: 1, clipPath: "inset(0% 0 0% 0 round 24px)" } : { opacity: 0, clipPath: "inset(12% 0 88% 0 round 24px)" }} transition={{ duration: reduced ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}>
    <div className="ppc-card-top"><ClientChip file={result.file} /><ArrowUpRight aria-hidden="true" /></div>
    <h3>{client?.name}</h3>
    <div className="ppc-metric" aria-label={`${result.display} ${result.label}`}><span aria-hidden="true">{displayed}</span><small>{result.label}</small></div>
    <div className="ppc-detail">{result.cost === null ? <><b>3.3K</b><span>conversions</span></> : <><b>£{result.cost.toFixed(2)}</b><span>cost per conversion</span></>}</div>
    <div className="ppc-card-lines" aria-hidden="true" />
  </motion.article></div>;
}

export function ClientResults() {
  return <section className="ppc-results" id="results" aria-labelledby="ppc-title"><div className="wrap">
    <div className="ppc-heading"><div><small className="graphic-eyebrow">Google Ads (PPC) results <span>02 / ORIGINAL ACCOUNTS</span></small><div id="ppc-title"><GraphicTitle>Past work, real numbers</GraphicTitle></div></div><img className="results-brand-mark" src="/logo.png" alt="Self Marketer AI" width={512} height={512} loading="lazy" /></div>
    <div className="ppc-grid">{clientResults.map(result => <ResultCard key={result.file} result={result} />)}</div>
    <p className="ppc-footnote">Figures come from the original ad accounts of past client projects at my previous companies. Results vary by business; these are not a promise for yours.</p>
    <p className="ppc-seo">I also did SEO and websites for these clients</p>
  </div></section>;
}