import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { forgetChoice } from "@/lib/analytics";

const TITLE = "Privacy notice | Building Basics";
const DESCRIPTION = "What Building Basics does with the details you send us, who can see them, and your rights under South African privacy law.";
const URL = "https://buildingbasics.co.za/privacy/";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: Privacy,
});

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10 space-y-3">
      <h2 className="font-display text-xl font-semibold text-primary">{title}</h2>
      {children}
    </section>
  );
}

const list = "list-disc space-y-2 pl-5";
const link = "text-primary underline underline-offset-2";

function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
          <a href="/" className="flex items-center gap-2 text-primary">
            <BrandMark />
            <span className="font-display text-lg font-semibold">Building Basics</span>
          </a>
          <a href="/" className="text-sm font-medium hover:underline">Back to website</a>
        </div>
      </header>
      <main id="privacy-notice" className="mx-auto max-w-3xl px-5 py-12 leading-relaxed">
        <h1 className="font-display text-3xl font-medium text-primary md:text-4xl">Privacy notice</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: 20 December 2026</p>
        <p className="mt-6">
          This notice explains what we do with your personal information when you use this website or contact us. We follow
          the Protection of Personal Information Act 4 of 2013 (POPIA).
        </p>

        <Part title="Who we are">
          <p>
            Building Basics is the trading name of Juan Potgieter, a sole trader in Durbanville, Western Cape, 7550. He is
            responsible for your information and is our Information Officer. Ask us if you need our full street address.
          </p>
          <p>
            Email: <a className={link} href="mailto:info@buildingbasics.co.za">info@buildingbasics.co.za</a><br />
            Phone: <a className={link} href="tel:+27799557555">079 955 7555</a>
          </p>
        </Part>

        <Part title="What we collect and why">
          <ul className={list}>
            <li><strong>Call-back form:</strong> your name and phone number, so that we can call you.</li>
            <li><strong>Quote form:</strong> your name, phone number, email address, the property's suburb or town, the service you want and any notes you add, so that we can prepare a quote and arrange an inspection.</li>
            <li><strong>Calls, emails and WhatsApp:</strong> the details you give us, so that we can help you. WhatsApp also shows us your number and profile name.</li>
            <li><strong>Website visits, only if you agree to cookies:</strong> pages viewed, how you found us, your general location and the type of device you use, so that we can improve the website, see which adverts bring in enquiries and show our adverts to people who may be interested.</li>
          </ul>
          <p>
            Giving us your details is your choice. If you leave out something a form needs, we cannot call you back or prepare
            a quote. We will not add you to a marketing list unless you agree to it. Please do not send ID numbers, bank details
            or other sensitive information through the forms.
          </p>
        </Part>

        <Part title="Who can see it">
          <p>We do not sell your information. We share it only with:</p>
          <ul className={list}>
            <li>the companies and people who run our website and email for us;</li>
            <li>Google, which provides our website statistics, only if you agree to cookies;</li>
            <li>Meta, which runs Facebook and Instagram, only if you agree to cookies;</li>
            <li>WhatsApp, which is also owned by Meta, only if you choose to message us there; and</li>
            <li>authorities or others, where the law requires it.</li>
          </ul>
          <p>
            If you agree to cookies, we tell Google and Meta that an enquiry was sent or a WhatsApp link was tapped, but not what you typed. Meta may link your visit to
            your Facebook or Instagram account. Both companies may store and use this information outside South Africa, including
            in the United States, where privacy laws may differ from ours. See
            the <a className={link} href="https://policies.google.com/privacy">Google privacy policy</a> and
            the <a className={link} href="https://www.facebook.com/privacy/policy/">Meta privacy policy</a>.
          </p>
        </Part>

        <Part title="Cookies">
          <p>
            Cookies are small files saved on your device. We use Google Analytics cookies to count visits and enquiries,
            and Meta Pixel cookies to measure and target our Facebook and Instagram adverts. They load only if you agree, and the website works the same if you do not. Your browser also remembers your answer so
            that we do not keep asking.
          </p>
          <Button variant="outline" onClick={() => { forgetChoice(); window.location.reload(); }}>Change my cookie choice</Button>
        </Part>

        <Part title="How long we keep it and how we protect it">
          <p>
            We keep your details for as long as we need them to deal with your enquiry or inspection, or for as long as the law
            requires. After that we delete them.
          </p>
          <p>
            The website uses a secure connection, and access to our mailbox is limited. No system is completely secure. If
            someone gets hold of your information without permission, we will tell you and the Information Regulator as the law
            requires.
          </p>
        </Part>

        <Part title="Your rights">
          <p>You can ask us to:</p>
          <ul className={list}>
            <li>tell you what information we hold about you and give you a copy;</li>
            <li>correct or delete it; or</li>
            <li>stop using it, if you object or have changed your mind.</li>
          </ul>
          <p>Email us at <a className={link} href="mailto:info@buildingbasics.co.za">info@buildingbasics.co.za</a>. We may need to check who you are first.</p>
          <p>If you are unhappy with how we handle your information, you can complain to the Information Regulator:</p>
          <p>
            Woodmead North Office Park, 54 Maxwell Drive, Woodmead, Johannesburg, 2191<br />
            Phone: 010 023 5200 or 0800 017 160 (toll-free)<br />
            Email: enquiries@inforegulator.org.za<br />
            Website: <a className={link} href="https://inforegulator.org.za">inforegulator.org.za</a>
          </p>
        </Part>

        <Part title="Changes to this notice">
          <p>If we change this notice, we will post the new version here with a new date.</p>
        </Part>
      </main>
    </div>
  );
}
