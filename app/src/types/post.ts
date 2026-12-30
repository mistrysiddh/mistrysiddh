export interface PostFrontmatter {
  title: string
  subtitle?: string
  description?: string
  cover?: string
  categories?: string[]
  tags?: string[]
  date?: string
  featured?: boolean
  version?: string
  [key: string]: unknown
}

export interface Post {
  slug: string
  frontmatter: PostFrontmatter
  content: string
  excerpt: string
  readingTime: number
}

export interface CategoryModule {
  label: string
  name: string
  code: string
  icon: string
  description: string
}
