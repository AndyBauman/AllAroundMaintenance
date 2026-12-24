import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import LastUpdated from "@/components/LastUpdated";
import { pageDate } from "@/data/content-dates";
import { absoluteUrl, LEGAL_NAME, PHONE, PHONE_HREF, PHONE_WA, PHONE_WA_HREF } from "@/lib/constants";
import { webPageSchema } from "@/lib/schema";
import { socialMeta } from "@/lib/social";

const TITLE = "Privacy Policy";
const DESCRIPTION = "What this website collects when you visit or ask for an estimate, why we collect it, who sees it, and how to have it removed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
  ...socialMeta(TITLE, DESCRIPTION, "/privacy-policy"),
};

/**
 * Describes what the site does today. Keep it in step with the code and with Tag Manager:
 * the quote form (lead-delivery.ts), attribution (lead.ts) and the tags loaded in layout.tsx.
 */
const TOOLS: [string, string][] = [
  ["Google Analytics and Google Tag Manager", "Count visits and show us which pages people use."],
  ["Google Ads and the Meta (Facebook) Pixel", "Tell us which ads bring people here. They can also show you our ads on other sites after you visit."],
  ["CallRail", "Matches a phone call to the page or ad that led to it."],
  ["ClickCease", "Spots fake clicks on our ads."],
  ["Statcounter", "Counts visits."],
];

const h2 = "mt-10 font-display text-2xl font-bold text-gray-900";
const p = "mt-3 leading-relaxed text-gray-700";
const a = "font-semibold text-brand hover:underline";

export default function PrivacyPolicyPage() {
  const updated = pageDate("/privacy-policy");
  return (
    <main>
      <JsonLd data={webPageSchema({ name: TITLE, description: DESCRIPTION, url: absoluteUrl("/privacy-policy"), dateModified: updated })} />
      <Breadcrumbs items={[{ label: TITLE, href: "/privacy-policy" }]} />
      <section className="bg-white pb-16 pt-4">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-extrabold text-gray-900">{TITLE}</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            {LEGAL_NAME} runs this website. This page says what it collects, why, and who sees it.
          </p>

          <h2 className={h2}>When you ask for an estimate</h2>
          <p className={p}>
            We get what you type into the form: your name, email, phone number, how you heard about us, the work you need, your
            address if you give it, and your message. We use it to answer you, price the job, schedule it and keep a record of it.
          </p>
          <p className={p}>
            A few details come along with the form. They are the page you sent it from, the site that linked you here, your browser
            type, and any ad tags in the link you followed. We also store a scrambled version of your IP address, which helps us
            block spam.
          </p>

          <h2 className={h2}>When you just look around</h2>
          <p className={p}>These tools run on the site. They use cookies or similar identifiers.</p>
          <dl className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
            {TOOLS.map(([name, what]) => (
              <div key={name} className="grid gap-1 py-3 sm:grid-cols-[15rem_1fr] sm:gap-6">
                <dt className="font-semibold text-gray-900">{name}</dt>
                <dd className="text-gray-700">{what}</dd>
              </div>
            ))}
          </dl>
          <p className={p}>
            You can block cookies in your browser and the site still works, estimate form included. You can also turn off ads based
            on your visits in your{" "}
            <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className={a}>
              Google ad settings
            </a>{" "}
            and{" "}
            <a href="https://www.facebook.com/adpreferences" target="_blank" rel="noopener noreferrer" className={a}>
              Facebook ad settings
            </a>
            , and install Google&apos;s{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className={a}>
              Analytics opt-out
            </a>
            .
          </p>

          <h2 className={h2}>Who sees it</h2>
          <p className={p}>
            Our own people, and the companies that keep the site running: Vercel hosts it, Supabase stores the requests, and Resend
            delivers them to our inbox. The tools listed above get the visit data described there. We do not sell the details you
            send us. We hand them over only if the law requires it.
          </p>

          <h2 className={h2}>Seeing, fixing or deleting your details</h2>
          <p className={p}>
            We keep requests with our job records. To see what we have, correct it or ask us to delete it, call{" "}
            <a href={PHONE_HREF} className={a}>
              {PHONE}
            </a>{" "}
            in Portland or{" "}
            <a href={PHONE_WA_HREF} className={a}>
              {PHONE_WA}
            </a>{" "}
            in Vancouver.
          </p>

          <h2 className={h2}>Changes</h2>
          <p className={p}>If we change what the site collects, we update this page and the date below.</p>
        </div>
      </section>
      <LastUpdated date={updated} showReviewedBy={false} />
    </main>
  );
}
