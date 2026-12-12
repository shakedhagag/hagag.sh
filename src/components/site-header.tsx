import { Link, useLocation } from '@tanstack/react-router';
import { createContext, useState, type ReactNode } from 'react';
import { SoundButton, ThemeButton } from '@/components/preference-toggles';
import { Button, buttonVariants } from '@/components/ui/button';
import { clickKey, pressKey, releaseKey } from '@/lib/sound';

export const ShellMode = createContext(false);

const monogram = (
  <span className="monogram" aria-hidden="true">
    sh
  </span>
);

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: location => location.pathname });
  const [shell, setShell] = useState(false);
  const home = pathname === '/';

  return (
    <>
      <header className="site-header content-grid">
        <nav aria-label="Main" className="flex items-center">
          {home ? (
            <Button
              variant="plain"
              size="icon-touch"
              className="shell-key"
              aria-label="Shell mode"
              aria-pressed={shell}
              aria-controls="bio"
              title={shell ? 'Show regular bio' : 'Show bio in shell mode'}
              onPointerDown={event => {
                if (event.isPrimary && event.button === 0) pressKey();
              }}
              onPointerUp={event => {
                if (event.isPrimary && event.button === 0) releaseKey();
              }}
              onClick={event => {
                if (event.detail === 0) clickKey();
                setShell(value => !value);
              }}
            >
              {monogram}
            </Button>
          ) : (
            <Link
              to="/"
              className={buttonVariants({
                variant: 'plain',
                size: 'icon-touch',
                className: 'shell-key',
              })}
              aria-label="Shaked Hagag, home"
              viewTransition
            >
              {monogram}
            </Link>
          )}
          <Link
            className="home-link"
            to="/"
            activeOptions={{ exact: true }}
            viewTransition
          >
            Home
          </Link>
          <Link
            to="/posts"
            activeOptions={{ exact: true }}
            data-section={pathname.startsWith('/posts') || undefined}
            viewTransition
          >
            Notes
          </Link>
          <div className="ms-auto flex gap-1">
            <SoundButton />
            <ThemeButton />
          </div>
        </nav>
      </header>
      <ShellMode value={shell}>{children}</ShellMode>
    </>
  );
}
