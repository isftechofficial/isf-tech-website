import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contactSchema, submitContact } from "@/lib/contact.functions";
import { budgetOptions, serviceOptions } from "@/lib/site-data";
import { buttonStyles } from "./ui";

type Errors = Partial<Record<string, string>>;

const fieldClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-navy transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none";

export function ContactForm() {
  const send = useServerFn(submitContact);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const fd = new FormData(form);
    const values = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      company: String(fd.get("company") ?? ""),
      service: String(fd.get("service") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
    };

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      await send({ data: parsed.data });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card-surface p-6 md:p-8">
      <h2 className="text-xl font-semibold">Send Us a Message</h2>
      <p className="mt-2 text-sm">We usually reply within one business day.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" name="name" required error={errors["name"]}>
          <input id="name" name="name" type="text" autoComplete="name" className={fieldClass} placeholder="Jane Ahmed" />
        </Field>
        <Field label="Work Email" name="email" required error={errors["email"]}>
          <input id="email" name="email" type="email" autoComplete="email" className={fieldClass} placeholder="jane@company.com" />
        </Field>
        <Field label="Phone Number" name="phone" error={errors["phone"]}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} placeholder="Optional" />
        </Field>
        <Field label="Company" name="company" error={errors["company"]}>
          <input id="company" name="company" type="text" autoComplete="organization" className={fieldClass} placeholder="Optional" />
        </Field>
        <Field label="Service Interested In" name="service">
          <select id="service" name="service" className={fieldClass} defaultValue="">
            <option value="">Select a service</option>
            {serviceOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Project Budget" name="budget">
          <select id="budget" name="budget" className={fieldClass} defaultValue="">
            <option value="">Select a budget range</option>
            {budgetOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Message" name="message" required error={errors["message"]}>
            <textarea
              id="message"
              name="message"
              rows={5}
              className={fieldClass}
              placeholder="Tell us about your project, timeline and goals."
            />
          </Field>
        </div>
      </div>

      <button type="submit" disabled={status === "sending"} className={`${buttonStyles.primary} mt-6 w-full`}>
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>

      <div aria-live="polite" className="mt-4">
        {status === "success" ? (
          <p className="flex items-start gap-2 rounded-lg bg-surface-blue p-4 text-sm text-navy">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            Thank you! Your message has been received. We'll get back to you shortly.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="flex items-start gap-2 rounded-lg bg-surface p-4 text-sm text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Something went wrong. Please try again or email us directly.
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  required,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-navy">
        {label}
        {required ? <span className="text-primary"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}