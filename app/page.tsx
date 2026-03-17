import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { NotionPage } from '@/components/NotionPage'
import { getResolvedPage } from '@/lib/get-resolved-page'
import {
  buildPageMetadata,
  getBlogPostingStructuredData
} from '@/lib/page-metadata'

export const revalidate = 10

function getLiteParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

export async function generateMetadata(): Promise<Metadata> {
  const props = await getResolvedPage()
  return buildPageMetadata(props)
}

export default async function HomePage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const props = await getResolvedPage()

  if (props.error) {
    if (props.error.statusCode === 404) {
      notFound()
    }

    throw new Error(props.error.message || 'Error loading page')
  }

  const structuredData = getBlogPostingStructuredData(props)
  const lite = getLiteParam((await searchParams).lite)

  return (
    <>
      {structuredData && (
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      <NotionPage {...props} lite={lite} />
    </>
  )
}
