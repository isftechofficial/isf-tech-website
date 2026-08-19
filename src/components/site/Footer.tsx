import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import logo from "@/assets/isf-tech-logo.png";
import { company, services } from "@/lib/site-data";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com", icon: Facebook },
  { label: "X", href: "https://x.com", icon: Twitter },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <img
            src={logo}
            alt="ISF Tech logo"
            width={160}
            height={102}
            loading="lazy"
            className="h-12 w-auto object-contain"
          />
          <p className="mt-4 max-w-xs text-sm">{company.description}</p>
          <ul className="mt-5 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`ISF Tech on ${s.label}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-navy transition-colors hover:border-primary hover:text-primary"
                >
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Company">
          <h2 className="text-sm font-semibold tracking-wide uppercase">Company</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { label: "About", to: "/about" as const },
              { label: "Services", to: "/services" as const },
              { label: "Blog", to: "/blog" as const },
              { label: "Contact", to: "/contact" as const },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-body-text transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="text-sm font-semibold tracking-wide uppercase">Services</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services"
                  hash={s.slug}
                  className="text-body-text transition-colors hover:text-primary"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-wide uppercase">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-body-text">{company.email}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={company.phoneHref} className="text-body-text hover:text-primary">
                {company.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-body-text">{company.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-sm sm:flex-row">
          <p className="text-muted-foreground">© 2026 ISF Tech. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-muted-foreground hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-muted-foreground hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}