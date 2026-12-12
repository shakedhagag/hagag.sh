import type { CSSProperties } from 'react';

type PostTransitionStyle = CSSProperties &
  Record<'--post-title-transition' | '--post-date-transition', string>;

export function postTransitionStyle(slug: string): PostTransitionStyle {
  const id = slug.replace(/[^a-zA-Z0-9_-]/g, '-');
  return {
    '--post-title-transition': `post-title-${id}`,
    '--post-date-transition': `post-date-${id}`,
  };
}
