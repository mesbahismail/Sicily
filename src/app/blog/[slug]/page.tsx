import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Article, Comments } from "@/components/sicily/post"
import { allPosts } from "@/components/sicily/site-config"
import { SiteFooter } from "@/components/sicily/site-footer"
import { SiteHeader } from "@/components/sicily/site-header"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = allPosts.find((item) => item.slug === slug)
  return post ? { title: post.title, description: post.excerpt } : {}
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = allPosts.find((item) => item.slug === slug)
  if (!post) notFound()

  return (
    <>
      <SiteHeader transparent />
      <main>
        <Article post={post} />
        <Comments />
      </main>
      <SiteFooter />
    </>
  )
}
