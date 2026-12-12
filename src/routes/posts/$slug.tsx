import geistMonoFont from '@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2?url';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { Suspense, use } from 'react';
import ssrPostPreloads from 'virtual:ssr-post-preloads';
import { BlogToc } from '@/components/blog-toc';
import { BottomBlurGradientMask } from '@/components/bottom-blur-gradient-mask';
import { mdxComponents } from '@/components/mdx-components';
import { PostListItem } from '@/components/post-list-item';
import { formatLongDate } from '@/lib/dates';
import { fontPreload, shareMeta } from '@/lib/head';
import { getLoadedPostModule, loadPostModule } from '@/lib/post-modules';
import { getGroup, getPost } from '@/lib/posts';
import { postCard } from '@/lib/share-cards';
import { postTransitionStyle } from '@/lib/view-transitions';

export const Route = createFileRoute('/posts/$slug')({
  loader: async ({ params: { slug } }) => {
    const group = getGroup(slug);
    if (group) return { type: 'group' as const, ...group };

    const post = getPost(slug);
    if (!post) throw notFound();

    const { toc } = await loadPostModule(slug);
    return {
      type: 'post' as const,
      card: postCard(post),
      post,
      toc,
      preloads: ssrPostPreloads[slug] ?? [],
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    if (loaderData.type === 'group')
      return { meta: shareMeta(loaderData.card) };

    return {
      meta: shareMeta(loaderData.card),
      links: [
        fontPreload(geistMonoFont),
        ...loaderData.preloads.map(href => ({ rel: 'modulepreload', href })),
      ],
    };
  },
  component: BlogPostOrGroup,
});

function PostBody({ slug }: { slug: string }) {
  // Loaded by the route loader on the server and on client navigations.
  // On first hydration the chunk may still be in flight: suspending here
  // keeps the server HTML on screen until it arrives.
  const { default: Content } =
    getLoadedPostModule(slug) ?? use(loadPostModule(slug));
  return <Content components={mdxComponents} />;
}

function BlogPostOrGroup() {
  const data = Route.useLoaderData();

  if (data.type === 'group') {
    return (
      <>
        <h1 className="page-title mbe-8">{data.card.title}</h1>
        <div>
          {data.posts.map(post => (
            <PostListItem key={post.slug} post={post} />
          ))}
        </div>
      </>
    );
  }

  const { post } = data;

  return (
    <>
      <BlogToc items={data.toc} />
      <article className="mbe-10">
        <div className="flex flex-col" style={postTransitionStyle(post.slug)}>
          <h1 className="page-title [view-transition-name:var(--post-title-transition)]">
            {post.title}
          </h1>
          <time
            dateTime={post.date}
            className="mbs-3 w-fit text-muted-foreground [view-transition-name:var(--post-date-transition)]"
          >
            {formatLongDate(post.date)}
          </time>
        </div>
        <div className="markdown mbs-10 prose prose-blog">
          <Suspense fallback={null}>
            <PostBody slug={post.slug} />
          </Suspense>
        </div>
      </article>
      <Link
        to="/posts"
        className="more-link"
        activeOptions={{ exact: true }}
        viewTransition
      >
        ← All notes
      </Link>
      <BottomBlurGradientMask />
    </>
  );
}
