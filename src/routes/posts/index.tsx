import { createFileRoute } from '@tanstack/react-router';
import { useRef } from 'react';
import { FluidHoverHighlight } from '@/components/fluid-hover-highlight';
import { PostListItem } from '@/components/post-list-item';
import { useFluidHover } from '@/hooks/use-fluid-hover';
import { shareMeta } from '@/lib/head';
import { getListedPosts, type PostSummary } from '@/lib/posts';
import { NOTES_CARD } from '@/lib/share-cards';

export const Route = createFileRoute('/posts/')({
  head: () => ({ meta: shareMeta(NOTES_CARD) }),
  component: PostsIndex,
});

function groupPostsByYear(posts: Array<PostSummary>) {
  return posts.reduce<Array<{ year: string; posts: Array<PostSummary> }>>(
    (groups, post) => {
      const year = post.date.slice(0, 4);
      const currentGroup = groups.at(-1);

      if (currentGroup?.year === year) {
        currentGroup.posts.push(post);
        return groups;
      }

      groups.push({ year, posts: [post] });
      return groups;
    },
    []
  );
}

function PostsIndex() {
  const groupedPosts = groupPostsByYear(getListedPosts());
  const listRef = useRef<HTMLDivElement>(null);
  const hover = useFluidHover(listRef);
  const firstPostIndexByGroup = groupedPosts.map((_, i) =>
    groupedPosts.slice(0, i).reduce((n, g) => n + g.posts.length, 0)
  );

  return (
    <>
      <h1 className="page-title mbe-10">Notes</h1>
      <div
        ref={listRef}
        {...hover.handlers}
        className="relative isolate flex flex-col gap-10"
      >
        <FluidHoverHighlight hover={hover} className="-z-1 rounded-row" />
        {groupedPosts.map((group, index) => (
          <section key={group.year}>
            <h2 className="section-label">{group.year}</h2>
            <div>
              {group.posts.map((post, postIndex) => (
                <PostListItem
                  key={post.slug}
                  post={post}
                  archive
                  fluidHover={{
                    index: firstPostIndexByGroup[index] + postIndex,
                    registerItem: hover.registerItem,
                  }}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
