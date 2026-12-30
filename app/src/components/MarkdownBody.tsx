'use client'

import { useEffect, useState } from 'react'
import { remark } from 'remark'
import remarkHtml from 'remark-html'
import DOMPurify from 'dompurify'

// Security: content comes from trusted local Hexo markdown files only.
// DOMPurify sanitizes the rendered HTML before insertion to prevent XSS.
export function MarkdownBody({ content }: { content: string }) {
  const [html, setHtml] = useState<string>('')

  useEffect(() => {
    let mounted = true
    ;(async () => {
      const processed = await remark().use(remarkHtml).process(content)
      let result = processed.toString()
      result = DOMPurify.sanitize(result)
      if (mounted) setHtml(result)
    })()
    return () => {
      mounted = false
    }
  }, [content])

  if (!html) return <div className="animate-pulse h-32 w-full rounded bg-secondary" />

  return (
    <div className="prose prose-lg dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
  )
}
