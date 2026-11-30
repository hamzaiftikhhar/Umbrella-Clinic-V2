"use client";

import { useMemo, useState, useTransition } from "react";
import { GeoImage } from "./primitives/GeoImage";
import { Link } from "@/components/AppLink";
import { Container } from "./primitives/Container";
import { BLOG_POSTS, type BlogPost } from "@/data/blog-posts";
import { CTABanner } from "./primitives/CTABanner";
import { cn } from "@/lib/utils";

/** Specialty-first order — mirrors site architecture, then supporting topics. */
const CATEGORY_ORDER = [
  "Primary Care",
  "Cardiology",
  "Neurology",
  "Sleep Medicine",
  "Pain Management",
  "Preventive Care",
  "Chronic Care",
  "Insurance & Access",
  "Patient Guide",
] as const;

type CategoryName = (typeof CATEGORY_ORDER)[number] | "All";

function categorySlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildCategories(posts: BlogPost[]) {
  const counts = new Map<string, number>();
  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }

  const ordered = CATEGORY_ORDER.filter((name) => counts.has(name)).map((name) => ({
    name,
    count: counts.get(name) ?? 0,
    id: categorySlug(name),
  }));

  const leftovers = [...counts.keys()]
    .filter((name) => !CATEGORY_ORDER.includes(name as (typeof CATEGORY_ORDER)[number]))
    .sort()
    .map((name) => ({
      name,
      count: counts.get(name) ?? 0,
      id: categorySlug(name),
    }));

  return [...ordered, ...leftovers];
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-shadow hover:shadow-[var(--shadow-card)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <GeoImage
          src={post.image}
          alt={post.imageAlt}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
          {post.category}
        </p>
        <h3 className="mt-2 text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-foreground group-hover:text-primary">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {post.excerpt}
        </p>
        <p className="mt-4 text-xs text-muted-foreground">{post.readTime}</p>
      </div>
    </Link>
  );
}

export function BlogIndexPage() {
  const [active, setActive] = useState<CategoryName>("All");
  const [isPending, startTransition] = useTransition();

  const categories = useMemo(() => buildCategories(BLOG_POSTS), []);
  const featured = BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    if (active === "All") return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === active);
  }, [active]);

  const gridPosts =
    active === "All" && featured
      ? filteredPosts.filter((post) => post.slug !== featured.slug)
      : filteredPosts;

  const selectCategory = (name: CategoryName) => {
    startTransition(() => setActive(name));
  };

  return (
    <main>
      <section className="border-b border-border/50 pt-24 pb-12 sm:pt-28 sm:pb-16">
        <Container size="lg">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted-foreground">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <span aria-current="page">Blog</span>
              </li>
            </ol>
          </nav>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            Umbrella Health Journal
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-6xl">
            Clear answers for NYC patients.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Practical guides from Umbrella Health physicians — pick a topic below to find what you
            need.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Blog categories">
            <button
              type="button"
              onClick={() => selectCategory("All")}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                active === "All"
                  ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)]"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
              )}
              aria-pressed={active === "All"}
            >
              All articles
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCategory(cat.name as CategoryName)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active === cat.name
                    ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)]"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
                )}
                aria-pressed={active === cat.name}
              >
                {cat.name}
                <span className="ml-1.5 opacity-70">{cat.count}</span>
              </button>
            ))}
          </div>
        </Container>
      </section>

      {active === "All" && featured ? (
        <section className="border-b border-border/50">
          <Container size="lg" className="py-10 sm:py-14">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-secondary">
                <GeoImage
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority
                />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  {featured.category} · Featured
                </p>
                <h2 className="font-display mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <p className="mt-6 text-sm font-medium text-primary">
                  Read article <span aria-hidden>→</span>
                </p>
              </div>
            </Link>
          </Container>
        </section>
      ) : null}

      <section className="py-12 sm:py-16" aria-live="polite">
        <Container size="lg">
          {active !== "All" ? (
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Topic
                </p>
                <h2 className="font-display mt-1 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                  {active}
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
              </p>
            </div>
          ) : (
            <div className="mb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                More articles
              </p>
              <h2 className="font-display mt-1 text-2xl font-semibold tracking-[-0.02em] text-foreground">
                Browse by topic
              </h2>
            </div>
          )}

          <div
            className={cn(
              "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
              isPending && "opacity-70 transition-opacity",
            )}
          >
            {gridPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      <CTABanner eyebrow="Ready for care?" title="Book with" italic="our physicians." />
    </main>
  );
}
