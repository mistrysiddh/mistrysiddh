import { getAllTags, getPostsByTag } from '@/lib/content'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { PostList } from '@/components/PostCard'

export const metadata = {
  title: 'Tags',
  description: 'Browse posts by tag.',
}

export default function TagsPage() {
  const tags = getAllTags()

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Tags</h1>
          <p className="text-muted-foreground mt-2">
            Browse posts by topic tag.
          </p>
        </header>

        <div className="flex flex-wrap gap-3 mb-10">
          {tags.map((tag) => {
            const posts = getPostsByTag(tag)
            return (
              <a
                key={tag}
                href={`/tags/${tag}`}
                className="px-3 py-1.5 rounded-full border border-border text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {tag} <span className="ml-1 opacity-50">{posts.length}</span>
              </a>
            )
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {tags.map((tag) => {
            const posts = getPostsByTag(tag)
            return (
              <section key={tag} className="mb-12">
                <h3 className="text-xl font-semibold mb-4">{tag}</h3>
                <PostList posts={posts.slice(0, 3)} />
                {posts.length > 3 && (
                  <a
                    href={`/tags/${tag}`}
                    className="text-sm text-primary hover:underline"
                  >
                    See all {posts.length} posts
                  </a>
                )}
              </section>
            )
          })}
        </div>
      </main>

      <Footer />
    </div>
  )
}
