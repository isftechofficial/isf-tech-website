import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { CTASection, PageHero, buttonStyles } from "@/components/site/ui";
import { blogPosts, type BlogPost } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const title = "Insights, Ideas & Technology | ISF Tech Blog";
const description =
  "Insights on technology, software development, digital transformation, AI, cloud and the future of digital innovation from the ISF Tech team.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/blog" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const PAGE_SIZE = 4;

function BlogPage() {
  const [featured, ...rest] = blogPosts;
  const [visible, setVisible] = useState(PAGE_SIZE);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Insights, Ideas & Technology"
        description="Explore insights about technology, software development, digital transformation, AI, business and the future of digital innovation."
      />

      {featured ? (
        <section className="section-y">
          <div className="container-page">
            <Reveal>
              <Link
                to="/blog/$slug"
                params={{ slug: featured.slug }}
                className="card-surface group grid overflow-hidden lg:grid-cols-2"
              >
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="h-64 w-full object-cover lg:h-full"
                />
                <div className="p-8 md:p-10">
                  <span className="inline-block rounded-full bg-surface-blue px-3 py-1 text-xs font-semibold text-primary">
                    Featured · {featured.category}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold md:text-3xl">{featured.title}</h2>
                  <p className="mt-4">{featured.excerpt}</p>
                  <PostMeta post={featured} />
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Read More
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="bg-surface section-y">
        <div className="container-page">
          <h2 className="text-2xl font-bold md:text-3xl">Latest Articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.slice(0, visible).map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 60}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="card-surface group flex h-full flex-col overflow-hidden"
                >
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-semibold tracking-wide text-primary uppercase">
                      {post.category}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold">{post.title}</h3>
                    <p className="mt-2 flex-1 text-sm">{post.excerpt}</p>
                    <PostMeta post={post} small />
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Read More
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          {visible < rest.length ? (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className={buttonStyles.secondary}
              >
                Load More
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <CTASection
        heading="Want to Discuss One of These Topics?"
        text="Our team is happy to share how these ideas apply to your specific business context."
      />
    </>
  );
}

function PostMeta({ post, small }: { post: BlogPost; small?: boolean }) {
  return (
    <div
      className={cn(
        "mt-4 flex flex-wrap items-center gap-4 text-muted-foreground",
        small ? "text-xs" : "text-sm",
      )}
    >
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="h-4 w-4" aria-hidden="true" />
        <time dateTime={post.date}>{post.displayDate}</time>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-4 w-4" aria-hidden="true" />
        {post.readTime}
      </span>
    </div>
  );
}