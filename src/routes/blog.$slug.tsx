import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Clock, Facebook, Linkedin, Twitter, User } from "lucide-react";
import { CTASection } from "@/components/site/ui";
import { blogPosts, getPost, type BlogPost } from "@/lib/site-data";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Article not found | ISF Tech" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    const title = `${post.title} | ISF Tech`;
    return {
      meta: [
        { title },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: { "@type": "Organization", name: post.author },
            publisher: { "@type": "Organization", name: "ISF Tech" },
          }),
        },
      ],
    };
  },
  notFoundComponent: ArticleNotFound,
  component: ArticlePage,
});

function ArticleNotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-bold">Article not found</h1>
      <p className="mt-3">The article you're looking for doesn't exist or has been moved.</p>
      <Link to="/blog" className="mt-6 inline-block font-semibold text-primary">
        Back to the blog
      </Link>
    </div>
  );
}

function ArticlePage() {
  const { post } = Route.useLoaderData() as { post: BlogPost };
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="border-b border-border bg-surface-blue py-14 md:py-20">
          <div className="container-page mx-auto max-w-[850px]">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All articles
            </Link>
            <span className="mt-6 inline-block rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">
              {post.category}
            </span>
            <h1 className="mt-4 text-3xl leading-tight font-bold md:text-5xl">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4" aria-hidden="true" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <time dateTime={post.date}>{post.displayDate}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </div>
        </header>

        <div className="container-page mx-auto max-w-[850px] py-12 md:py-16">
          <img
            src={post.image}
            alt={post.imageAlt}
            width={1280}
            height={800}
            className="w-full rounded-2xl border border-border object-cover"
          />

          <div className="mt-10 space-y-6">
            {post.content.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} className="pt-4 text-2xl font-bold md:text-3xl">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="list-disc space-y-2 pl-6">
                    {block.items.map((item) => (
                      <li key={item} className="text-body-text">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-lg">
                  {block.text}
                </p>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-border pt-8">
            <span className="text-sm font-semibold">Share this article</span>
            {[
              { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/sharing/share-offsite/?url=" },
              { label: "X", icon: Twitter, href: "https://twitter.com/intent/tweet?url=" },
              { label: "Facebook", icon: Facebook, href: "https://www.facebook.com/sharer/sharer.php?u=" },
            ].map((s) => (
              <a
                key={s.label}
                href={`${s.href}${encodeURIComponent(`/blog/${post.slug}`)}`}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Share on ${s.label}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-navy transition-colors hover:border-primary hover:text-primary"
              >
                <s.icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </article>

      <section className="bg-surface section-y">
        <div className="container-page">
          <h2 className="text-2xl font-bold md:text-3xl">Related Articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="card-surface flex h-full flex-col overflow-hidden"
              >
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="h-40 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold tracking-wide text-primary uppercase">
                    {p.category}
                  </span>
                  <h3 className="mt-3 text-base font-semibold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}