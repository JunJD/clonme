'use client'

import * as React from 'react'

import { ErrorPage } from '@/components/ErrorPage'

export default function AppError({
  error
}: {
  error: Error & { digest?: string }
}) {
  React.useEffect(() => {
    console.error(error)
  }, [error])

  return <ErrorPage statusCode={500} />
}
