import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'
import appCss from '../styles.css?url'
import type { QueryClient } from '@tanstack/react-query'
import { Navbar } from '#/components/Navbar/Navbar'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { networkLightTheme, networkDarkTheme } from '../ui/webPageTheme'
import { useState } from 'react'
import { AppDrawer } from '#/components/AppDrawer/AppDrawer'
import { Footer } from '#/components/Footer/Footer'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Dawid Piegza - Administrator IT',
      },
      {
        name: 'description',
        content: 'Dawid Piegza - Administrator IT',
      },
      {
        property: 'og:title',
        content: 'Dawid Piegza - Administrator IT',
      },
      {
        property: 'og:description',
        content: 'Dawid Piegza - Administrator IT',
      },
      {
        name: 'theme-color',
        content: '#0B1220',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        href: '../public/favicon.ico',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('dark')

  const [open, setOpen] = useState(false)

  return (
    <ThemeProvider
      theme={currentTheme === 'light' ? networkLightTheme : networkDarkTheme}
    >
      <CssBaseline enableColorScheme />
      <html lang="en">
        <head>
          <HeadContent />
        </head>
        <body>
          <Navbar
            currentTheme={currentTheme}
            setCurrentTheme={setCurrentTheme}
            setOpen={setOpen}
          />
          <AppDrawer open={open} setOpen={setOpen} />
          {children}
          <Footer />
          <TanStackDevtools
            config={{
              position: 'bottom-right',
            }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
              TanStackQueryDevtools,
            ]}
          />
          <Scripts />
        </body>
      </html>
    </ThemeProvider>
  )
}
