// Tracking loads only after a visitor agrees. With both IDs empty, nothing loads and no banner shows.
// The site needs a published privacy notice while either ID is set.
export const GTM_ID = "GTM-NKBHFFT2"; // Google tag; Google Analytics is set up inside this container, so do not add it here too
export const PIXEL_ID = ""; // Meta (Facebook) Pixel, digits only

const CHOICE_KEY = "analytics-consent";
export type Choice = "yes" | "no";
type Queue = ((...args: unknown[]) => void) & { queue?: unknown[]; callMethod?: (...args: unknown[]) => void; loaded?: boolean; version?: string };

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; fbq?: Queue; _fbq?: Queue }
}

export const trackingConfigured = (): boolean => Boolean(GTM_ID || PIXEL_ID);

export function savedChoice(): Choice | null {
  try {
    const value = localStorage.getItem(CHOICE_KEY);
    return value === "yes" || value === "no" ? value : null;
  } catch {
    return null;
  }
}

export function saveChoice(choice: Choice): void {
  try { localStorage.setItem(CHOICE_KEY, choice); } catch { /* storage blocked: ask again next visit */ }
}

function addScript(src: string): void {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.append(script);
}

let started = false;

// Call only after the visitor has agreed.
export function startTracking(): void {
  if (started) return;
  started = true;
  if (GTM_ID) {
    const layer = (window.dataLayer ??= []);
    // Google's tag reads the arguments object itself, so an array does not work here.
    // eslint-disable-next-line prefer-rest-params
    window.gtag = function gtag() { layer.push(arguments); };
    window.gtag("js", new Date());
    addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  }
  if (PIXEL_ID) {
    const fbq: Queue = (...args) => { if (fbq.callMethod) fbq.callMethod(...args); else fbq.queue?.push(args); };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = window._fbq = fbq;
    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }
}

// Counts a sent enquiry. No names, numbers or addresses are passed on.
export function trackLead(form: "callback" | "quote"): void {
  if (!started) return;
  window.gtag?.("event", "generate_lead", { form });
  window.fbq?.("track", "Lead", { content_name: form });
}
