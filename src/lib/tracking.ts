type Fbq = ((...args: any[]) => void) & {
 queue?: IArguments[];
 loaded?: boolean;
 version?: string;
 callMethod?: (...args: any[]) => void;
};
declare global {
 interface Window { fbq?: Fbq; gtag?: (...args: any[]) => void; dataLayer?: any[]; }
}
export function track(name: string, params: Record<string, unknown> = {}) {
 if (typeof window === "undefined") return;
 window.fbq?.("track", name, params);
 const events: Record<string,string> = {ViewContent:"view_item",InitiateCheckout:"begin_checkout",Lead:"generate_lead",Purchase:"purchase"};
 window.gtag?.("event", events[name] || name, params);
}
export function setupTracking(pixel: string, google: string) {
 if (typeof window === "undefined") return;
 if (pixel && !document.getElementById("meta-pixel")) {
  if (!window.fbq) {
   const fbq = function(this: unknown) {
    const args = arguments;
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args as any);
    else (fbq.queue = fbq.queue || []).push(args);
   } as Fbq;
   fbq.queue = [];
   fbq.loaded = true;
   fbq.version = "2.0";
   window.fbq = fbq;
  }
  const s=document.createElement("script"); s.id="meta-pixel"; s.async=true; s.src="https://connect.facebook.net/en_US/fbevents.js";
  s.onload=()=>{window.fbq?.("init",pixel);window.fbq?.("track","PageView");}; document.head.appendChild(s);
 }
 if (google && !document.getElementById("google-tag")) {
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer?.push(Array.from(arguments));};
  const s=document.createElement("script");s.id="google-tag";s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(google);document.head.appendChild(s);
  window.gtag("js",new Date());window.gtag("config",google);
 }
}
export function saveUtm() {
 if(typeof window==="undefined") return;
 const p=new URLSearchParams(location.search);
 if(p.get("utm_source"))sessionStorage.setItem("smai_utm_source",p.get("utm_source")!);
 if(p.get("utm_campaign"))sessionStorage.setItem("smai_utm_campaign",p.get("utm_campaign")!);
}