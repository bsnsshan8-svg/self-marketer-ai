import { ArrowUpRight } from "lucide-react";
import { GraphicTitle } from "./Graphics";

const projects = [
  { file: "wildlens", name: "Wild Lens", category: "photography", accent: "amber" },
  { file: "mylocalelectrician", name: "My Local Electrician", category: "local trades", accent: "coral" },
  { file: "toursaintlucia", name: "Tour Saint Lucia", category: "tourism", accent: "mint" },
  { file: "oxeltech", name: "Oxel Tech", category: "technology", accent: "violet" },
] as const;

const helpChips = ["Online presence", "Google Business Profile", "Local SEO", "Websites", "WhatsApp leads"];

export function WorkShowcase() {
  return <section className="work-section" id="websites" aria-labelledby="work-title">
    <div className="work-mesh work-mesh-one" aria-hidden="true" /><div className="work-mesh work-mesh-two" aria-hidden="true" />
    <div className="wrap work-content">
      <div className="work-heading"><small className="graphic-eyebrow">WEBSITES WE'VE BUILT <span>05 / PAST PROJECTS</span></small><div id="work-title"><GraphicTitle>Websites that put real businesses online</GraphicTitle></div><p>A few of the sites we've designed and built: photography, electricians, tourism and more. Yours could be next.</p></div>
      <div className="work-grid">{projects.map((project, index) => <article className={`work-card work-card-${index} work-${project.accent}`} key={project.file}>
        <div className="work-browser" data-parallax={index % 2 === 0 ? -28 : 34}>
          <div className="work-browser-bar"><span className="browser-dots" aria-hidden="true"><i /><i /><i /></span><span className="browser-name">{project.name}</span><ArrowUpRight aria-hidden="true" /></div>
          <div className="work-image-wrap"><img src={`/work/${project.file}.webp`} alt={`${project.name} website project`} loading="lazy" decoding="async" width={859} height={545} /></div>
        </div>
        <div className="work-label"><h3>{project.name}</h3><span>{project.category}</span></div>
      </article>)}</div>
      <div className="work-chips" aria-label="How we help businesses get online">{helpChips.map(chip => <span key={chip}>{chip}</span>)}</div>
      <p className="work-provenance">Past website projects delivered at my previous companies (BSNS Consulting and earlier).</p>
    </div>
  </section>;
}
