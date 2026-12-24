import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck, Phone } from "lucide-react";
import AreaLine, { AreaLineScript } from "@/components/AreaLine";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import FAQJsonLd from "@/components/FAQJsonLd";
import FAQSection from "@/components/FAQSection";
import JsonLd from "@/components/JsonLd";
import LastUpdated from "@/components/LastUpdated";
import LeadCapture from "@/components/LeadCapture";
import JobStories from "@/components/JobStories";
import ReviewGrid from "@/components/ReviewGrid";
import ReviewRatingLine from "@/components/ReviewRatingLine";
import { projectsForPair, serviceCityPagesForCity, serviceCityLabel, type ServiceCityPair } from "@/data/service-city";
import { SERVICE_CITY_CONTENT } from "@/data/service-city-content";
import { FACTS } from "@/lib/business-facts";
import { cityLabel, cityPath, getCity } from "@/lib/cities";
import { absoluteUrl, LICENSES, phoneFor, SITE_URL } from "@/lib/constants";
import { checkboxServicesForSlug } from "@/lib/lead";
import { getProject, projectPair } from "@/lib/projects";
import { reviewsForCity } from "@/lib/reviews";
import { serviceSchema } from "@/lib/schema";
import { getServiceBySlug } from "@/lib/services";

const NEXT_STEPS = [
  { title: "You tell us what's going on", description: `Call or send the form. We respond ${FACTS.responseTime}.` },
  { title: "You get a written price", description: `Free, line by line, within ${FACTS.estimateTurnaround}. Say no and you owe nothing.` },
  { title: "We do the work", description: `Most jobs are booked within ${FACTS.schedulingWindow}. We clean up before we leave.` },
];

/** One service in one city. Copy lives in src/data/service-city-content.ts. */
export default function ServiceCityPage({ pair }: { pair: ServiceCityPair }) {
  const content = SERVICE_CITY_CONTENT[pair.slug]!;
  const city = getCity(pair.citySlug)!;
  const svc = getServiceBySlug(pair.serviceSlug)!;
  const phone = phoneFor(city.stateAbbr);
  const path = `/${pair.slug}`;
  const label = cityLabel(city);
  const proofJob = getProject(content.proof.projectSlug);
  const proof = proofJob ? projectPair(proofJob) : null;
  const jobs = projectsForPair(pair);
  const reviews = reviewsForCity(city.name).filter((r) => !r.service || r.service.toLowerCase().includes(svc.shortTitle.toLowerCase().split(" ")[0]!));
  const covered = content.alsoCovers.map((slug) => getCity(slug)).filter((c) => c !== undefined);
  const related = content.relatedServices.map((slug) => getServiceBySlug(slug)).filter((s) => s !== undefined);
  const siblings = serviceCityPagesForCity(pair.citySlug).filter((p) => p.slug !== pair.slug);
  const licenseNumber = city.stateAbbr === "WA" ? LICENSES.washington : LICENSES.oregonCcb;
  const trust = [
    `${city.stateAbbr === "WA" ? "Washington" : "Oregon"} license #${licenseNumber}`,
    `Family-owned since ${FACTS.founded}`,
    `Most jobs booked in ${FACTS.schedulingWindow}`,
  ];

  return (
    <main>
      <JsonLd
        data={serviceSchema({
          name: `${content.heading} ${content.place}`,
          description: content.metaDescription,
          url: absoluteUrl(path),
          areaServed: [label, ...covered.filter((c) => c.kind !== "county").map(cityLabel)],
          image: proof ? `${SITE_URL}${proof[1].src}` : undefined,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Services", href: "/services" },
          { label: svc.shortTitle, href: `/${svc.slug}` },
          { label, href: path },
        ]}
      />

      <section className="relative overflow-hidden bg-brand-dark py-12 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-dark to-brand" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
          <div>
            <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
              {content.heading}
              <br />
              <AreaLine className="text-accent">{content.place}</AreaLine>
            </h1>
            <AreaLineScript />
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{content.lead}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={phone.href}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-7 py-4 text-lg font-bold text-gray-950 shadow-xl transition-colors hover:bg-accent-light"
              >
                <Phone className="h-5 w-5" aria-hidden />
                Call {phone.display}
              </a>
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-xl border-2 border-white/30 bg-white/10 px-7 py-4 text-lg font-bold text-white transition-colors hover:bg-white/20"
              >
                Get a Free Estimate
              </a>
            </div>
            <ReviewRatingLine onDark className="mt-6 text-base text-white/85" />
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CircleCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {proof ? (
            <figure>
              <div className="grid grid-cols-2 gap-1 overflow-hidden rounded-2xl bg-white/20 shadow-2xl">
                {proof.map((ph, i) => (
                  <div key={ph.src} className="relative aspect-[4/5]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 1023px) 48vw, 290px"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded bg-black/65 px-2.5 py-1 text-xs font-semibold capitalize text-white">
                      {ph.stage}
                    </span>
                  </div>
                ))}
              </div>
              <figcaption className="mt-3 text-sm text-white/80">{content.proof.caption}</figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">{content.coversHeading}</h2>
            <ul className="mt-6 space-y-3">
              {content.covers.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-800">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold text-gray-900">What happens next</h2>
            <ol className="mt-6 space-y-5">
              {NEXT_STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-gray-900">{step.title}</h3>
                    <p className="mt-1 text-gray-700">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="mt-12 font-display text-2xl font-bold text-gray-900">{content.price.heading}</h2>
            <p className="mt-3 leading-relaxed text-gray-700">{content.price.text}</p>
          </div>

          <div className="lg:sticky lg:top-28">
            <LeadCapture
              compact
              heading="Get a free estimate"
              city={city.name}
              stateAbbr={city.stateAbbr}
              defaultServices={checkboxServicesForSlug(svc.slug)}
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">{content.localHeading}</h2>
          <div className={`mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2 ${content.local.length === 3 ? "lg:grid-cols-3" : ""}`}>
            {content.local.map((block) => (
              <div key={block.heading}>
                <h3 className="text-lg font-bold text-gray-900">{block.heading}</h3>
                <p className="mt-2 leading-relaxed text-gray-700">{block.text}</p>
                {block.link ? (
                  <a
                    href={block.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-brand hover:underline"
                  >
                    {block.link.label}
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <JobStories
        projects={jobs}
        heading={content.jobsHeading}
        intro={content.jobsIntro}
        shownAlready={proof?.map((ph) => ph.src)}
      />

      <ReviewGrid reviews={reviews} heading={`Reviews from ${city.name}`} limit={3} />

      <CtaBand
        heading={content.cta.heading}
        text={content.cta.text}
        phone={phone}
        button={{ label: "Get a Free Estimate", href: "#quote" }}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900">Where we work around {city.name}</h2>
            <p className="mt-3 leading-relaxed text-gray-700">
              All of {city.name}, including {content.neighborhoods.slice(0, -1).join(", ")} and {content.neighborhoods.at(-1)}. We also cover:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {[city, ...covered].map((c) => (
                <li key={c.slug}>
                  <Link
                    href={cityPath(c.slug)}
                    className="inline-block rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand hover:bg-brand/20"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900">Often booked together</h2>
            <ul className="mt-4 space-y-2.5">
              {siblings.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="inline-flex items-center gap-2 font-medium text-brand hover:underline">
                    <ArrowRight className="h-4 w-4" aria-hidden />
                    {serviceCityLabel(p)}
                  </Link>
                </li>
              ))}
              {related.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="inline-flex items-center gap-2 font-medium text-brand hover:underline">
                    <ArrowRight className="h-4 w-4" aria-hidden />
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={`/${svc.slug}`} className="inline-flex items-center gap-2 font-medium text-brand hover:underline">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                  More about our {svc.shortTitle.toLowerCase()}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <FAQJsonLd faqs={content.faqs} />
      <FAQSection faqs={content.faqs} heading={content.faqHeading} />
      <LastUpdated date={content.updated} />
    </main>
  );
}
