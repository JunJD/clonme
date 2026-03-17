import 'katex/dist/katex.min.css'
import 'prismjs/themes/prism-coy.css'
import 'react-notion-x/src/styles.css'
import '@/styles/global.css'
import '@/styles/notion.css'
import '@/styles/prism-theme.css'

import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { type ReactNode, Suspense } from 'react'

import { AppClientShell } from '@/components/AppClientShell'
import * as config from '@/lib/config'

export const metadata: Metadata = {
  metadataBase: new URL(config.host),
  title: config.name,
  description: config.description,
  keywords: [
    'clonme',
    'AI-native blog',
    'digital self',
    'agent window',
    'digital human',
    'personal GEO',
    'memory system',
    'personal knowledge base',
    'AI 时代博客',
    '数字人',
    '个人 GEO',
    '长期记忆'
  ],
  applicationName: config.name,
  authors: [{ name: config.author }],
  creator: config.author,
  publisher: config.author,
  manifest: '/manifest.json',
  icons: {
    shortcut: '/favicon.ico',
    icon: [
      { url: '/favicon.ico' },
      {
        url: '/favicon.png',
        type: 'image/png',
        sizes: '32x32'
      }
    ]
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black'
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fefffe' },
    { media: '(prefers-color-scheme: dark)', color: '#2d3439' }
  ]
}

const noFlashScript = `
/** Inlined version of noflash.js from use-dark-mode */
;(function () {
  var storageKey = 'darkMode'
  var classNameDark = 'dark-mode'
  var classNameLight = 'light-mode'
  function setClassOnDocumentBody(darkMode) {
    document.body.classList.add(darkMode ? classNameDark : classNameLight)
    document.body.classList.remove(darkMode ? classNameLight : classNameDark)
  }
  var preferDarkQuery = '(prefers-color-scheme: dark)'
  var mql = window.matchMedia(preferDarkQuery)
  var supportsColorSchemeQuery = mql.media === preferDarkQuery
  var localStorageTheme = null
  try {
    localStorageTheme = localStorage.getItem(storageKey)
  } catch (err) {}
  var localStorageExists = localStorageTheme !== null
  if (localStorageExists) {
    localStorageTheme = JSON.parse(localStorageTheme)
  }
  if (localStorageExists) {
    setClassOnDocumentBody(localStorageTheme)
  } else if (supportsColorSchemeQuery) {
    setClassOnDocumentBody(mql.matches)
    localStorage.setItem(storageKey, mql.matches)
  } else {
    var isDarkMode = document.body.classList.contains(classNameDark)
    localStorage.setItem(storageKey, JSON.stringify(isDarkMode))
  }
})();
`

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang={config.language}>
      <body suppressHydrationWarning>
        <Script id='noflash' strategy='beforeInteractive'>
          {noFlashScript}
        </Script>
        <Suspense fallback={null}>
          <AppClientShell />
        </Suspense>
        {children}
      </body>
    </html>
  )
}
