import { createContentLoader } from 'vitepress'

export interface SourceEntry {
  title: string
  url: string
  date: string
  outlet: string
  author?: string
  category: string
  takeaway: string
  tags: string[]
}

declare const data: SourceEntry[]
export { data }

export default createContentLoader('sources/!(index|CONTRIBUTING)*.md', {
  transform(raw): SourceEntry[] {
    return raw
      .map(({ url, frontmatter }) => ({
        title: String(frontmatter.title ?? 'Untitled'),
        url: url.replace(/\.html$/, ''),
        date: String(frontmatter.date ?? ''),
        outlet: String(frontmatter.outlet ?? ''),
        author: frontmatter.author ? String(frontmatter.author) : undefined,
        category: String(frontmatter.category ?? 'Uncategorized'),
        takeaway: String(frontmatter.takeaway ?? ''),
        tags: Array.isArray(frontmatter.tags)
          ? frontmatter.tags.map(String)
          : []
      }))
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))
  }
})
