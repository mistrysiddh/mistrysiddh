/// <reference types="@testing-library/jest-dom/vitest" />
import { describe, it, expect } from 'vitest'
import {
  getAllPosts,
  getPostBySlug,
  getFeaturedPosts,
  getAllCategories,
  getAllTags,
  getPostsByCategory,
  getPostsByTag,
  getCategoryModule,
} from '@/lib/content'

describe('content lib', () => {
  describe('getAllPosts', () => {
    it('returns all 38 posts', () => {
      const posts = getAllPosts()
      expect(posts.length).toBe(38)
    })

    it('returns posts sorted by date descending', () => {
      const posts = getAllPosts()
      for (let i = 0; i < posts.length - 1; i++) {
        const a = new Date(posts[i].frontmatter.date || 0).getTime()
        const b = new Date(posts[i + 1].frontmatter.date || 0).getTime()
        expect(a).toBeGreaterThanOrEqual(b)
      }
    })

    it('each post has required fields', () => {
      const posts = getAllPosts()
      posts.forEach((post) => {
        expect(post.slug).toBeDefined()
        expect(post.frontmatter.title).toBeDefined()
        expect(post.content).toBeDefined()
        expect(post.excerpt).toBeDefined()
        expect(post.readingTime).toBeGreaterThan(0)
      })
    })
  })

  describe('getPostBySlug', () => {
    it('returns the correct post for a valid slug', () => {
      const post = getPostBySlug('CyberSecurity')
      expect(post).toBeDefined()
      expect(post?.frontmatter.title).toContain('Cyber')
    })

    it('returns null for an invalid slug', () => {
      const post = getPostBySlug('does-not-exist')
      expect(post).toBeNull()
    })
  })

  describe('getFeaturedPosts', () => {
    it('returns only featured posts', () => {
      const featured = getFeaturedPosts()
      featured.forEach((post) => {
        expect(post.frontmatter.featured).toBe(true)
      })
    })
  })

  describe('getAllCategories', () => {
    it('returns a list of categories', () => {
      const cats = getAllCategories()
      expect(cats.length).toBeGreaterThan(0)
      expect(cats).toContain('Cybersecurity')
      expect(cats).toContain('Linux')
    })
  })

  describe('getAllTags', () => {
    it('returns a list of tags', () => {
      const tags = getAllTags()
      expect(tags.length).toBeGreaterThan(0)
    })
  })

  describe('getPostsByCategory', () => {
    it('returns posts filtered by category', () => {
      const posts = getPostsByCategory('Cybersecurity')
      expect(posts.length).toBeGreaterThan(0)
      posts.forEach((post) => {
        expect(post.frontmatter.categories).toContain('Cybersecurity')
      })
    })
  })

  describe('getPostsByTag', () => {
    it('returns posts filtered by tag', () => {
      const posts = getPostsByTag('hacking')
      expect(posts.length).toBeGreaterThan(0)
      posts.forEach((post) => {
        expect(post.frontmatter.tags).toContain('hacking')
      })
    })
  })

  describe('getCategoryModule', () => {
    it('returns module info for a known category', () => {
      const mod = getCategoryModule('linux')
      expect(mod).toBeDefined()
      expect(mod?.label).toBe('Linux')
      expect(mod?.code).toBe('MOD-01')
    })

    it('returns null for unknown category', () => {
      const mod = getCategoryModule('nonexistent')
      expect(mod).toBeNull()
    })
  })
})
