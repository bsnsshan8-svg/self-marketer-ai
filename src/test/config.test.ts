import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CONFIG, hasStripeLink, hasWhatsAppNumber, whatsappUrl } from "../config";

describe("Owner contact and pending payment setup", () => {
  it("sends WhatsApp enquiries to the owner's real US number", () => {
    expect(CONFIG.whatsappNumber).toBe("14065058898");
    expect(hasWhatsAppNumber).toBe(true);
    const url = new URL(whatsappUrl());
    expect(url.origin + url.pathname).toBe("https://wa.me/14065058898");
    expect(url.searchParams.get("text")).toContain("done-for-you package");
  });

  it("uses the public origin for the site, every sitemap entry and robots sitemap", () => {
    const origin = "https://selfmarketer.pro";
    expect(CONFIG.siteUrl).toBe(origin);
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), match => match[1]);
    expect(urls).toEqual([origin + "/", origin + "/apply", origin + "/privacy", origin + "/terms", origin + "/refunds"]);
    expect(readFileSync("public/robots.txt", "utf8")).toContain("Sitemap: " + origin + "/sitemap.xml");
  });

  it("leaves Stripe and handbook access unconfigured", () => {
    expect(CONFIG.stripeLink).toBe("STRIPE_PAYMENT_LINK_PLACEHOLDER");
    expect(CONFIG.handbookAccessLink).toBe("HANDBOOK_ACCESS_LINK_PLACEHOLDER");
    expect(hasStripeLink).toBe(false);
  });
});