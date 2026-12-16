export const CONFIG = {
  stripeLink: "STRIPE_PAYMENT_LINK_PLACEHOLDER",
  whatsappNumber: "14065058898",
  bookingLink: "",
  calendlyLink: "https://calendly.com/d/y6m-9rd-xdj/30min",
  email: "selfmarketerai@gmail.com",
  metaPixelId: "",
  googleTagId: "",
  handbookAccessLink: "HANDBOOK_ACCESS_LINK_PLACEHOLDER",
  bumpDescription: "An extra pack of ready-made templates.",
  refundText: "If the handbook is not what you expected, message us within 7 days and we will sort it out.",
  siteUrl: "https://selfmarketer.pro",
} as const;
export const hasStripeLink = CONFIG.stripeLink.startsWith("https://");
export const hasWhatsAppNumber = /^\d{10,15}$/.test(CONFIG.whatsappNumber) && !CONFIG.whatsappNumber.includes("PLACEHOLDER");
export function whatsappUrl() {
  let text = "Hi, I want to know about the Self Marketer AI done-for-you package";
  if (typeof window !== "undefined") {
    const source = sessionStorage.getItem("smai_utm_source");
    const campaign = sessionStorage.getItem("smai_utm_campaign");
    if (source) text += " | Source: " + source;
    if (campaign) text += " | Campaign: " + campaign;
  }
  return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(text);
}