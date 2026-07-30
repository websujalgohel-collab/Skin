import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { posts } from "@/data/blog";
import { Reveal } from "@/components/ui-luxe/Reveal";
import { SectionHeading } from "@/components/ui-luxe/SectionHeading";

export function BlogGrid({ limit }: { limit?: number }) {
  const list = limit ? posts.slice(0, limit) : posts;
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Journal"
          title="Clinical insight, plainly written"
          description="Notes from our specialists on skin, hair, weight and everyday wellness."
        />
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {list.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] glass-card gradient-border transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_70px_-30px_var(--glow-1)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <span className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    {post.category}
                  </span>
                  <h3 className="mt-3 text-lg leading-snug font-semibold">{post.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <span className="mt-5 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {post.date} · {post.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-primary">
                      Read More
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
