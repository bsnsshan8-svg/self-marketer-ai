import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Header, Footer } from "../components/Site";
import { CONFIG, hasWhatsAppNumber } from "../config";
import { track } from "../lib/tracking";

const TITLE = "Book your free call | Self Marketer AI";
const DESC = "Tell us about your business in 3 short steps, then pick a time for your free 30-minute sales call.";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ApplyPage,
});

type Form = {
  name: string; whatsapp: string; email: string; business: string; city: string; role: string;
  offer: string; customers: string; teamSize: string; links: string; findYou: string[]; whenContact: string; otherDecider: string;
  problems: string[]; problemsNote: string; howLong: string; tried: string; lostPerMonth: string; sixMonthCost: string;
  goal: string; customersGoal: string; spend: string; decide: string; start: string;
  consent: boolean; hp: string;
};

const EMPTY: Form = {
  name: "", whatsapp: "", email: "", business: "", city: "", role: "",
  offer: "", customers: "", teamSize: "", links: "", findYou: [], whenContact: "", otherDecider: "",
  problems: [], problemsNote: "", howLong: "", tried: "", lostPerMonth: "", sixMonthCost: "",
  goal: "", customersGoal: "", spend: "", decide: "", start: "",
  consent: false, hp: "",
};

const FIND = ["Google search", "Google Maps", "Facebook or Instagram", "WhatsApp", "Referrals", "Walk-ins", "Paid ads", "Not sure"];
const PROBLEMS = ["Not enough new customers", "Customers do not find us on Google", "Ads spend money with no clear result", "No proper website", "Messages and calls are not followed up", "No system, it all depends on luck", "Other"];
const TEAM = ["Just me", "2 to 5 people", "6 to 15 people", "More than 15"];
const SPEND = ["Nothing right now", "Under Rs 20,000", "Rs 20,000 to Rs 50,000", "Rs 50,000 to Rs 1,00,000", "More than Rs 1,00,000"];
const START = ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"];
const STEPS = ["About you", "Your business", "What is not working"];

function calendlyUrl(f: Form) {
  const u = new URL(CONFIG.calendlyLink);
  if (f.name) u.searchParams.set("name", f.name);
  if (f.email) u.searchParams.set("email", f.email);
  return u.toString();
}

function summary(f: Form) {
  const L = (k: string, v: string | string[]) => (Array.isArray(v) ? v.join(", ") : v) ? k + ": " + (Array.isArray(v) ? v.join(", ") : v) : "";
  return [
    L("Name", f.name), L("Business", f.business), L("City", f.city), L("WhatsApp", f.whatsapp), L("Email", f.email),
    L("What we do", f.offer), L("Best customers", f.customers), L("Problems", f.problems), L("Goal", f.goal),
  ].filter(Boolean).join("\n");
}

function ApplyPage() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string | undefined>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const started = useRef(Date.now());
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => { track("ViewContent", { content_name: "Sales call form" }); }, []);
  useEffect(() => { if (state === "done") window.scrollTo({ top: 0, behavior: "smooth" }); }, [state]);

  const set = (k: keyof Form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    { setF((p) => ({ ...p, [k]: e.target.value })); setErrors((x) => ({ ...x, [k]: undefined })); };
  const toggle = (k: "findYou" | "problems", v: string) =>
    { setF((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] })); setErrors((x) => ({ ...x, [k]: undefined })); };

  function validate(s: number) {
    const e: Partial<Record<keyof Form, string | undefined>> = {};
    const digits = f.whatsapp.replace(/\D/g, "");
    if (s === 0) {
      if (f.name.trim().length < 2) e.name = "Please enter your name.";
      if (digits.length < 10 || digits.length > 15) e.whatsapp = "Please enter a WhatsApp number with country code, for example 92 300 1234567.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
      if (f.business.trim().length < 2) e.business = "Please enter your business name.";
      if (f.city.trim().length < 2) e.city = "Please enter your city.";
    }
    if (s === 1) {
      if (f.offer.trim().length < 5) e.offer = "Tell us in a sentence what your business offers.";
      if (f.customers.trim().length < 3) e.customers = "Tell us who your best customers are.";
      if (!f.findYou.length) e.findYou = "Pick at least one option.";
    }
    if (s === 2) {
      if (!f.problems.length) e.problems = "Pick at least one option.";
      if (f.goal.trim().length < 5) e.goal = "Tell us what you would like in 6 months.";
      if (!f.consent) e.consent = "Please tick this box so we can contact you about your call.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function go(n: number) {
    setStep(n);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }
  function next() { if (validate(step)) go(step + 1); }

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate(2)) return;
    setState("sending");
    const payload = {
      ...f,
      ms: Date.now() - started.current,
      source: sessionStorage.getItem("smai_utm_source") || "",
      campaign: sessionStorage.getItem("smai_utm_campaign") || "",
    };
    try {
      const r = await fetch("/submit.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({ ok: false }));
      if (!r.ok || !j.ok) throw new Error("send failed");
      track("Lead", { content_name: "Sales call form" });
      setState("done");
      window.setTimeout(() => window.location.assign(calendlyUrl(f)), 1800);
    } catch {
      setState("failed");
    }
  }

  const waLink = hasWhatsAppNumber
    ? "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent("Hi, I filled in your call form.\n\n" + summary(f))
    : "mailto:" + CONFIG.email + "?subject=Sales%20call%20form&body=" + encodeURIComponent(summary(f));

  const err = (k: keyof Form) => errors[k] ? <p className="apply-err" role="alert">{errors[k]}</p> : null;
  const field = (k: keyof Form, label: string, props: { type?: string; ph?: string; hint?: string; auto?: string } = {}) => (
    <div className="apply-field">
      <label htmlFor={"f-" + k}>{label}</label>
      {props.hint && <small>{props.hint}</small>}
      <input id={"f-" + k} name={k} type={props.type || "text"} value={f[k] as string} onChange={set(k)} placeholder={props.ph} autoComplete={props.auto} aria-invalid={!!errors[k]} />
      {err(k)}
    </div>
  );
  const area = (k: keyof Form, label: string, ph: string, hint?: string) => (
    <div className="apply-field">
      <label htmlFor={"f-" + k}>{label}</label>
      {hint && <small>{hint}</small>}
      <textarea id={"f-" + k} name={k} rows={3} value={f[k] as string} onChange={set(k)} placeholder={ph} aria-invalid={!!errors[k]} />
      {err(k)}
    </div>
  );
  const select = (k: keyof Form, label: string, opts: string[]) => (
    <div className="apply-field">
      <label htmlFor={"f-" + k}>{label}</label>
      <select id={"f-" + k} name={k} value={f[k] as string} onChange={set(k)}>
        <option value="">Choose one</option>
        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
  const checks = (k: "findYou" | "problems", label: string, opts: string[]) => (
    <fieldset className="apply-field apply-checks">
      <legend>{label}</legend>
      <div>
        {opts.map((o) => (
          <label key={o} className={f[k].includes(o) ? "on" : ""}>
            <input type="checkbox" checked={f[k].includes(o)} onChange={() => toggle(k, o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {err(k)}
    </fieldset>
  );

  return (
    <>
      <Header />
      <main className="apply">
        <div className="wrap apply-wrap" ref={topRef}>
          {state === "done" ? (
            <div className="apply-card apply-done" role="status">
              <small>THANK YOU, {(f.name.split(" ")[0] ?? "").toUpperCase()}</small>
              <h1>Got it. One last step.</h1>
              <p>We have your answers. Now pick a time for your free 30-minute call. We are taking you to the calendar.</p>
              <a className="apply-btn" href={calendlyUrl(f)}>Pick a time now</a>
            </div>
          ) : (
            <>
              <div className="apply-intro">
                <small>FREE 30-MINUTE CALL</small>
                <h1>Tell us about your business, then pick a time.</h1>
                <p>It takes about 5 minutes. We read your answers before the call, so we do not waste your time asking the basics. The price for the done-for-you setup is quoted after the call, based on what your business needs.</p>
              </div>
              <form className="apply-card" onSubmit={submit} noValidate>
                <ol className="apply-steps" aria-label="Progress">
                  {STEPS.map((t, i) => (
                    <li key={t} className={i === step ? "now" : i < step ? "past" : ""} aria-current={i === step ? "step" : undefined}>
                      <b>{i + 1}</b><span>{t}</span>
                    </li>
                  ))}
                </ol>

                {step === 0 && (
                  <div className="apply-grid">
                    {field("name", "Your name", { auto: "name" })}
                    {field("business", "Business name", { auto: "organization" })}
                    {field("whatsapp", "WhatsApp number", { type: "tel", ph: "92 300 1234567", auto: "tel", hint: "With country code. We will message you the call details here." })}
                    {field("email", "Email", { type: "email", auto: "email" })}
                    {field("city", "City", { auto: "address-level2" })}
                    {field("role", "Your role", { ph: "Owner, manager, partner" })}
                  </div>
                )}

                {step === 1 && (
                  <div className="apply-grid one">
                    {area("offer", "What does your business offer?", "For example: a dental clinic with 3 doctors in DHA, mostly braces and implants.")}
                    {area("customers", "Who are your best customers?", "Who pays you the most, or who do you enjoy serving?")}
                    <div className="apply-two">
                      {select("teamSize", "Team size", TEAM)}
                      {field("otherDecider", "Does anyone else decide with you?", { ph: "Partner, family member, no one" })}
                    </div>
                    {field("links", "Website, Google Maps, Facebook or Instagram links", { ph: "Paste any links you have. It is fine if you have none.", hint: "Optional" })}
                    {checks("findYou", "How do new customers find you today?", FIND)}
                    {area("whenContact", "When someone calls or messages you, what happens next?", "For example: I reply when I can, or my receptionist answers. We miss some calls.")}
                  </div>
                )}

                {step === 2 && (
                  <div className="apply-grid one">
                    {checks("problems", "What is not working the way you would like?", PROBLEMS)}
                    {area("problemsNote", "Tell us more about the top 2 or 3 problems", "In your own words.")}
                    <div className="apply-two">
                      {field("howLong", "How long has this been going on?", { ph: "For example: since last year" })}
                      {field("lostPerMonth", "Roughly how many customers or how much money do you lose a month?", { ph: "Your own estimate is fine" })}
                    </div>
                    {area("tried", "What have you already tried?", "Boosted posts, an agency, a freelancer, nothing yet...")}
                    {area("sixMonthCost", "If nothing changes, what does it cost you over the next 6 months?", "In your own words.")}
                    {area("goal", "What would you like to have in 6 months?", "For example: 40 new customers a month from Google and WhatsApp.")}
                    <div className="apply-two">
                      {select("spend", "What do you spend on marketing each month now?", SPEND)}
                      {select("start", "When would you like to start?", START)}
                    </div>
                    {area("decide", "How do you decide if spending on marketing is worth it?", "For example: I look at how many new customers come in.")}
                    <div className="apply-hp" aria-hidden="true">
                      <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={f.hp} onChange={set("hp")} name="hp" /></label>
                    </div>
                    <label className={"apply-consent" + (errors.consent ? " bad" : "")}>
                      <input type="checkbox" checked={f.consent} onChange={(e) => { setF((p) => ({ ...p, consent: e.target.checked })); setErrors((x) => ({ ...x, consent: undefined })); }} />
                      <span>I agree that Self Marketer AI can contact me on WhatsApp and email about my call. I have read the <a href="/privacy">privacy policy</a>.</span>
                    </label>
                    {err("consent")}
                  </div>
                )}

                {state === "failed" && (
                  <div className="apply-fail" role="alert">
                    <b>We could not send your answers automatically.</b>
                    <p>Please send them to us on {hasWhatsAppNumber ? "WhatsApp" : "email"}, then pick your time. Nothing is lost.</p>
                    <div><a className="apply-btn" href={waLink} target="_blank" rel="noreferrer">Send my answers</a> <a className="apply-btn ghost" href={calendlyUrl(f)}>Pick a time</a></div>
                  </div>
                )}

                <div className="apply-nav">
                  {step > 0 ? <button type="button" className="apply-btn ghost" onClick={() => go(step - 1)}>Back</button> : <span />}
                  {step < 2
                    ? <button type="button" className="apply-btn" onClick={next}>Continue</button>
                    : <button type="submit" className="apply-btn" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Send and pick a time"}</button>}
                </div>
              </form>
              <p className="apply-foot">Prefer to book first? <a href={CONFIG.calendlyLink}>Open the calendar</a>. Filling the form first helps us make the call useful for you.</p>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
