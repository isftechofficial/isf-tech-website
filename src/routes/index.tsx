import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-tech.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CTASection, Eyebrow, LinkButton, SectionHeading } from "@/components/site/ui";
import { benefits, capabilities, services, whyChooseUs } from "@/lib/site-data";

const title = "ISF Tech | Technology & Digital Solutions";
const description =
  "ISF Tech provides innovative software, web, cloud, AI and digital technology solutions designed to help businesses grow.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "ISF Tech",
          description,
          telephone: "0319-0805191",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Office # 2 B11/1 B Block Satellite Town, Chandi Chowk, Asghar Mall Scheme",
            addressLocality: "Rawalpindi",
            postalCode: "46000",
            addressCountry: "PK",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="overflow-hidden border-b border-border bg-linear-to-b from-surface-blue to-background">
        <div className="container-page grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <Eyebrow>Technology • Innovation • Solutions</Eyebrow>
            <h1 className="mt-4 text-4xl leading-[1.08] font-bold md:text-5xl lg:text-[4rem]">
              Building Smarter Technology for a Digital Future
            </h1>
            <p className="mt-6 max-w-xl text-lg">
              ISF Tech helps businesses transform ideas into reliable, scalable and innovative
              digital solutions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton to="/services">
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton to="/contact" variant="secondary">
                Talk to Our Team
              </LinkButton>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { k: "End-to-end", v: "Delivery" },
                { k: "Senior", v: "Engineering team" },
                { k: "Long-term", v: "Partnership" },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="text-lg font-bold text-navy">{s.k}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={90}>
            <img
              src={heroImage}
              alt="Abstract illustration of dashboards, data and connected technology systems"
              width={1280}
              height={1024}
              fetchPriority="high"
              className="w-full rounded-2xl border border-border bg-background object-cover shadow-[var(--shadow-card)]"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why ISF Tech"
            title="Technology That Moves Your Business Forward"
            description="We combine technology, strategy and innovation to help organisations solve complex business challenges — and turn them into working systems people actually use."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 60} className="card-surface p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-blue text-primary">
                  <b.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm">{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we do"
            title="Our Technology Services"
            description="Six core capabilities, delivered by one team that stays with you after launch."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 70}>
                <Link
                  to="/services"
                  hash={service.slug}
                  className="card-surface group flex h-full flex-col p-7"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-blue text-primary">
                    <service.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm">{service.short}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Learn more
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <LinkButton to="/services" variant="secondary">
              View All Services
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our difference"
            title="Why Businesses Choose ISF Tech"
            align="left"
          />
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {whyChooseUs.map((item, i) => (
              <Reveal
                key={item.number}
                delay={i * 60}
                className="border-t border-border pt-6"
              >
                <span className="text-sm font-semibold tracking-widest text-primary">
                  {item.number}
                </span>
                <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-blue section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Capabilities"
            title="Technologies We Work With"
            description="A pragmatic stack, chosen per project for fit, maturity and long-term support."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((group, i) => (
              <Reveal key={group.group} delay={(i % 3) * 60} className="card-surface p-7">
                <h3 className="text-base font-semibold">{group.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-body-text"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
