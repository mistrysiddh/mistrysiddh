import Link from 'next/link'
import { format } from 'date-fns'
import { Clock, Play } from 'lucide-react'
import type { Post } from '@/types/post'

export function PostCard({ post }: { post: Post }) {
  const date = post.frontmatter.date ? format(new Date(post.frontmatter.date), 'MMM d, yyyy') : ''

  return (
    <article
      className="group border border-border rounded-xl p-5 hover:border-primary/50 transition-colors cursor-pointer"
    >
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex -space-x-2 rtl:space-x-reverse">
            {(post.frontmatter.categories || []).slice(0, 2).map((cat) => (
              <span key={cat} className="relative z-10 mx-1 inline-block px-2 py-0.5 rounded text-xs font-medium bg-secondary text-secondary-foreground ring-1 ring-inset ring-border">
                {cat}
              </span>
            ))}
          </div>
          {post.frontmatter.featured && (
            <span className="px-2 py-0.5 rounded text-xs font-bold bg-blueprint-500 text-blueprint-100 ring-1 ring-inset ring-blueprint-500/20">
              FEATURED
            </span>
          )}
        </div>

        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2 leading-snug">
          {post.frontmatter.title}
        </h3>

        {post.frontmatter.subtitle && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.frontmatter.subtitle}</p>
        )}

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {date}
          </span>
          <span className="flex items-center gap-1">
            <Play size={12} />
            {post.readingTime} min read
          </span>
        </div>

        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
          {post.excerpt}
        </p>
      </Link>
    </article>
  )
}

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="grid gap-6">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  )
}
