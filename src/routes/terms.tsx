import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/ui";
import { company } from "@/lib/site-data";

const title = "Terms of Service | ISF Tech";
const description =
  "The terms that apply when you use the ISF Tech website and engage ISF Tech for technology services.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terms" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Please read these terms carefully before using this website or engaging our services."
      />
      <section className="section-y">
        <div className="container-page mx-auto max-w-[800px] space-y-6">
          <h2 className="text-2xl font-bold">Use of this website</h2>
          <p>
            Content on this website is provided for general information about ISF Tech and its
            services. It does not constitute a binding offer or professional advice for a specific
            situation.
          </p>
          <h2 className="text-2xl font-bold">Engagements</h2>
          <p>
            Project scope, deliverables, timelines, fees and intellectual property arrangements are
            defined in a separate written agreement for each engagement. Those terms take precedence
            over anything stated here.
          </p>
          <h2 className="text-2xl font-bold">Intellectual property</h2>
          <p>
            The ISF Tech name, logo, site design and written content are owned by ISF Tech and may
            not be reproduced without written permission.
          </p>
          <h2 className="text-2xl font-bold">Contact</h2>
          <p>
            Questions about these terms can be sent to {company.email} or discussed by phone on{" "}
            {company.phone}.
          </p>
        </div>
      </section>
    </>
  );
}
