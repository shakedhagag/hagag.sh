import { Link } from '@tanstack/react-router';
import { useRef } from 'react';
import type { PostSummary } from '@/lib/posts';
import {
  type UseFluidHoverReturn,
  useRegisterFluidHoverItem,
} from '@/hooks/use-fluid-hover';
import { formatMonthDay, formatMonthYear } from '@/lib/dates';
import { postTransitionStyle } from '@/lib/view-transitions';

export function PostListItem({
  post,
  archive,
  index,
  registerItem,
}: {
  post: PostSummary;
  archive?: boolean;
  index?: number;
  registerItem?: UseFluidHoverReturn['registerItem'];
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  useRegisterFluidHoverItem(registerItem, index, ref);
  return (
    <Link
      ref={ref}
      className={registerItem ? 'post-row' : 'post-row row'}
      to="/posts/$slug"
      params={{ slug: post.slug }}
      style={postTransitionStyle(post.slug)}
      viewTransition
    >
      <span className="row-title [view-transition-name:var(--post-title-transition)]">
        {post.title}
      </span>
      <span className="leader" aria-hidden="true" />
      <time
        dateTime={post.date}
        className="[view-transition-name:var(--post-date-transition)]"
      >
        {archive ? formatMonthDay(post.date) : formatMonthYear(post.date)}
      </time>
    </Link>
  );
}
