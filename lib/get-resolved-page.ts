import { cache } from 'react'

import { domain } from './config'
import { resolveNotionPage } from './resolve-notion-page'

export const getResolvedPage = cache(async (rawPageId?: string) =>
  resolveNotionPage(domain, rawPageId)
)
