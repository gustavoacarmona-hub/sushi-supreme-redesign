import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === 'production',
})

/**
 * Fetch from Sanity with graceful error handling.
 * Returns null if the Sanity project is unreachable or not yet configured.
 */
export async function safeFetch<T>(query: string): Promise<T | null> {
  try {
    return await client.fetch<T>(query)
  } catch (error) {
    console.warn('[Sanity] Fetch failed — using fallback content:', error instanceof Error ? error.message : String(error))
    return null
  }
}
