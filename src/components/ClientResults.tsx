import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { clientResults, clients } from "../lib/client-results";
import { useMotionPreference } from "../hooks/use-motion-preference";
import { useCountUp } from "../hooks/use-count-up";
import { ClientChip } from "./ClientsMarquee";
import { GraphicTitle } from "./Graphics";

function ResultCard({ result, index }: { result: (typeof clientResults)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useMotionPreference();
  const value = useCountUp(result.metric, visible, 1200);
  const client = clients.find(item => item.file === result.file);
  const displayed = value === result.metric ? result.display : `${(result.suffix === "K" ? value / 1000 : value).toFixed(result.decimals)}${result.suffix}`;
  return <div ref={ref} className={`ppc-reveal ppc-accent-${index}`}><motion.article className="ppc-card" initial={{ opacity: 0, clipPath: "inset(12% 0 88% 0 round 24px)" }} animate={visible || reduced ? { opacity: 1, clipPath: "inset(0% 0 0% 0 round 24px)" } : { opacity: 0, clipPath: "inset(12% 0 88% 0 round 24px)" }} transition={{ duration: reduced ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}>
    <div className="ppc-card-top"><ClientChip file={result.file} /><span className="ppc-result-chip">GOOGLE ADS</span><ArrowUpRight aria-hidden="true" /></div>
    <h3>{client?.name}</h3>
    <div className="ppc-metric" aria-label={`${result.display} ${result.label}`}><span aria-hidden="true">{displayed}</span><small>{result.label}</small></div>
    <div className="ppc-detail">{result.cost === null ? <><b>3.3K</b><span>conversions</span></> : <><b>£{result.cost.toFixed(2)}</b><span>cost per conversion</span></>}</div>
    <figure className="ppc-shot"><img src={`/proof/ppc-${result.file}.webp`} alt={`${client?.name} Google Ads account results`} width={1148} height={552} loading="lazy" decoding="async" /><figcaption>Google Ads account, screenshot</figcaption></figure>
  </motion.article></div>;
}

export function ClientResults() {
  return <section className="ppc-results" id="results" aria-labelledby="ppc-title"><div className="wrap">
    <div className="ppc-heading"><div><small className="graphic-eyebrow">What we've done for clients <span>01 / RESULTS</span></small><div id="ppc-title"><GraphicTitle>Results we got for real businesses</GraphicTitle></div></div><img className="results-brand-mark" src="/logo.png" alt="Self Marketer AI" width={512} height={512} loading="lazy" /></div>
    <div className="ppc-grid">{clientResults.map((result, index) => <ResultCard key={result.file} result={result} index={index} />)}</div>
    <p className="ppc-seo">SEO and websites</p>
  </div></section>;
}