import { getFeaturedPosts, getAllPosts } from '@/lib/content'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { PostCard, PostList } from '@/components/PostCard'

export const metadata = {
  title: "Siddh's Blueprint",
  description:
    'A living engineering blueprint: technical writing on Linux, containers, networking, security, AI, automation, cloud and self-hosted infrastructure.',
}

export default function HomePage() {
  const featured = getFeaturedPosts()
  const recent = getAllPosts().slice(0, 6)

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        <header className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Engineering{' '}
            <span className="text-blueprint-500 dark:text-blueprint-400">Blueprint</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A living engineering blueprint — technical writing on Linux, containers, networking,
            security, AI, automation, cloud and self-hosted infrastructure. By Siddh Mistry,
            industrial automation trainer at Maruti Suzuki Centre for Excellence.
          </p>
        </header>

        {featured.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="h-1 w-3 bg-blueprint-500 dark:bg-blueprint-400 rounded-full"></span>
              Featured
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <span className="h-1 w-3 bg-muted dark:bg-secondary rounded-full"></span>
            Recent Posts
          </h2>
          <PostList posts={recent} />
          <div className="mt-8 text-center">
            <a
              href="/posts"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              View all posts
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
