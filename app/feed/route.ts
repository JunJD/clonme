import { createFeedXml } from '@/lib/create-feed-xml'

export async function GET() {
  const feedText = await createFeedXml()
  const ttlMinutes = 24 * 60
  const ttlSeconds = ttlMinutes * 60

  return new Response(feedText, {
    headers: {
      'Cache-Control': `public, max-age=${ttlSeconds}, stale-while-revalidate=${ttlSeconds}`,
      'Content-Type': 'text/xml; charset=utf-8'
    }
  })
}
