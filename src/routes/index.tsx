import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import {
  ShieldCheck, ClipboardCheck, Ruler, Droplets, Zap, Home, FileText, MapPin, Phone, Mail, Clock, CheckCircle2, Car,
} from "lucide-react";
import hero from "../assets/hero.jpg";
import crack from "../assets/crack.jpg";
import level from "../assets/level.jpg";
import { TOWNS, travelFee, FREE_KM, RATE_PER_KM, BASE_TOWN } from "../lib/travel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Building Basics — Pre-handover Snag Assessments, Western Cape" },
      { name: "description", content: "Independent snag inspections before you take handover of your new home. Serving Cape Town, Winelands and the Overberg." },
      { property: "og:title", content: "Building Basics — Pre-handover Snag Assessments" },
      { property: "og:description", content: "Find the defects before you sign. Independent new-home inspections across the Western Cape." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "021 555 0142";
const EMAIL = "info@buildingbasics.co.za";

const services = [
  { icon: ClipboardCheck, title: "Pre-handover snag assessment", price: "from R2 950", text: "A room-by-room inspection of your new build before you sign the handover, with every defect photographed and listed." },
  { icon: Ruler, title: "Finishes & workmanship", price: "included", text: "Tiling, plaster, paint, joinery, doors and windows checked for level, alignment and finish quality." },
  { icon: Droplets, title: "Damp & waterproofing", price: "from R1 200", text: "Moisture-meter readings on walls, wet areas and roof spaces to catch leaks before winter does." },
  { icon: Zap, title: "Plumbing & electrical visual check", price: "included", text: "Taps, drainage, geysers, DB boards and plug points tested for obvious faults and compliance flags." },
  { icon: FileText, title: "Detailed snag report", price: "within 48h", text: "A clear, photo-referenced PDF report you can hand straight to your developer or contractor." },
  { icon: Home, title: "Re-inspection", price: "from R1 450", text: "We return to confirm that every listed snag has been properly fixed before final sign-off." },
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
      <Services />
      <Process />
      <Calculator />
      <QuoteSection />
      <Footer />
    </div>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2">
      <span className="grid size-9 place-items-center rounded-md bg-gold text-gold-foreground"><ShieldCheck className="size-5" /></span>
      <span className={`font-display text-lg font-extrabold tracking-tight ${light ? "text-primary-foreground" : "text-primary"}`}>
        Building<span className="text-gold">Basics</span>
      </span>
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-primary-foreground/10 bg-navy-deep/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo light />
        <nav className="hidden gap-7 text-sm font-medium text-primary-foreground/80 md:flex">
          <a href="#services" className="hover:text-gold">Services</a>
          <a href="#process" className="hover:text-gold">How it works</a>
          <a href="#travel" className="hover:text-gold">Travel costs</a>
          <a href="#quote" className="hover:text-gold">Contact</a>
        </nav>
        <a href="#quote" className="rounded-md bg-gold px-4 py-2 text-sm font-semibold text-gold-foreground hover:opacity-90">Book an inspection</a>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-deep text-primary-foreground">
      <img src={hero} alt="Inspector checking a new home in the Western Cape" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-linear-to-r from-navy-deep via-navy-deep/85 to-navy-deep/20" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
            <MapPin className="size-3.5" /> Western Cape · Independent inspectors
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] md:text-6xl">
            Find the defects <span className="text-gold">before</span> you sign for your new home.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-primary-foreground/80">
            Pre-handover snag assessments by qualified construction professionals. We check every wall, tile and tap — so your developer fixes it, not you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="rounded-md bg-gold px-6 py-3 font-semibold text-gold-foreground hover:opacity-90">Get a free quote</a>
            <a href="#travel" className="rounded-md border border-primary-foreground/30 px-6 py-3 font-semibold hover:bg-primary-foreground/10">Calculate travel cost</a>
          </div>
        </div>
        <CallbackCard />
      </div>
    </section>
  );
}

function CallbackCard() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = z.object({ name: z.string().trim().min(2).max(100), phone: z.string().trim().regex(/^[0-9 +()-]{9,20}$/) })
      .safeParse({ name: fd.get("name"), phone: fd.get("phone") });
    if (!r.success) return setError("Please enter your name and a valid phone number.");
    setError(""); setDone(true);
  }
  return (
    <div className="self-center rounded-xl border-t-4 border-gold bg-card p-6 text-card-foreground shadow-2xl">
      {done ? (
        <div className="py-8 text-center">
          <CheckCircle2 className="mx-auto size-10 text-gold" />
          <p className="mt-3 font-display text-xl font-bold text-primary">Thanks! We'll call you back.</p>
          <p className="text-sm text-muted-foreground">Usually within 2 working hours.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <h2 className="font-display text-xl font-bold text-primary">Request a call-back</h2>
          <p className="text-sm text-muted-foreground">Taking handover soon? Leave your details.</p>
          <Field label="Your name" name="name" />
          <Field label="Phone number" name="phone" type="tel" />
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button className="w-full rounded-md bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90">Call me back</button>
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

function TrustBar() {
  const items = ["NHBRC-registered builds", "20+ years in construction", "Report within 48 hours", "Cape Town to Garden Route"];
  return (
    <div className="bg-gold text-gold-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 py-4 text-sm font-semibold md:grid-cols-4">
        {items.map((i) => <span key={i} className="flex items-center gap-2"><CheckCircle2 className="size-4 shrink-0" />{i}</span>)}
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-gold">Our services</p>
      <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold text-primary md:text-4xl">Everything checked, documented and ready for your developer.</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article key={s.title} className="group rounded-xl border bg-card p-6 transition hover:-translate-y-1 hover:border-gold hover:shadow-lg">
            <div className="flex items-start justify-between">
              <span className="grid size-11 place-items-center rounded-lg bg-primary text-gold"><s.icon className="size-5" /></span>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-primary">{s.price}</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-primary">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["Book", "Tell us your handover date and address."],
    ["Inspect", "We spend 2–4 hours checking every room and the exterior."],
    ["Report", "You receive a photo-referenced snag list within 48 hours."],
    ["Fix & sign", "Your developer fixes the snags — we can re-check them."],
  ];
  return (
    <section id="process" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <img src={crack} alt="Inspector marking a crack in plaster" loading="lazy" className="aspect-[3/4] w-full rounded-xl object-cover" />
          <img src={level} alt="Inspector checking a floor with a spirit level" loading="lazy" className="mt-10 aspect-[3/4] w-full rounded-xl object-cover" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">How it works</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold md:text-4xl">Four simple steps to a defect-free handover.</h2>
          <ol className="mt-8 space-y-6">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold font-display font-extrabold text-gold-foreground">{i + 1}</span>
                <div><h3 className="font-display text-lg font-bold">{t}</h3><p className="text-primary-foreground/75">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Calculator() {
  const [town, setTown] = useState("Stellenbosch");
  const [custom, setCustom] = useState("");
  const km = town === "custom" ? Number(custom) || 0 : TOWNS.find((t) => t.name === town)?.km ?? 0;
  const fee = travelFee(km);
  return (
    <section id="travel" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-10 rounded-2xl border bg-card p-8 shadow-sm md:grid-cols-2 md:p-12">
        <div>
          <span className="grid size-12 place-items-center rounded-lg bg-gold text-gold-foreground"><Car className="size-6" /></span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-primary">Travel cost calculator</h2>
          <p className="mt-3 text-muted-foreground">
            We're based in {BASE_TOWN}. The first {FREE_KM} km are free; beyond that we charge R{RATE_PER_KM.toFixed(2)} per km for the return trip.
          </p>
          <label className="mt-6 block text-sm font-medium">
            Where is the property?
            <select value={town} onChange={(e) => setTown(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5">
              {TOWNS.map((t) => <option key={t.name} value={t.name}>{t.name} ({t.km} km)</option>)}
              <option value="custom">Other — enter distance</option>
            </select>
          </label>
          {town === "custom" && (
            <label className="mt-3 block text-sm font-medium">
              One-way distance from {BASE_TOWN} (km)
              <input type="number" min={0} max={1000} value={custom} onChange={(e) => setCustom(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5" />
            </label>
          )}
        </div>
        <div className="flex flex-col justify-center rounded-xl bg-navy-deep p-8 text-primary-foreground">
          <p className="text-sm uppercase tracking-widest text-gold">Estimated travel fee</p>
          <p className="mt-2 font-display text-5xl font-extrabold" data-testid="travel-fee">{fee === 0 ? "FREE" : `R${fee.toLocaleString("en-ZA")}`}</p>
          <p className="mt-3 text-sm text-primary-foreground/70">{km} km one way · {km * 2} km return</p>
          <a href="#quote" className="mt-6 inline-block rounded-md bg-gold px-5 py-3 text-center font-semibold text-gold-foreground hover:opacity-90">Get my full quote</a>
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = leadSchema.safeParse(Object.fromEntries(fd));
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      return setErrors(errs);
    }
    setErrors({}); setDone(true);
  }
  return (
    <section id="quote" className="bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">Contact us</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-primary md:text-4xl">Book your snag assessment</h2>
          <p className="mt-3 text-muted-foreground">Send us your details and we'll confirm a quote and inspection date within one working day.</p>
          <ul className="mt-8 space-y-4 text-primary">
            <li className="flex gap-3"><Phone className="size-5 text-gold" /> {PHONE}</li>
            <li className="flex gap-3"><Mail className="size-5 text-gold" /> {EMAIL}</li>
            <li className="flex gap-3"><MapPin className="size-5 text-gold" /> 14 Voortrekker Road, Bellville, 7530</li>
            <li className="flex gap-3"><Clock className="size-5 text-gold" /> Mon–Fri 07:30–17:00 · Sat 08:00–12:00</li>
          </ul>
        </div>
        <div className="rounded-xl bg-card p-7 shadow-sm">
          {done ? (
            <div className="py-16 text-center">
              <CheckCircle2 className="mx-auto size-12 text-gold" />
              <p className="mt-4 font-display text-2xl font-bold text-primary">Request received!</p>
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
                Handover date & notes (optional)
                <textarea name="message" rows={4} maxLength={1000} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5" />
              </label>
              <button className="rounded-md bg-gold py-3 font-semibold text-gold-foreground hover:opacity-90 sm:col-span-2">Send my request</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-deep text-primary-foreground/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm md:flex-row md:items-center md:justify-between">
        <Logo light />
        <p>© 2026 Building Basics (Pty) Ltd · buildingbasics.co.za · Serving the Western Cape</p>
      </div>
    </footer>
  );
}
