/// <reference types="@testing-library/jest-dom/vitest" />
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PostCard } from '@/components/PostCard'
import type { Post } from '@/types/post'

const mockPost: Post = {
  slug: 'test-post',
  frontmatter: {
    title: 'Test Post Title',
    subtitle: 'A test subtitle',
    categories: ['Linux', 'Automation'],
    tags: ['testing', 'linux'],
    date: '2026-01-15T10:00:00',
    featured: false,
  },
  content: '# Test Content\n\nThis is a test post.',
  excerpt: 'This is a test post.',
  readingTime: 1,
}

describe('PostCard', () => {
  it('renders post title and subtitle', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText('Test Post Title')).toBeInTheDocument()
    expect(screen.getByText('A test subtitle')).toBeInTheDocument()
  })

  it('renders category tags', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText('Linux')).toBeInTheDocument()
    expect(screen.getByText('Automation')).toBeInTheDocument()
  })

  it('renders reading time', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText('1 min read')).toBeInTheDocument()
  })

  it('does not show FEATURED badge when not featured', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.queryByText('FEATURED')).not.toBeInTheDocument()
  })

  it('shows FEATURED badge when featured', () => {
    const featuredPost: Post = { ...mockPost, frontmatter: { ...mockPost.frontmatter, featured: true } }
    render(<PostCard post={featuredPost} />)
    expect(screen.getByText('FEATURED')).toBeInTheDocument()
  })
})
