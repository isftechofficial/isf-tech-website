import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/ui";
import { company } from "@/lib/site-data";

const title = "Privacy Policy | ISF Tech";
const description =
  "How ISF Tech collects, uses and protects the personal information you share with us through our website and enquiry forms.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="We collect only the information we need to respond to your enquiry and deliver our services."
      />
      <section className="section-y">
        <div className="container-page mx-auto max-w-[800px] space-y-6">
          <h2 className="text-2xl font-bold">Information we collect</h2>
          <p>
            When you submit our contact form we collect your name, email address and any optional
            details you provide, such as phone number, company, service interest, budget range and
            the content of your message.
          </p>
          <h2 className="text-2xl font-bold">How we use it</h2>
          <p>
            Your information is used solely to respond to your enquiry, prepare proposals and
            communicate about services you have asked about. We do not sell or rent personal data.
          </p>
          <h2 className="text-2xl font-bold">Retention and security</h2>
          <p>
            Enquiry data is processed server-side and retained only as long as needed for the
            purpose it was provided. Credentials used for email delivery are stored securely on the
            server and are never exposed in the browser.
          </p>
          <h2 className="text-2xl font-bold">Your choices</h2>
          <p>
            You may request access to, correction of, or deletion of the information you have shared
            with us at any time by contacting us at {company.email} or {company.phone}.
          </p>
        </div>
      </section>
    </>
  );
}
