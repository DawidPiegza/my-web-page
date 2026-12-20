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
import { useContext, useState } from 'react'
import { AppDrawer } from '#/components/AppDrawer/AppDrawer'
import { Footer } from '#/components/Footer/Footer'
import AppLanguageProvider, {
  AppLanguageContext,
} from '#/contexts/AppLanguageContext'
import { SnackbarProvider } from 'notistack'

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
        title: 'Dawid Piegza - Network administrator',
      },
      {
        name: 'description',
        content:
          'Dawid Piegza - junior network administrator in Kraków, Poland. Portfolio and contact.',
      },
      {
        property: 'og:title',
        content: 'Dawid Piegza - Network administrator',
      },
      {
        property: 'og:description',
        content:
          'Dawid Piegza - junior network administrator in Kraków, Poland. Portfolio and contact.',
      },
      {
        name: 'theme-color',
        content: '#0B1220',
      },
    ],
    scripts: [
      {
        src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit',
        defer: true,
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        href: '/favicon.ico',
      },
    ],
  }),
  shellComponent: RootShell,
})

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <AppLanguageProvider>
      <SnackbarProvider>
        <RootDocument>{children}</RootDocument>
      </SnackbarProvider>
    </AppLanguageProvider>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('dark')
  const { language } = useContext(AppLanguageContext)

  const [open, setOpen] = useState(false)

  return (
    <ThemeProvider
      theme={currentTheme === 'light' ? networkLightTheme : networkDarkTheme}
    >
      <CssBaseline enableColorScheme />
      <html lang={language.appLanguage === 'PL' ? 'pl' : 'en'}>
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
