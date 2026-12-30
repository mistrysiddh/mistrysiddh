import { getAllCategories, getPostsByCategory, getCategoryModule } from '@/lib/content'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { PostList } from '@/components/PostCard'

export const metadata = {
  title: 'Categories',
  description: 'Browse posts by category module.',
}

export default function CategoriesPage() {
  const categories = getAllCategories()

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground mt-2">
            Browse posts by engineering system module.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const module = getCategoryModule(category)
            const posts = getPostsByCategory(category)
            return (
              <a
                key={category}
                href={`/categories/${category}`}
                className="group block border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-md transition-all"
              >
                <h3 className="text-lg font-semibold mb-1">{module?.label || category}</h3>
                <p className="text-xs text-muted-foreground mb-3">{module?.name}</p>
                <div className="flex items-center gap-1 text-xs font-mono text-muted-foreground mb-4">
                  <span>{module?.code || 'MOD-??'}</span>
                  <span className="ml-auto">{posts.length}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {module?.description}
                </p>
                <span className="text-sm font-medium text-primary flex items-center gap-1">
                  {posts.length} posts →
                </span>
              </a>
            )
          })}
        </div>
      </main>

      <Footer />
    </div>
  )
}
