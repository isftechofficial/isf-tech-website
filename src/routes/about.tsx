import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CTASection, PageHero, SectionHeading } from "@/components/site/ui";
import { approach, values } from "@/lib/site-data";

const title = "About ISF Tech | Technology With Purpose";
const description =
  "ISF Tech is a technology partner helping businesses solve real problems with reliable, innovative and scalable digital solutions.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ISF Tech"
        title="Technology With Purpose"
        description="At ISF Tech, we believe technology should solve real problems, create meaningful opportunities, and help businesses grow."
      />

      <section className="section-y">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-3xl font-bold md:text-4xl">Who We Are</h2>
            <p className="mt-5">
              ISF Tech is a technology company based in Rawalpindi, working with organisations that
              need software built properly. We design, engineer and support digital products —
              from internal business systems and customer-facing web platforms to mobile
              applications, cloud infrastructure and applied automation.
            </p>
            <p className="mt-4">
              Our clients range from growing businesses digitising manual processes for the first
              time to established teams modernising ageing systems. In every engagement, we begin
              by understanding the commercial objective, then choose the technology that serves it
              — not the other way around.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Senior engineers involved from discovery to delivery",
                "Transparent scoping, estimates and communication",
                "Solutions documented and handed over cleanly",
                "Long-term support and iteration after launch",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-body-text">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80}>
            <img
              src={aboutTeam}
              alt="ISF Tech engineers collaborating in a bright modern office"
              width={1280}
              height={960}
              loading="lazy"
              className="w-full rounded-2xl border border-border object-cover shadow-[var(--shadow-card)]"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface-blue section-y">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {[
            {
              heading: "Our Mission",
              text: "To empower businesses through reliable, innovative and scalable technology solutions that create measurable value.",
            },
            {
              heading: "Our Vision",
              text: "To become a trusted technology partner for organisations building the future of their industries.",
            },
          ].map((item, i) => (
            <Reveal key={item.heading} delay={i * 80} className="card-surface p-8 md:p-10">
              <h2 className="text-2xl font-bold md:text-3xl">{item.heading}</h2>
              <p className="mt-4 text-lg">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we stand for"
            title="Our Values"
            description="The principles that shape how we work with clients and with each other."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 60} className="card-surface p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-blue text-primary">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm">{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="How we work"
            title="Our Approach"
            description="A clear, four-step process that keeps projects predictable from first conversation to long-term growth."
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
        heading="Let's Talk About Your Next Project"
        text="Tell us where you want the business to go, and we'll tell you honestly how technology can help you get there."
      />
    </>
  );
}