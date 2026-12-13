import assert from 'node:assert/strict'
import test from 'node:test'
import { publishedPosts, publishedProjects } from './publication.ts'

test('only published posts dated at or before the build are returned newest first', () => {
  const now = new Date('2026-12-13T12:00:00Z')
  const posts = [
    { id: 'old', data: { draft: false, date: new Date('2026-01-01') } },
    { id: 'draft', data: { draft: true, date: new Date('2026-12-01') } },
    { id: 'future', data: { draft: false, date: new Date('2027-01-01') } },
    { id: 'current', data: { draft: false, date: now } },
  ]
  assert.deepEqual(publishedPosts(posts, now).map(({ id }) => id), ['current', 'old'])
  assert.equal(posts[0].id, 'old')
})

test('posts with equal dates use a stable alphabetical order', () => {
  const date = new Date('2026-01-01')
  const posts = ['z', 'a'].map((id) => ({ id, data: { draft: false, date } }))
  assert.deepEqual(publishedPosts(posts).map(({ id }) => id), ['a', 'z'])
})

test('empty content stays empty and projects require publication', () => {
  assert.deepEqual(publishedPosts([]), [])
  assert.deepEqual(publishedProjects([]), [])
  const projects = [
    { data: { published: false }, title: 'WIP' },
    { data: { published: true }, title: 'Ready' },
  ]
  assert.deepEqual(publishedProjects(projects).map(({ title }) => title), ['Ready'])
})
