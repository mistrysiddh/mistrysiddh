import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'
import matter from 'gray-matter'
import { Post, PostFrontmatter } from '@/types/post'

const POSTS_DIR = '/mnt/Blog-New/source/_posts'

const CATEGORY_MODULES: Record<string, CategoryModule> = {
  linux: { label: 'Linux', name: 'System Core', code: 'MOD-01', icon: 'terminal-square', description: 'Kernel internals, shell mastery, and operating-system fundamentals.' },
  docker: { label: 'Docker', name: 'Container Module', code: 'MOD-02', icon: 'box', description: 'Image builds, orchestration, and containerized deployment specs.' },
  networking: { label: 'Networking', name: 'Communication Layer', code: 'MOD-03', icon: 'waypoints', description: 'Protocols, routing schematics, and infrastructure wiring diagrams.' },
  cybersecurity: { label: 'Cybersecurity', name: 'Security Module', code: 'MOD-04', icon: 'shield-half', description: 'Threat models, hardening procedures, and defensive engineering.' },
  ai: { label: 'AI', name: 'Intelligence Engine', code: 'MOD-05', icon: 'brain-circuit', description: 'Model architecture, training pipelines, and applied machine learning.' },
  automation: { label: 'Automation', name: 'Control System', code: 'MOD-06', icon: 'cog', description: 'Scripts, pipelines, and self-operating workflow assemblies.' },
  cloud: { label: 'Cloud', name: 'Infrastructure Layer', code: 'MOD-07', icon: 'server-cog', description: 'Provisioning specs, scaling strategy, and distributed systems.' },
  programming: { label: 'Programming', name: 'Logic Engine', code: 'MOD-08', icon: 'braces', description: 'Language internals, design patterns, and software construction.' },
  'self-hosting': { label: 'Self Hosting', name: 'Local Infrastructure', code: 'MOD-09', icon: 'hard-drive', description: 'Home lab builds, service hosting, and private infrastructure.' },
  'raspberry-pi': { label: 'Raspberry Pi', name: 'Embedded Controller', code: 'MOD-10', icon: 'cpu', description: 'Single-board builds, GPIO wiring, and embedded firmware notes.' },
}

interface CategoryModule {
  label: string
  name: string
  code: string
  icon: string
  description: string
}

function readingTime(text: string): number {
  const wordsPerMinute = 200
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.ceil(words / wordsPerMinute)
}

function excerptFrom(content: string, maxChars = 200): string {
  const plain = content.replace(/#{1,6}\s+/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/!\[[^\]]*\]\([^)]*\)/g, '').trim()
  return plain.length > maxChars ? plain.slice(0, maxChars).trim() + '…' : plain
}

export function getAllPosts(): Post[] {
  const files = readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'))

  return files
    .map((file) => {
      const fullPath = join(POSTS_DIR, file)
      const fileContent = readFileSync(fullPath, 'utf-8')
      const matterResult = matter(fileContent) as unknown as { data: PostFrontmatter; content: string }
      const { data, content } = matterResult
      const slug = file.replace(/\.md$/, '')

      return {
        slug,
        frontmatter: data as PostFrontmatter,
        content,
        excerpt: excerptFrom(content),
        readingTime: readingTime(content),
      }
    })
    .sort((a, b) => {
      const aDate = new Date(a.frontmatter.date || 0).getTime()
      const bDate = new Date(b.frontmatter.date || 0).getTime()
      return bDate - aDate
    })
}

export function getPostBySlug(slug: string): Post | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null
}

export function getFeaturedPosts(): Post[] {
  return getAllPosts().filter((p) => p.frontmatter.featured === true)
}

export function getAllCategories(): string[] {
  const posts = getAllPosts()
  const cats = new Set<string>()
  posts.forEach((p) => (p.frontmatter.categories || []).forEach((c) => cats.add(c)))
  return Array.from(cats).sort()
}

export function getAllTags(): string[] {
  const posts = getAllPosts()
  const tags = new Set<string>()
  posts.forEach((p) => (p.frontmatter.tags || []).forEach((t) => tags.add(t)))
  return Array.from(tags).sort()
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter((p) => (p.frontmatter.categories || []).includes(category))
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((p) => (p.frontmatter.tags || []).includes(tag))
}

export function getCategoryModule(category: string): CategoryModule | null {
  return CATEGORY_MODULES[category] ?? null
}

export function getAllCategoryModules(): CategoryModule[] {
  return Object.values(CATEGORY_MODULES)
}
