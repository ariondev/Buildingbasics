import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import {
  ClipboardCheck, Ruler, Droplets, Zap, Home, FileText, MapPin, Phone, Mail, Clock, CheckCircle2, Facebook, Instagram, MessageCircle, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";
import hero from "../assets/hero.webp";
import crack from "../assets/crack.webp";
import level from "../assets/level.webp";
import { trackLead, trackWhatsApp } from "../lib/analytics";
import { sendEnquiry } from "../lib/enquiry";

const SITE = "https://buildingbasics.co.za";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61596882287872";
const INSTAGRAM = "https://www.instagram.com/buildingbasicssa/";
const TITLE = "Pre-Sale Home Inspections, Western Cape | Building Basics";
const DESCRIPTION = "Selling your home? Get an independent pre-sale inspection and a clear photo report before you list. Based in Durbanville, serving the Western Cape.";
const SHARE_IMAGE = `${SITE}/share.jpg`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:site_name", content: "Building Basics" },
      { property: "og:locale", content: "en_ZA" },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Building Basics: A clearer picture. A more confident sale." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(BUSINESS) }],
  }),
  component: Index,
});

const PHONE = "079 955 7555";
const PHONE_LINK = "tel:+27799557555";
const WHATSAPP_LINK = `https://wa.me/27799557555?text=${encodeURIComponent("Hi Building Basics, I'd like a quote for a home inspection.")}`;
const EMAIL = "info@buildingbasics.co.za";

// Tells search engines who the business is and where it works.
const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Building Basics",
  description: DESCRIPTION,
  url: `${SITE}/`,
  image: SHARE_IMAGE,
  sameAs: [FACEBOOK, INSTAGRAM],
  telephone: "+27799557555",
  email: EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "Durbanville", addressRegion: "Western Cape", postalCode: "7550", addressCountry: "ZA" },
  areaServed: { "@type": "AdministrativeArea", name: "Western Cape" },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
};

const SEND_FAILED = `Sorry, your request was not sent. Please call ${PHONE} or email ${EMAIL}.`;

const services = [
  { icon: ClipboardCheck, title: "Pre-listing snag assessment", text: "Know your home before it goes on the market. A room-by-room inspection with every finding photographed and explained." },
  { icon: Ruler, title: "Finishes & workmanship", text: "Small details make a difference on show day. We check tiling, paint, joinery, doors and windows for finish quality." },
  { icon: Droplets, title: "Damp & waterproofing", text: "Moisture-meter readings on walls, wet areas and roof spaces to catch leaks before winter does." },
  { icon: Zap, title: "Plumbing & electrical visual check", text: "Taps, drainage, geysers, DB boards and plug points checked for obvious faults." },
  { icon: FileText, title: "Detailed snag report", text: "An easy-to-follow, photo-referenced PDF you can share with your estate agent and use to plan repairs." },
  { icon: Home, title: "Re-inspection", text: "A second look after repairs, so you can move towards listing and handover with greater peace of mind." },
];

const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().regex(/^[0-9 +()-]{9,20}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  suburb: z.string().trim().min(2, "Where is the property?").max(100),
  service: z.string().min(1),
  message: z.string().trim().max(1000).optional(),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSection />
      <TrustBar />
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2">
        <div><p className="text-sm font-medium text-muted-foreground">A little clarity goes a long way.</p><h2 className="mt-3 font-display text-2xl font-medium text-primary">Your next chapter starts with<br className="hidden md:block" /> knowing where you stand.</h2><p className="mt-3 max-w-md text-muted-foreground">From the first show day to the final handover, we help you understand what needs attention in your home.</p></div>
        <CallbackCard />
      </section>
      <Services />
      <Process />
      <QuoteSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2">
      <BrandMark className={`h-9 w-auto ${light ? "text-primary-foreground" : "text-primary"}`} />
      <span className={`font-display text-lg font-semibold ${light ? "text-primary-foreground" : "text-primary"}`}>
        Building <span className="text-primary">Basics</span>
      </span>
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden gap-7 text-sm font-medium text-muted-foreground md:flex">
          <a href="#services" className="hover:text-gold-text">Services</a>
          <a href="#process" className="hover:text-gold-text">How it works</a>
          <a href="#quote" className="hover:text-gold-text">Contact</a>
        </nav>
        <Button asChild className="bg-gold text-gold-foreground shadow-none hover:bg-gold/85"><a href="#quote">Get a quote <ArrowRight /></a></Button>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-secondary text-primary">
      <img src={hero} alt="A home inspector checking a property overlooking Cape Town" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[60%_center]" />
      <div className="hero-wash absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-40 md:py-8 lg:py-16">
        <div className="max-w-lg">
          <p className="mb-5 flex items-center gap-2 text-xs font-medium uppercase text-gold-text"><MapPin className="size-3.5" /> Independent inspections · Western Cape</p>
          <h1 className="font-display text-4xl font-medium leading-tight lg:text-5xl">Home inspections before you sell</h1>
          <p className="mt-4 font-display text-3xl font-normal leading-snug text-primary lg:text-4xl">A clearer picture.<br />A more confident sale.</p>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">Find the little things before they become big surprises. Independent snag assessments to help you prepare your home for its next owner.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="bg-gold text-gold-foreground shadow-none hover:bg-gold/85"><a href="#quote">Get a free quote <ArrowRight /></a></Button>
            <Button asChild variant="link" className="px-2 text-gold-text"><a href="#services">Explore our services <ArrowRight /></a></Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CallbackCard() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(e.currentTarget);
    const r = z.object({ name: z.string().trim().min(2).max(100), phone: z.string().trim().regex(/^[0-9 +()-]{9,20}$/) })
      .safeParse({ name: fd.get("name"), phone: fd.get("phone") });
    if (!r.success) return setError("Please enter your name and a valid phone number.");
    setError(""); setSending(true);
    const sent = await sendEnquiry("callback", fd);
    setSending(false);
    if (sent) { setDone(true); trackLead("callback"); } else setError(SEND_FAILED);
  }
  return (
    <div className="self-center rounded-lg border bg-card p-6 text-card-foreground soft-shadow">
      {done ? (
        <div className="py-8 text-center">
          <CheckCircle2 className="mx-auto size-10 text-gold" />
          <p className="mt-3 font-display text-xl font-semibold text-primary">Thanks! We'll call you back.</p>
          <p className="text-sm text-muted-foreground">Usually within 2 working hours.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-primary">Request a call-back</h2>
          <p className="text-sm text-muted-foreground">Thinking of selling? Let’s talk about your property.</p>
          <Field label="Your name" name="name" />
          <Field label="Phone number" name="phone" type="tel" />
          <Honeypot />
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button disabled={sending} className="h-11 w-full shadow-none">{sending ? "Sending…" : "Call me back"} <Phone /></Button>
          <PrivacyLine />
        </form>
      )}
    </div>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string | undefined }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input name={name} type={type} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 outline-hidden focus:ring-2 focus:ring-ring" />
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

// Hidden from people; bots that fill it in are ignored by enquiry.php.
function Honeypot() {
  return <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />;
}

function PrivacyLine() {
  return <p className="text-xs text-muted-foreground">We use your details only to deal with your enquiry. See our <a href="/privacy/" className="underline underline-offset-2">privacy notice</a>.</p>;
}

// Sits below the cookie bar, which covers it until the visitor has answered.
function WhatsAppButton() {
  return (
    <a href={WHATSAPP_LINK} target="_blank" rel="noopener" onClick={trackWhatsApp} className="fixed bottom-4 right-4 z-30 flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground soft-shadow hover:bg-primary/90">
      <MessageCircle className="size-5" /> WhatsApp us
    </a>
  );
}

function TrustBar() {
  const items = ["Independent advice", "Photo-referenced findings", "Report within 48 hours", "Across the Western Cape"];
  return (
    <div className="border-b bg-background text-muted-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 py-4 text-xs font-medium md:grid-cols-4">
        {items.map((i) => <span key={i} className="flex items-center gap-2"><CheckCircle2 className="size-4 shrink-0 text-gold" />{i}</span>)}
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20">
      <p className="text-sm font-semibold uppercase text-gold-text">Our services</p>
      <h2 className="mt-2 max-w-2xl font-display text-3xl font-medium text-primary md:text-4xl">Thoughtful checks. Clear answers.</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article key={s.title} className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-gold/50">
            <div className="flex items-start justify-between">
              <span className="grid size-11 place-items-center rounded-full bg-secondary text-primary"><s.icon className="size-5" /></span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-primary">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["Book", "Tell us where your home is and when you plan to sell."],
    ["Inspect", "We spend 2–4 hours checking every room and the exterior."],
    ["Report", "You receive a photo-referenced snag list within 48 hours."],
    ["Prepare & sell", "Plan repairs with your contractor — we can re-check them."],
  ];
  return (
    <section id="process" className="bg-secondary text-primary">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <img src={crack} alt="Inspector marking a crack in plaster" loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover" />
          <img src={level} alt="Inspector checking a floor with a spirit level" loading="lazy" className="mt-10 aspect-[3/4] w-full rounded-lg object-cover" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase text-gold-text">How it works</p>
          <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">A simple path to selling with confidence.</h2>
          <ol className="mt-8 space-y-6">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold font-display font-medium text-gold-foreground">{i + 1}</span>
                <div><h3 className="font-display text-lg font-semibold">{t}</h3><p className="text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setSendError("");
    const fd = new FormData(e.currentTarget);
    const r = leadSchema.safeParse(Object.fromEntries(fd));
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      return setErrors(errs);
    }
    setErrors({}); setSending(true);
    const sent = await sendEnquiry("quote", fd);
    setSending(false);
    if (sent) { setDone(true); trackLead("quote"); } else setSendError(SEND_FAILED);
  }
  return (
    <section id="quote" className="bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-semibold uppercase text-gold-text">Contact us</p>
          <h2 className="mt-2 font-display text-3xl font-medium text-primary md:text-4xl">Let’s get your home ready.</h2>
          <p className="mt-3 text-muted-foreground">Send us your details and we'll confirm a quote and inspection date within one working day.</p>
          <ul className="mt-8 space-y-4 text-primary">
            <li className="flex gap-3"><Phone className="size-5 text-gold" /> <a href={PHONE_LINK} className="hover:underline">{PHONE}</a></li>
              <li className="flex items-center gap-3"><MessageCircle className="size-5 text-gold" /> <a href={WHATSAPP_LINK} target="_blank" rel="noopener" onClick={trackWhatsApp} className="hover:underline">WhatsApp us</a></li>
            <li className="flex gap-3"><Mail className="size-5 text-gold" /> <a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a></li>
            <li className="flex gap-3"><MapPin className="size-5 text-gold" /> Durbanville, Western Cape</li>
            <li className="flex gap-3"><Clock className="size-5 text-gold" /> Mon–Fri 09:00–17:00</li>
          </ul>
        </div>
        <div className="rounded-lg border bg-card p-7 soft-shadow">
          {done ? (
            <div className="py-16 text-center">
              <CheckCircle2 className="mx-auto size-12 text-gold" />
              <p className="mt-4 font-display text-2xl font-semibold text-primary">Request received!</p>
              <p className="text-muted-foreground">We'll be in touch within one working day.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" error={errors["name"]} />
              <Field label="Phone" name="phone" type="tel" error={errors["phone"]} />
              <Field label="Email" name="email" type="email" error={errors["email"]} />
              <Field label="Property suburb / town" name="suburb" error={errors["suburb"]} />
              <label className="block text-sm font-medium sm:col-span-2">
                Service needed
                <select name="service" className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5">
                  {services.map((s) => <option key={s.title}>{s.title}</option>)}
                </select>
              </label>
              <label className="block text-sm font-medium sm:col-span-2">
                Listing / handover date & notes (optional)
                <textarea name="message" rows={4} maxLength={1000} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5" />
              </label>
              <Honeypot />
              {sendError && <p role="alert" className="text-sm text-destructive sm:col-span-2">{sendError}</p>}
              <Button disabled={sending} className="h-11 bg-gold text-gold-foreground shadow-none hover:bg-gold/85 sm:col-span-2">{sending ? "Sending…" : "Send my request"} <ArrowRight /></Button>
              <div className="sm:col-span-2"><PrivacyLine /></div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-background text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-24 pt-10 text-sm md:flex-row md:items-center md:justify-between">
        <Logo />
        <div className="flex gap-2 text-primary">
          <a href={FACEBOOK} aria-label="Building Basics on Facebook" className="grid size-11 place-items-center rounded-full border hover:border-gold hover:text-gold-text"><Facebook className="size-5" /></a>
          <a href={INSTAGRAM} aria-label="Building Basics on Instagram" className="grid size-11 place-items-center rounded-full border hover:border-gold hover:text-gold-text"><Instagram className="size-5" /></a>
        </div>
        <p>© 2026 Building Basics · buildingbasics.co.za · Serving the Western Cape · <a href="/privacy/" className="underline underline-offset-2 hover:text-primary">Privacy notice</a></p>
      </div>
    </footer>
  );
}
