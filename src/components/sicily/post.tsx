"use client"

import * as React from "react"
import {
  ClockIcon,
  EllipsisIcon,
  EyeIcon,
  HeartIcon,
  MessageSquareIcon,
  Share2Icon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/sicily/reveal"
import { Squiggle } from "@/components/sicily/section-heading"
import { SicilyButton, SicilyLink } from "@/components/sicily/sicily-button"
import {
  comments as defaultComments,
  type Comment,
  type Post,
} from "@/components/sicily/site-config"

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
}

function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full bg-muted-foreground/40 font-label text-[0.65rem] tracking-wider text-white shadow-[0_8px_20px_-8px_rgb(0_0_0/0.5)]",
        className
      )}
    >
      {initials(name)}
    </span>
  )
}

function LikeButton({ count, className }: { count: number; className?: string }) {
  const [liked, setLiked] = React.useState(false)
  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      onClick={() => setLiked((value) => !value)}
      className={cn("flex items-center gap-1.5 transition-colors hover:text-primary", className)}
    >
      <HeartIcon
        className={cn(
          "size-3.5 transition-transform duration-300",
          liked && "scale-110 fill-primary text-primary"
        )}
        strokeWidth={1.5}
      />
      {count + (liked ? 1 : 0)}
    </button>
  )
}

/** The article: photo header, overlapping card, stats and author. */
export function Article({ post }: { post: Post }) {
  return (
    <article>
      <div className="relative h-[24rem] overflow-hidden bg-ink sm:h-[30rem] lg:h-[34rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt=""
          fetchPriority="high"
          data-hero-bg=""
          className="size-full animate-sicily-kenburns object-cover [animation-duration:14s]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto -mt-28 max-w-[44rem] animate-sicily-rise bg-background px-6 pt-10 pb-12 [animation-delay:200ms] sm:-mt-40 sm:px-16 sm:pt-12">
        <div className="flex flex-wrap items-center gap-4">
          <span className="bg-copper px-2.5 py-1 font-label text-[0.55rem] font-semibold tracking-[0.2em] text-white uppercase">
            {post.category}
          </span>
          <span className="flex items-center gap-1.5 font-label text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
            <ClockIcon className="size-3.5" strokeWidth={1.5} />
            {post.readTime}
          </span>
        </div>
        <h1 className="mt-5 font-heading text-[2rem] leading-[1.2] text-balance sm:text-[2.6rem]">
          {post.title}
        </h1>
        <Squiggle className="mt-5" />
        <div className="mt-7 flex flex-col gap-5 text-[0.92rem] leading-[1.85] text-muted-foreground">
          {post.body.map((paragraph, index) => (
            <Reveal as="p" key={index} delay={index * 80}>
              {paragraph}
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-6 border-b border-border pb-4 font-label text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
          <span className="flex items-center gap-1.5">
            <EyeIcon className="size-3.5" strokeWidth={1.5} />
            {post.stats.views}
          </span>
          <LikeButton count={post.stats.likes} />
          <a href="#comments" className="flex items-center gap-1.5 transition-colors hover:text-primary">
            <MessageSquareIcon className="size-3.5" strokeWidth={1.5} />
            {post.stats.comments}
          </a>
          <button
            type="button"
            aria-label="Share"
            onClick={() => {
              if (typeof navigator !== "undefined" && navigator.share) {
                navigator.share({ title: post.title, url: window.location.href }).catch(() => {})
              }
            }}
            className="ml-auto transition-colors hover:text-primary"
          >
            <EllipsisIcon className="size-4" />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <Avatar name={post.author.name} className="size-10" />
            <div>
              <p className="font-label text-[0.7rem] font-semibold tracking-[0.15em] uppercase">
                {post.author.name}
              </p>
              <p className="font-label text-[0.55rem] tracking-[0.18em] text-muted-foreground uppercase">
                {post.author.articles} articles
              </p>
            </div>
          </div>
          <SicilyLink href="/blog" tone="ink" size="sm">
            More articles
          </SicilyLink>
        </div>
      </div>
    </article>
  )
}

/** Dark comments panel with likes and a "Load more" button. */
export function Comments({
  comments = defaultComments,
  total = 37,
  pageSize = 2,
}: {
  comments?: Comment[]
  total?: number
  pageSize?: number
}) {
  const [shown, setShown] = React.useState(pageSize)
  const hasMore = shown < comments.length

  return (
    <section id="comments" className="scroll-mt-24 bg-ink text-ink-foreground">
      <div className="mx-auto max-w-[44rem] px-6 py-14 sm:px-16 sm:py-16">
        <h2 className="font-heading text-3xl">
          Comments <span className="text-white/40">{total}</span>
        </h2>
        <ul className="mt-6">
          {comments.slice(0, shown + (hasMore ? 1 : 0)).map((comment, index) => {
            const teaser = hasMore && index === shown
            return (
              <li
                key={comment.name + index}
                aria-hidden={teaser || undefined}
                className={cn(
                  "flex animate-sicily-rise gap-4 border-b border-white/10 py-6 last:border-b-0",
                  teaser && "pointer-events-none max-h-24 overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent)]"
                )}
              >
                <Avatar name={comment.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-label text-[0.68rem] font-semibold tracking-[0.15em] uppercase">
                        {comment.name}
                      </p>
                      <p className="font-label text-[0.55rem] tracking-[0.18em] text-white/45 uppercase">
                        {comment.time}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 font-label text-[0.58rem] tracking-[0.15em] text-white/55">
                      <LikeButton count={comment.likes} />
                      <span className="flex items-center gap-1.5">
                        <Share2Icon className="size-3.5" strokeWidth={1.5} />
                        {comment.shares}
                      </span>
                      <EllipsisIcon className="size-4" />
                    </div>
                  </div>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-white/70">
                    {comment.text}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
        {hasMore && (
          <div className="relative -mt-14 flex justify-center">
            <SicilyButton
              size="sm"
              arrow={false}
              onClick={() => setShown((count) => count + pageSize)}
            >
              Load more
            </SicilyButton>
          </div>
        )}
      </div>
    </section>
  )
}
