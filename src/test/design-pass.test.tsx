import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MarketingSite } from "../components/Site";

const document = new DOMParser().parseFromString(renderToStaticMarkup(<MarketingSite />), "text/html");

describe("Design pass content safeguards", () => {
  it("uses brand-only public naming without the removed founder section", () => {
    expect(document.body.textContent).not.toMatch(/Azan Tariq|Malik Azan Tariq|founder photo|RUN BY AZAN/i);
    expect(document.querySelector(".founder-section")).toBeNull();
  });

  it("keeps client logos out of the hero and supplies seven platform chips", () => {
    expect(document.querySelectorAll(".hero-platform-chip")).toHaveLength(7);
    expect(document.querySelectorAll(".hero-flash .client-logo-chip")).toHaveLength(0);
  });

  it("renders four labelled website projects at the supplied paths", () => {
    const cards = Array.from(document.querySelectorAll(".work-card"));
    expect(cards.map(card => card.querySelector("h3")?.textContent)).toEqual(["Wild Lens", "My Local Electrician", "Tour Saint Lucia", "Oxel Tech"]);
    expect(Array.from(document.querySelectorAll(".work-image-wrap img"), image => image.getAttribute("src"))).toEqual(["/work/wildlens.webp", "/work/mylocalelectrician.webp", "/work/toursaintlucia.webp", "/work/oxeltech.webp"]);
  });
});

import { seoResults } from "../components/SeoResults";
describe("SEO results claims", () => {
  it("uses only the four supplied claims", () => {
    expect(seoResults.map(r => r.claim)).toEqual(["8x monthly traffic in 6 months","+500% traffic in 3 months","+400% monthly traffic","+400% traffic in 6 months"]);
  });
});
