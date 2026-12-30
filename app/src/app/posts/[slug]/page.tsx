import { getPostBySlug } from '@/lib/content'
import { MarkdownBody } from '@/components/MarkdownBody'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { format } from 'date-fns'
import Link from 'next/link'
import type { Post } from '@/types/post'

export async function generateStaticParams() {
  const posts = (globalThis as any).__getAllPosts?.() ?? []
  return posts.map((post: Post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) return { title: 'Not Found' }
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description || post.excerpt,
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <Navbar />
        <h1 className="text-3xl font-bold mb-2">Post not found</h1>
        <p className="text-muted-foreground">The article you're looking for doesn't exist.</p>
        <Link
          href="/posts"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          ← Back to posts
        </Link>
        <Footer />
      </div>
    )
  }

  const date = post.frontmatter.date ? format(new Date(post.frontmatter.date), 'MMMM d, yyyy') : ''

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-12">
        <article className="prose prose-lg dark:prose-invert max-w-none">
          <header className="mb-8">
            {(post.frontmatter.categories || []).map((cat) => (
              <span key={cat} className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-secondary text-secondary-foreground mb-3">
                {cat}
              </span>
            ))}
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {post.frontmatter.title}
            </h1>
            {post.frontmatter.subtitle && (
              <p className="text-lg text-muted-foreground mb-6">{post.frontmatter.subtitle}</p>
            )}
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6 border-b border-border pb-4">
              <span className="flex items-center gap-1">
                <time dateTime={post.frontmatter.date}>{date}</time>
              </span>
              <span>•</span>
              <span>{post.readingTime} min read</span>
            </div>
          </header>

          <MarkdownBody content={post.content} />

          <footer className="mt-12 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Written by Siddh Mistry. {post.frontmatter.version ? `v${post.frontmatter.version}` : ''}
            </p>
          </footer>
        </article>
      </main>

      <Footer />
    </div>
  )
}
