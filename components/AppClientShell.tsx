'use client'

import * as Fathom from 'fathom-client'
import { usePathname, useSearchParams } from 'next/navigation'
import { posthog } from 'posthog-js'
import * as React from 'react'

import { bootstrap } from '@/lib/bootstrap-client'
import { fathomConfig, fathomId, posthogConfig, posthogId } from '@/lib/config'

export function AppClientShell() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const search = searchParams?.toString() ?? ''

  React.useEffect(() => {
    bootstrap()
  }, [])

  React.useEffect(() => {
    if (fathomId) {
      Fathom.load(fathomId, fathomConfig)
    }

    if (posthogId) {
      posthog.init(posthogId, posthogConfig)
    }
  }, [])

  React.useEffect(() => {
    if (!pathname) {
      return
    }

    if (fathomId) {
      Fathom.trackPageview()
    }

    if (posthogId) {
      posthog.capture('$pageview')
    }
  }, [pathname, search])

  return null
}
