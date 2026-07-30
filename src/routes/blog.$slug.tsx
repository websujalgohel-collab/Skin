import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageTransition } from "@/components/layout/PageShell";
import { CTASection } from "@/components/sections/CTASection";
import { posts } from "@/data/blog";
import { LuxeLink } from "@/components/ui-luxe/LuxeButton";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Article not found" }, { name: "robots", content: "noindex" }] };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} | Auréa Clinic` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    };
  },
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  return (
    <PageTransition>
      <article className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
        <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          {post.category}
        </span>
        <h1 className="mt-4 text-3xl leading-tight font-semibold text-balance sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {post.date} · {post.readTime}
        </p>
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="mt-8 aspect-[16/9] w-full rounded-3xl object-cover"
        />
        <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
          {post.body.map((paragraph: string) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <LuxeLink to="/blog" variant="ghost" className="mt-10">
          Back to journal
        </LuxeLink>
      </article>
      <CTASection />
    </PageTransition>
  );
}
