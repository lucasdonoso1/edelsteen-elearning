'use client'
import { useMemo } from 'react'

export default function LessonContent({ mdx }:{ mdx:string }){
  const content = useMemo(() => {
    try {
      // Remove front matter and convert MDX to HTML-like structure
      const withoutFrontMatter = mdx.replace(/^---[\s\S]*?---\n/, '')
      
      // Simple markdown-to-HTML conversion for basic formatting
      let html = withoutFrontMatter
        .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold mb-4">$1</h1>')
        .replace(/^## (.+)$/gm, '<h2 class="text-xl font-semibold mb-3">$1</h2>')
        .replace(/^### (.+)$/gm, '<h3 class="text-lg font-medium mb-2">$1</h3>')
        .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold">$1</strong>')
        .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
        .replace(/^- (.+)$/gm, '<li class="ml-4">• $1</li>')
        .replace(/\n\n/g, '</p><p class="mb-3">')
        .replace(/^(?!<[h|l])/gm, '<p class="mb-3">')
        .replace(/<p class="mb-3"><\/p>/g, '')
      
      return html
    } catch (error) {
      console.error('Error processing content:', error)
      return '<p class="text-red-500">Fout bij laden van lesinhoud</p>'
    }
  }, [mdx])

  return (
    <div 
      className="prose prose-neutral max-w-none"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}
