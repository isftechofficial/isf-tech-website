import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow } from "@/components/site/ui";
import { company } from "@/lib/site-data";

const title = "Contact ISF Tech | Let's Build Something Great Together";
const description =
  "Get in touch with ISF Tech about software development, web and mobile apps, cloud, AI automation or IT consulting. We reply within one business day.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com", icon: Facebook },
  { label: "X", href: "https://x.com", icon: Twitter },
];

function ContactPage() {
  return (
    <section className="bg-surface-blue py-16 md:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-4 text-4xl leading-tight font-bold md:text-5xl">
            Let's Build Something Great Together
          </h1>
          <p className="mt-5 max-w-lg text-lg">
            Have a project, technology challenge, or business idea? Tell us about it and our team
            will get back to you.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy">Email</span>
                <span className="text-sm text-body-text">{company.email}</span>
              </span>
            </li>
            <li className="flex gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy">Phone</span>
                <a href={company.phoneHref} className="text-sm text-body-text hover:text-primary">
                  {company.phone}
                </a>
              </span>
            </li>
            <li className="flex gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy">Office</span>
                <span className="text-sm text-body-text">{company.address}</span>
              </span>
            </li>
          </ul>

          <div className="mt-10">
            <span className="text-sm font-semibold text-navy">Follow us</span>
            <ul className="mt-3 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`ISF Tech on ${s.label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-navy transition-colors hover:border-primary hover:text-primary"
                  >
                    <s.icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
