import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60 disabled:pointer-events-none";

export const buttonStyles = {
  primary: cn(base, "bg-primary px-6 py-3 text-primary-foreground hover:bg-deep-blue hover:shadow-[var(--shadow-hover)]"),
  secondary: cn(base, "border border-border bg-background px-6 py-3 text-navy hover:border-primary hover:text-primary"),
  ghost: cn(base, "px-3 py-2 text-navy hover:text-primary"),
  onDark: cn(base, "bg-background px-6 py-3 text-navy hover:bg-surface-blue"),
};

type Variant = keyof typeof buttonStyles;

export function LinkButton({
  variant = "primary",
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link className={cn(buttonStyles[variant], className)} {...props}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean | undefined }) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-semibold tracking-[0.18em] uppercase",
        dark ? "text-primary-foreground/70" : "text-primary",
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
      )}
    >
      {eyebrow ? <Eyebrow dark={dark}>{eyebrow}</Eyebrow> : null}
      <Tag
        className={cn(
          "mt-3 text-3xl leading-tight font-bold md:text-4xl lg:text-[2.75rem]",
          dark && "text-primary-foreground",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p className={cn("mt-4 text-base md:text-lg", dark && "text-primary-foreground/80")}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

export function CTASection({
  heading = "Have a Technology Challenge?",
  text = "Let's discuss how ISF Tech can turn your ideas and challenges into practical digital solutions.",
  buttonLabel = "Start a Conversation",
}: {
  heading?: string;
  text?: string;
  buttonLabel?: string;
}) {
  return (
    <section className="section-y">
      <div className="container-page">
        <Reveal className="overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center md:px-16 md:py-20">
          <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">{heading}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">{text}</p>
          <LinkButton to="/contact" variant="onDark" className="mt-8">
            {buttonLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-border bg-surface-blue py-16 md:py-24">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl leading-[1.1] font-bold md:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}