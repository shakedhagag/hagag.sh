import { TanStackDevtools } from '@tanstack/react-devtools';
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import alloFont from '@/assets/fonts/allo-latin.woff2?url';
import { SiteLayout } from '@/components/site-header';
import { canonical, fontPreload, shareMeta } from '@/lib/head';
import { RESTORE_PREFERENCES_BEFORE_PAINT } from '@/lib/preferences';
import { SITE_CARD } from '@/lib/share-cards';
import appCss from '@/styles/globals.css?url';

export const Route = createRootRoute({
  head: ({ matches }) => {
    const page = canonical(matches.at(-1)?.pathname ?? '/');
    return {
      meta: [
        {
          charSet: 'utf-8',
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1',
        },
        // Site-wide defaults; routes override them by name/property.
        ...shareMeta(SITE_CARD),
        ...page.meta,
        {
          name: 'color-scheme',
          content: 'light dark',
        },
        {
          name: 'apple-mobile-web-app-title',
          content: 'hagag.sh',
        },
      ],
      links: [
        ...page.links,
        fontPreload(alloFont),
        {
          rel: 'stylesheet',
          href: appCss,
        },
        {
          rel: 'icon',
          type: 'image/png',
          href: '/favicon-96x96.png',
          sizes: '96x96',
        },
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.svg',
        },
        {
          rel: 'shortcut icon',
          href: '/favicon.ico',
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        {
          rel: 'manifest',
          href: '/site.webmanifest',
        },
      ],
    };
  },

  shellComponent: RootDocument,
  notFoundComponent: () => (
    <main className="content-grid pbe-28">
      <h1 className="page-title">Page not found</h1>
      <p className="mbs-3 text-muted-foreground">
        The page you are looking for does not exist.
      </p>
    </main>
  ),
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{RESTORE_PREFERENCES_BEFORE_PAINT}</script>
        <HeadContent />
      </head>
      <body>
        <SiteLayout>{children}</SiteLayout>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
