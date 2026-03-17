import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { NotionPage } from '@/components/NotionPage'
import { isDev, pageUrlOverrides } from '@/lib/config'
import { getResolvedPage } from '@/lib/get-resolved-page'
import { getSiteMap } from '@/lib/get-site-map'
import {
  buildPageMetadata,
  getBlogPostingStructuredData
} from '@/lib/page-metadata'

export const revalidate = 10
export const dynamicParams = true

function getLiteParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

export async function generateStaticParams() {
  if (isDev) {
    return []
  }

  const siteMap = await getSiteMap()
  const allPageIds = [
    ...new Set([
      ...Object.keys(siteMap.canonicalPageMap),
      ...Object.keys(pageUrlOverrides)
    ])
  ]

  return allPageIds.map((pageId) => ({ pageId }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ pageId: string }>
}): Promise<Metadata> {
  const { pageId } = await params
  const props = await getResolvedPage(pageId)
  return buildPageMetadata(props)
}

export default async function NotionDynamicPage({
  params,
  searchParams
}: {
  params: Promise<{ pageId: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { pageId } = await params
  const props = await getResolvedPage(pageId)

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
