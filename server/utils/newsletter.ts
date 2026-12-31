import { newsletterRoute } from '@tamable/blog-kit/newsletter'
import type { H3Event } from 'h3'

let route: ReturnType<typeof newsletterRoute> | undefined

/** The signup form's route: whether signups are open, and passing one on to Tamable without showing browsers the key. */
export function newsletter(event: H3Event) {
  if (!route) {
    const config = useRuntimeConfig(event)
    route = newsletterRoute({ apiUrl: config.tamableApiUrl, readKey: config.tamableReadKey })
  }
  return route
}
