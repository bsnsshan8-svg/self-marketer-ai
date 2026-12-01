import { ArrowUpRight } from "lucide-react";
import { GraphicTitle } from "./Graphics";

const projects = [
  { file: "mylocalelectrician", name: "My Local Electrician", url: "mylocalelectrician.co.uk", category: "local trades", accent: "coral" },
  { file: "anaajpur", name: "Anaajpur", url: "anaajpur.com", category: "e-commerce", accent: "amber" },
  { file: "toursaintlucia", name: "Tour Saint Lucia", url: "toursaintlucia.com", category: "tourism", accent: "mint" },
  { file: "valleerealestate", name: "Vallee Real Estate", url: "valleerealestate.ca", category: "real estate", accent: "violet" },
  { file: "webuydeadstocks", name: "We Buy Dead Stocks", url: "webuydeadstocks.com", category: "B2B surplus, UAE", accent: "mint" },
] as const;

const helpChips = ["Online presence", "Google Business Profile", "Local SEO", "Websites", "WhatsApp leads"];

export function WorkShowcase() {
  return <section className="work-section" id="websites" aria-labelledby="work-title">
    <div className="work-mesh work-mesh-one" aria-hidden="true" /><div className="work-mesh work-mesh-two" aria-hidden="true" />
    <div className="wrap work-content">
      <div className="work-heading"><small className="graphic-eyebrow">WEBSITES WE'VE BUILT <span>05 / WEBSITES</span></small><div id="work-title"><GraphicTitle>Websites that put real businesses online</GraphicTitle></div><p>Live sites we've built and run: e-commerce, trades, tourism, real estate and more. Yours could be next.</p></div>
      <div className="work-grid">{projects.map((project, index) => <article className={`work-card work-card-${index} work-${project.accent}`} key={project.file}>
        <div className="work-browser" data-parallax={index % 2 === 0 ? -28 : 34}>
          <div className="work-browser-bar"><span className="browser-dots" aria-hidden="true"><i /><i /><i /></span><span className="browser-name">{project.url}</span><ArrowUpRight aria-hidden="true" /></div>
          <div className="work-image-wrap"><img src={`/shots/${project.file}.webp`} alt={`${project.name} website project`} loading="lazy" decoding="async" width={1280} height={593} /></div>
        </div>
        <div className="work-label"><h3>{project.name}</h3><span>{project.category}</span></div>
      </article>)}</div>
      <div className="work-chips" aria-label="How we help businesses get online">{helpChips.map(chip => <span key={chip}>{chip}</span>)}</div>
    </div>
  </section>;
}
