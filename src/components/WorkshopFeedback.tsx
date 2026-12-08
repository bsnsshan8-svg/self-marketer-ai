import { useCallback, useEffect, useRef, useState } from "react";

// Live in-call chat messages from our workshop. Each slide is a card of one or more screenshots.
const slides = [
  { alt: "Workshop attendee: \"You have provided so much value in one session that it's easily worth thousands of rupees.\"", shots: [{ n: 18, w: 375, h: 378 }, { n: 19, w: 370, h: 124 }] },
  { alt: "Workshop attendees: \"You are a very good teacher\", \"visible honesty\", \"U r real GEM\"", shots: [{ n: 6, w: 900, h: 221 }, { n: 13, w: 900, h: 207 }, { n: 11, w: 900, h: 219 }] },
  { alt: "Workshop attendees: \"You do it from the heart\", \"Really appreciate your work\", \"much appreciated\"", shots: [{ n: 3, w: 900, h: 224 }, { n: 5, w: 900, h: 218 }, { n: 4, w: 900, h: 198 }] },
  { alt: "Workshop attendees: \"I learned a lot\", \"implementing everything he just taught us\", \"Thank you for the great workshop\"", shots: [{ n: 9, w: 900, h: 223 }, { n: 10, w: 900, h: 236 }, { n: 12, w: 900, h: 228 }] },
  { alt: "Workshop attendees: \"Very unique\", \"V. Nice presentation\"", shots: [{ n: 7, w: 900, h: 488 }] },
  { alt: "Workshop attendees in the in-call chat: \"Gud\", \"good\", \"Excellent\", \"Zabardast\"", shots: [{ n: 2, w: 900, h: 1252 }] },
] as const;

export function WorkshopFeedback() {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const go = useCallback((dir: 1 | -1) => {
    const el = track.current; if (!el) return;
    const step = (el.querySelector(".ws-slide") as HTMLElement | null)?.offsetWidth ?? 360;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && el.scrollLeft <= 8) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * (step + 20), behavior: "smooth" });
  }, []);
  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => go(1), 4500);
    return () => window.clearInterval(t);
  }, [paused, go]);
  return <div className="ws-wrap" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
    <div className="ws-head">
      <h3 className="vr-sub">Live from our workshop chat</h3>
      <div className="ws-nav"><button type="button" onClick={() => go(-1)} aria-label="Previous messages">&#8592;</button><button type="button" onClick={() => go(1)} aria-label="Next messages">&#8594;</button></div>
    </div>
    <div className="ws-track" ref={track} tabIndex={0} role="region" aria-label="Workshop attendee messages, scroll sideways">
      {slides.map((s, i) => <figure className="ws-slide" key={i}>
        <div className="ws-frame">{s.shots.map((x) => <img key={x.n} src={`/proof/ws-${x.n}.webp`} alt={i === 0 || x.n === s.shots[0].n ? s.alt : ""} width={x.w} height={x.h} loading="lazy" decoding="async" />)}</div>
      </figure>)}
    </div>
    <p className="ws-note">Messages sent by attendees in the live workshop chat.</p>
  </div>;
}
