import { useState } from "react";
import { GraphicTitle } from "./Graphics";
import { WorkshopFeedback } from "./WorkshopFeedback";

// Edit titles here when you have the client names.
export const videoReviews = [
  { id: "yBcfTxn5WU8", title: "Owen Burrows, Director, BOE House Limited" },
  { id: "JL-Z5SkzpGM", title: "Haider Al Younis, Manager, Tiptop-Einrichtung" },
  { id: "5CZLtJtsEAM", title: "Hashim Saeed, CEO, webuydeadstock" },
] as const;

// Client chat screenshots (shared with permission). Figures are the clients' own rough estimates.
export const chatProofs = [
  { name: "vr-hasnain-1", w: 784, h: 492, title: "Dr. Hasnain, monthly client", note: "About 5 calls each day, 3 patients showed up yesterday and 2 today." },
  { name: "vr-hasnain-2", w: 1080, h: 465, title: "Dr. Hasnain, one month later", note: "\"Results are better than my expectations.\" Roughly 70k from the ads, 40 to 50 percent of calls visit. His own estimate." },
  { name: "vr-tabbasum", w: 877, h: 231, title: "Dr. Tabbasum, new monthly client", note: "3 calls and 2 messages in one day, and 1 patient showed up the same day." },
] as const;

function VideoCard({ id, title, index }: { id: string; title: string; index: number }) {
  const [playing, setPlaying] = useState(false);
  return <article className="vr-card">
    <div className="vr-frame">
      {playing
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        : <button type="button" className="vr-thumb" onClick={() => setPlaying(true)} aria-label={`Play video review ${index + 1}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={`${title} thumbnail`} width={480} height={360} loading="lazy" decoding="async" />
            <span className="vr-play" aria-hidden="true" />
          </button>}
    </div>
    <h3>{title}</h3>
  </article>;
}

export function VideoReviews() {
  return <section className="vr-section" id="reviews" aria-labelledby="vr-title">
    <div className="wrap">
      <div className="vr-heading"><small className="graphic-eyebrow">CLIENT VIDEO REVIEWS <span>REVIEWS</span></small><div id="vr-title"><GraphicTitle>Hear it from them</GraphicTitle></div><p>Real clients, in their own words.</p></div>
      <div className="vr-grid">{videoReviews.map((v, i) => <VideoCard key={v.id} id={v.id} title={v.title} index={i} />)}</div>
      <h3 className="vr-sub">And their messages to us</h3>
      <div className="vr-grid vr-proofs">{chatProofs.map((c) => <figure className="vr-card vr-proof" key={c.name}>
        <button type="button" className="vr-open" onClick={() => window.open(`/proof/${c.name}.webp`, "_blank", "noopener")} aria-label={`Open full screenshot: ${c.title}`}><img src={`/proof/${c.name}.webp`} alt={`${c.title}: client message screenshot`} width={c.w} height={c.h} loading="lazy" decoding="async" /></button>
        <figcaption><b>{c.title}</b><span>{c.note}</span></figcaption>
      </figure>)}</div>
      <WorkshopFeedback />
    </div>
  </section>;
}
