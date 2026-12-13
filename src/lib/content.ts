import { getCollection } from 'astro:content'
import { publishedPosts, publishedProjects } from './publication'

export async function getPosts() {
  return publishedPosts(await getCollection('blog'))
}

export async function getProjects() {
  return publishedProjects(await getCollection('projects'))
}
