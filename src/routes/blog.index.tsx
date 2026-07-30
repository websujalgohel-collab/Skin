import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";
import { BlogGrid } from "@/components/sections/BlogGrid";

const title = "Journal — Skin, Hair & Wellness Insights | Auréa Clinic";
const description =
  "Practical, doctor-written articles on acne, hair fall, sustainable weight loss and gut health.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Journal"
        title="Notes from our specialists"
        description="No fads, no fear-mongering — just clear guidance you can act on."
      />
      <BlogGrid />
    </PageTransition>
  );
}
