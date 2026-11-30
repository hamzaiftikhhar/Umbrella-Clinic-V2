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

function PostRow({ post, large = false }: { post: BlogPost; large?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group grid items-start gap-5 border-b border-border/60 py-7 transition-colors last:border-b-0 sm:gap-8",
        large
          ? "sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-center sm:py-10"
          : "sm:grid-cols-[11rem_minmax(0,1fr)]",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-secondary",
          large ? "aspect-[16/10] sm:aspect-[5/3]" : "aspect-[16/10] sm:aspect-[4/3]",
        )}
      >
        <GeoImage
          src={post.image}
          alt={post.imageAlt}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          sizes={large ? "(max-width: 640px) 100vw, 55vw" : "(max-width: 640px) 100vw, 176px"}
          priority={large}
        />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
          <span>{post.category}</span>
          <span className="font-normal tracking-normal text-muted-foreground normal-case">
            {post.readTime}
          </span>
        </div>
        <h3
          className={cn(
            "font-display mt-2 font-semibold leading-[1.15] tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary",
            large ? "text-2xl sm:text-3xl lg:text-[2.1rem]" : "text-lg sm:text-xl",
          )}
        >
          {post.title}
        </h3>
        <p
          className={cn(
            "mt-2 leading-relaxed text-muted-foreground",
            large ? "max-w-xl text-base line-clamp-3" : "text-sm line-clamp-2",
          )}
        >
          {post.excerpt}
        </p>
        <p className="mt-4 text-sm font-medium text-primary">
          Read article <span aria-hidden>→</span>
        </p>
      </div>
    </Link>
  );
}

export function BlogIndexPage() {
  const [active, setActive] = useState<CategoryName>("All");
  const [isPending, startTransition] = useTransition();

  const categories = useMemo(() => buildCategories(BLOG_POSTS), []);
  const featured = BLOG_POSTS[0];

  const sections = useMemo(() => {
    return categories
      .map((cat) => ({
        ...cat,
        posts: BLOG_POSTS.filter((p) => p.category === cat.name),
      }))
      .filter((section) => section.posts.length > 0);
  }, [categories]);

  const visibleSections =
    active === "All" ? sections : sections.filter((section) => section.name === active);

  const selectCategory = (name: CategoryName) => {
    startTransition(() => setActive(name));
  };

  return (
    <main>
      <section className="border-b border-border/50 pt-24 pb-10 sm:pt-28 sm:pb-12">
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

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.7fr)] lg:items-end lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                Umbrella Health Journal
              </p>
              <h1 className="font-display mt-3 max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.4rem]">
                Clear answers for NYC patients.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Physician-written guides on primary care, heart, brain, sleep, and pain — organized
                so you can find what you need fast.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-border/60 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Articles
                </dt>
                <dd className="font-display mt-1 text-3xl font-semibold tracking-[-0.03em] text-foreground">
                  {BLOG_POSTS.length}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Topics
                </dt>
                <dd className="font-display mt-1 text-3xl font-semibold tracking-[-0.03em] text-foreground">
                  {categories.length}
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <div className="sticky top-16 z-20 border-b border-border/60 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
        <Container size="lg" className="py-3">
          <div className="flex items-center gap-3">
            <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Browse
            </p>
            <nav
              aria-label="Blog categories"
              className={cn(
                "flex min-w-0 flex-1 gap-1 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                isPending && "opacity-70",
              )}
            >
              <button
                type="button"
                onClick={() => selectCategory("All")}
                className={cn(
                  "shrink-0 border px-3 py-1.5 text-sm transition-colors",
                  active === "All"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/70 bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
                aria-pressed={active === "All"}
              >
                All
                <span className="ml-1.5 tabular-nums opacity-70">{BLOG_POSTS.length}</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectCategory(cat.name as CategoryName)}
                  className={cn(
                    "shrink-0 border px-3 py-1.5 text-sm transition-colors",
                    active === cat.name
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/70 bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                  aria-pressed={active === cat.name}
                >
                  {cat.name}
                  <span className="ml-1.5 tabular-nums opacity-70">{cat.count}</span>
                </button>
              ))}
            </nav>
          </div>
        </Container>
      </div>

      {active === "All" && featured ? (
        <section className="border-b border-border/50 bg-secondary/25">
          <Container size="lg" className="py-10 sm:py-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Latest
            </p>
            <div className="mt-2">
              <PostRow post={featured} large />
            </div>
          </Container>
        </section>
      ) : null}

      <section className="py-12 sm:py-16" aria-live="polite">
        <Container size="lg">
          {visibleSections.map((section) => {
            const posts =
              active === "All" && section.posts[0]?.slug === featured?.slug
                ? section.posts.slice(1)
                : section.posts;
            if (posts.length === 0 && active === "All") return null;

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-36 border-b border-border/50 py-10 first:pt-0 last:border-b-0 last:pb-0 sm:py-12"
              >
                <header className="mb-2 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      Topic
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                      {section.name}
                    </h2>
                  </div>
                  <p className="text-sm tabular-nums text-muted-foreground">
                    {section.count} {section.count === 1 ? "article" : "articles"}
                  </p>
                </header>
                <div>
                  {(active === "All" ? posts : section.posts).map((post) => (
                    <PostRow key={post.slug} post={post} />
                  ))}
                </div>
              </section>
            );
          })}
        </Container>
      </section>

      <CTABanner eyebrow="Ready for care?" title="Talk with" italic="our physicians." />
    </main>
  );
}
