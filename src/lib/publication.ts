type Post = { id: string; data: { draft: boolean; date: Date } }
type Project = { data: { published: boolean } }

export function publishedPosts<T extends Post>(posts: readonly T[], now = new Date()): T[] {
  return posts
    .filter(({ data }) => !data.draft && data.date.getTime() <= now.getTime())
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id))
}

export function publishedProjects<T extends Project>(projects: readonly T[]): T[] {
  return projects.filter(({ data }) => data.published)
}
