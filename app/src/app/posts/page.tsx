import { getAllPosts } from '@/lib/content'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { PostList } from '@/components/PostCard'

export const metadata = {
  title: 'Posts',
  description: 'All articles from Siddh’s Blueprint.',
}

export default function PostsPage() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">All Posts</h1>
          <p className="text-muted-foreground mt-2">
            {posts.length} articles on engineering, automation, and infrastructure.
          </p>
        </header>

        <PostList posts={posts} />
      </main>

      <Footer />
    </div>
  )
}
