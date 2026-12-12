import { Link } from '@tanstack/react-router';
import { useRef } from 'react';
import type { PostSummary } from '@/lib/posts';
import {
  type UseFluidHoverReturn,
  useRegisterFluidHoverItem,
} from '@/hooks/use-fluid-hover';
import { formatMonthDay, formatMonthYear } from '@/lib/dates';
import { sharedPostElements } from '@/lib/view-transitions';

type FluidHoverSlot = {
  index: number;
  registerItem: UseFluidHoverReturn['registerItem'];
};

export function PostListItem({
  post,
  archive,
  fluidHover,
}: {
  post: PostSummary;
  archive?: boolean;
  fluidHover?: FluidHoverSlot;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  useRegisterFluidHoverItem(fluidHover?.registerItem, fluidHover?.index, ref);
  const paintsOwnHover = !fluidHover;
  const shared = sharedPostElements(post.slug);
  return (
    <Link
      ref={ref}
      className={paintsOwnHover ? 'post-row row' : 'post-row'}
      to="/posts/$slug"
      params={{ slug: post.slug }}
      viewTransition
    >
      <span className="row-title" style={shared.title}>
        {post.title}
      </span>
      <span className="leader" aria-hidden="true" />
      <time dateTime={post.date} style={shared.date}>
        {archive ? formatMonthDay(post.date) : formatMonthYear(post.date)}
      </time>
    </Link>
  );
}
