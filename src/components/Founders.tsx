import { GraphicTitle } from "./Graphics";

const founders = [
  { name: "Azan Tariq", role: "Co-Founder", img: "/azan-tariq-v2.webp", bio: "Founder of Genrationz LLC, an international digital marketing company, with 9 years of market experience." },
  { name: "Farhan Ali", role: "Co-Founder", img: "/farhan-ali-v2.webp", bio: "Founder of Zero Apples a Day, a digital marketing agency specialised for doctors." },
] as const;

export function Founders() {
  return <section className="fd-section" id="founders" aria-labelledby="fd-title">
    <div className="wrap">
      <div className="fd-heading"><small className="graphic-eyebrow">THE TEAM <span>FOUNDERS</span></small><div id="fd-title"><GraphicTitle>Meet the founders</GraphicTitle></div><p>Two agency founders behind Self Marketer AI: international marketing experience and deep expertise in marketing for doctors.</p></div>
      <div className="fd-grid">{founders.map((f) => <figure className="fd-card" key={f.name}>
        <img src={f.img} alt={`${f.name}, ${f.role} of Self Marketer AI`} width={720} height={720} loading="lazy" decoding="async" />
        <figcaption><b>{f.name}</b><span>{f.role}</span><p className="fd-bio">{f.bio}</p></figcaption>
      </figure>)}</div>
    </div>
  </section>;
}
