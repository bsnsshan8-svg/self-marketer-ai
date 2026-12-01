import { useState } from "react";
import { GraphicTitle } from "./Graphics";

export const seoResults = [
  { file: "anaajpur", site: "Anaajpur.com", claim: "8x monthly traffic in 6 months", accent: "violet" },
  { file: "wesellstocks", site: "Weselldeadlots.com", claim: "+300% traffic in 6 months", accent: "mint" },
  { file: "ihostvps", site: "ihostvps.net", claim: "+400% monthly traffic", accent: "amber" },
  { file: "windowsvps", site: "Valleerealestate.ca", claim: "+200% traffic in 2 months", accent: "coral" },
] as const;

const seoChips = ["Technical SEO", "Local SEO", "Content", "Google Search Console"];

function SeoImage({ file, site }: { file: string; site: string }) {
  const [missing, setMissing] = useState(false);
  return <div className="seo-image-wrap">{missing ? <span className="seo-placeholder">{site}</span> : <img src={`/seo/${file}.webp`} alt={`${site} Google Search Console growth`} width={480} height={264} loading="lazy" decoding="async" onError={() => setMissing(true)} />}</div>;
}

export function SeoResults() {
  return <section className="seo-section" id="seo" aria-labelledby="seo-title">
    <div className="wrap">
      <div className="seo-heading"><small className="graphic-eyebrow">SEO RESULTS <span>02 / SEO</span></small><div id="seo-title"><GraphicTitle>More people finding them on Google</GraphicTitle></div><p>Search traffic growth from SEO we ran for our clients. Screenshots from Google Search Console.</p></div>
      <div className="seo-grid">{seoResults.map((r, i) => <article className={`seo-card seo-${r.accent}`} key={r.file} data-parallax={i % 2 === 0 ? -24 : 30}>
        <SeoImage file={r.file} site={r.site} />
        <div className="seo-card-foot"><h3>{r.site}</h3><strong className="seo-stat">{r.claim}</strong></div>
      </article>)}</div>
      <div className="seo-chips" aria-label="SEO services">{seoChips.map((c, i) => <span className={`seo-chip-${i}`} key={c}>{c}</span>)}</div>
    </div>
  </section>;
}
