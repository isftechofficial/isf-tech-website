import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { CTASection, LinkButton, PageHero, SectionHeading } from "@/components/site/ui";
import { approach, services } from "@/lib/site-data";

const title = "Technology Services | ISF Tech";
const description =
  "Software development, web and mobile apps, cloud solutions, AI automation and IT consulting — practical technology services from ISF Tech.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Technology Services Built Around Your Business"
        description="From software development to digital transformation, ISF Tech provides practical technology solutions designed to create measurable business value."
      />

      <section className="section-y">
        <div className="container-page space-y-6">
          {services.map((service, i) => (
            <Reveal
              as="article"
              key={service.slug}
              delay={(i % 2) * 60}
              className="card-surface scroll-mt-28 p-8 md:p-10"
            >
              <div id={service.slug} className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-blue text-primary">
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold md:text-3xl">{service.title}</h2>
                  <p className="mt-4">{service.description}</p>
                  <LinkButton to="/contact" variant="secondary" className="mt-6">
                    Learn More
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </LinkButton>
                </div>
                <div className="rounded-xl bg-surface p-6">
                  <h3 className="text-sm font-semibold tracking-wide uppercase">
                    Key capabilities
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex gap-3 text-sm text-body-text">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface-blue section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Engagement"
            title="How a Project Runs"
            description="A predictable delivery process, whatever the size of the engagement."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 70} className="card-surface p-7">
                <span className="text-sm font-semibold tracking-widest text-primary">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        heading="Not Sure Which Service You Need?"
        text="Describe the problem and we'll recommend the most practical path forward — no obligation."
        buttonLabel="Get Started"
      />
    </>
  );
}