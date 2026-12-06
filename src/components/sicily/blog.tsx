"use client"

import * as React from "react"
import Link from "next/link"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Reveal } from "@/components/sicily/reveal"
import {
  blogSidebar,
  posts as defaultPosts,
  type Post,
} from "@/components/sicily/site-config"

export function PostCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  return (
    <Reveal as="article" delay={delay} className="group/post flex flex-col">
      <Link
        href={`/blog/${post.slug}`}
        className="block overflow-hidden outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        tabIndex={-1}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt=""
          loading="lazy"
          data-parallax-img=""
          className="aspect-[1.42] w-full object-cover transition-transform duration-[1.2s] ease-(--ease-sicily) group-hover/post:scale-[1.06]"
        />
      </Link>
      <div className="flex flex-1 flex-col px-2 pt-6">
        <h2 className="font-label text-[0.82rem] leading-snug tracking-[0.1em] uppercase">
          <Link
            href={`/blog/${post.slug}`}
            className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size,color] duration-500 hover:text-primary group-hover/post:bg-[length:100%_1px]"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 flex-1 text-[0.82rem] leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        <p className="mt-6 border-t border-border pt-4 font-label text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
          <span className="font-semibold text-foreground">{post.category}</span>
          {" / "}
          {post.date}
        </p>
      </div>
    </Reveal>
  )
}

function SidebarTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 font-label text-[0.65rem] font-semibold tracking-[0.2em] text-primary uppercase">
      {children}
    </h3>
  )
}

export function BlogSidebar({
  query,
  onQueryChange,
  activeCategory,
  onCategoryChange,
  sidebar = blogSidebar,
}: {
  query: string
  onQueryChange: (query: string) => void
  activeCategory: string | null
  onCategoryChange: (category: string | null) => void
  sidebar?: typeof blogSidebar
}) {
  const id = React.useId()
  return (
    <Reveal
      as="aside"
      variant="right"
      delay={200}
      className="h-fit bg-card p-6 text-sm shadow-[0_20px_60px_-30px_rgb(0_0_0/0.3)] lg:sticky lg:top-28"
    >
      <div className="relative border-b border-border pb-4">
        <Label htmlFor={id} className="sr-only">
          Search posts
        </Label>
        <SearchIcon className="pointer-events-none absolute top-2.5 left-0 size-3.5 text-muted-foreground" />
        <Input
          id={id}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search…"
          className="h-9 rounded-none border-0 bg-transparent pr-0 pl-6 font-label text-[0.7rem] tracking-[0.15em] uppercase shadow-none focus-visible:ring-0 md:text-[0.7rem] dark:bg-transparent"
        />
      </div>

      <div className="border-b border-border py-6">
        <SidebarTitle>Categories</SidebarTitle>
        <ul className="flex flex-col gap-2.5">
          {sidebar.categories.map((category) => {
            const active = activeCategory === category
            return (
              <li key={category}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategoryChange(active ? null : category)}
                  className={cn(
                    "text-[0.8rem] transition-[color,padding] duration-300 hover:pl-1 hover:text-primary",
                    active && "pl-1 text-primary"
                  )}
                >
                  {category}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="border-b border-border py-6">
        <SidebarTitle>Archives</SidebarTitle>
        <ul className="flex flex-col gap-2.5 text-[0.8rem]">
          {sidebar.archives.map((archive) => (
            <li key={archive} className="w-fit cursor-default transition-colors hover:text-primary">
              {archive}
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-6">
        <SidebarTitle>Tags</SidebarTitle>
        <ul className="flex flex-wrap gap-1.5">
          {sidebar.tags.map((tag) => (
            <li key={tag}>
              <button
                type="button"
                onClick={() => onQueryChange(tag)}
                className="bg-foreground px-2 py-1 font-label text-[0.55rem] font-semibold tracking-[0.15em] text-background uppercase transition-colors hover:bg-copper hover:text-white"
              >
                {tag}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

/** Post grid with a searchable, filterable sidebar. */
export function Blog({
  posts = defaultPosts,
  className,
}: {
  posts?: Post[]
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<string | null>(null)
  const deferredQuery = React.useDeferredValue(query)

  const visible = posts.filter((post) => {
    const q = deferredQuery.trim().toLowerCase()
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q)
    return matchesQuery && (!category || post.category === category)
  })

  return (
    <section
      className={cn(
        "mx-auto grid max-w-[75rem] gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-10 xl:px-0",
        className
      )}
    >
      <div>
        {visible.length > 0 ? (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {visible.map((post, index) => (
              <PostCard key={post.slug} post={post} delay={(index % 2) * 120} />
            ))}
          </div>
        ) : (
          <div className="flex animate-sicily-rise flex-col items-start gap-3 py-10">
            <p className="font-heading text-2xl">Nothing on the menu for that.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setCategory(null)
              }}
              className="font-label text-[0.7rem] tracking-[0.2em] text-primary uppercase underline-offset-4 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
      <BlogSidebar
        query={query}
        onQueryChange={setQuery}
        activeCategory={category}
        onCategoryChange={setCategory}
      />
    </section>
  )
}
