import { clients } from "../lib/client-results";
import { GraphicTitle } from "./Graphics";

export function ClientChip({ file, decorative = false }: { file: string; decorative?: boolean }) {
  const client = clients.find(item => item.file === file);
  if (!client) return null;
  return <span className={`client-logo-chip${client.dark ? " client-chip-dark" : " client-chip-light"}`}>
    <img src={`/clients/${client.file}.webp`} alt={decorative ? "" : client.name} width={client.width} height={72} loading="lazy" decoding="async" />
  </span>;
}

export function ClientsMarquee() {
  const rows = [clients.slice(0, 7), clients.slice(7)];
  return <section className="clients-section" aria-labelledby="clients-title">
    <div className="wrap clients-heading"><small className="graphic-eyebrow">Our clients <span>01 / PAST WORK</span></small><div id="clients-title"><GraphicTitle>Brands we've worked with</GraphicTitle></div></div>
    <div className="clients-rows">{rows.map((row, index) => <div className={`clients-marquee clients-row-${index}`} key={index}>
      <div className="clients-track">{[0, 1].map(copy => <ul key={copy} aria-label={copy === 0 ? `Past client logos, row ${index + 1}` : undefined} aria-hidden={copy === 1 ? true : undefined}>{row.map(client => <li key={client.file}><ClientChip file={client.file} decorative={copy === 1} /></li>)}</ul>)}</div>
    </div>)}</div>
    <p className="wrap clients-provenance">Client work from my previous companies (BSNS Consulting and earlier).</p>
  </section>;
}