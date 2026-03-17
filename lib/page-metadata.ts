import type { Metadata } from 'next'
import { type PageBlock } from 'notion-types'
import { getBlockTitle, getBlockValue, getPageProperty } from 'notion-utils'

import * as config from './config'
import { getSocialImageUrl } from './get-social-image-url'
import { mapImageUrl } from './map-image-url'
import { getCanonicalPageUrl } from './map-page-url'
import { type PageProps } from './types'

interface ResolvedPageMetadata {
  title: string
  description: string
  socialImageUrl?: string
  url?: string
  isBlogPost: boolean
}

function resolvePageMetadata(props: PageProps): ResolvedPageMetadata {
  const site = props.site ?? config.site
  const titleFallback = site.name || config.name
  const descriptionFallback = site.description || config.description

  if (!props.recordMap) {
    return {
      title: titleFallback,
      description: descriptionFallback,
      isBlogPost: false
    }
  }

  const keys = Object.keys(props.recordMap.block || {})
  const block = getBlockValue(props.recordMap.block?.[keys[0]!])

  if (!block) {
    return {
      title: titleFallback,
      description: descriptionFallback,
      isBlogPost: false
    }
  }

  const title = getBlockTitle(block, props.recordMap) || titleFallback
  const description =
    getPageProperty<string>('Description', block, props.recordMap) ||
    descriptionFallback
  const image = mapImageUrl(
    getPageProperty<string>('Social Image', block, props.recordMap) ||
      (block as PageBlock).format?.page_cover ||
      config.defaultPageCover,
    block
  )
  const socialImageUrl = getSocialImageUrl(props.pageId) || image || undefined
  const url =
    !config.isDev && props.pageId && props.site
      ? getCanonicalPageUrl(props.site, props.recordMap)(props.pageId)
      : undefined
  const isBlogPost =
    block.type === 'page' && block.parent_table === 'collection'

  return {
    title,
    description,
    socialImageUrl,
    url,
    isBlogPost
  }
}

export function buildPageMetadata(props: PageProps): Metadata {
  const pageMetadata = resolvePageMetadata(props)
  const other: Record<string, string> = {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black'
  }

  if (props.site?.domain) {
    other['twitter:domain'] = props.site.domain
  }

  return {
    title: pageMetadata.title,
    description: pageMetadata.description,
    authors: [{ name: config.author }],
    robots: {
      index: true,
      follow: true
    },
    alternates: {
      canonical: pageMetadata.url,
      types: {
        'application/rss+xml': `${config.host}/feed.xml`
      }
    },
    openGraph: {
      type: 'website',
      siteName: props.site?.name ?? config.name,
      title: pageMetadata.title,
      description: pageMetadata.description,
      url: pageMetadata.url,
      images: pageMetadata.socialImageUrl
        ? [pageMetadata.socialImageUrl]
        : undefined
    },
    twitter: {
      card: pageMetadata.socialImageUrl ? 'summary_large_image' : 'summary',
      creator: config.twitter ? `@${config.twitter}` : undefined,
      title: pageMetadata.title,
      description: pageMetadata.description,
      images: pageMetadata.socialImageUrl
        ? [pageMetadata.socialImageUrl]
        : undefined
    },
    other
  }
}

export function getBlogPostingStructuredData(props: PageProps) {
  const pageMetadata = resolvePageMetadata(props)

  if (!pageMetadata.isBlogPost || !pageMetadata.url) {
    return null
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${pageMetadata.url}#BlogPosting`,
    mainEntityOfPage: pageMetadata.url,
    url: pageMetadata.url,
    headline: pageMetadata.title,
    name: pageMetadata.title,
    description: pageMetadata.description,
    author: {
      '@type': 'Person',
      name: config.author
    },
    image: pageMetadata.socialImageUrl
  }
}
