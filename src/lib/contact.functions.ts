import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid work email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.string().trim().max(80).optional().or(z.literal("")),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a little more").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    // Server-side handling of the enquiry. Credentials are never exposed to the
    // browser; email delivery is configured server-side once a sender domain
    // is verified for the project.
    console.info("[contact] new enquiry", {
      name: data.name,
      email: data.email,
      company: data.company || null,
      service: data.service || null,
      budget: data.budget || null,
      receivedAt: new Date().toISOString(),
    });

    return { ok: true as const };
  });