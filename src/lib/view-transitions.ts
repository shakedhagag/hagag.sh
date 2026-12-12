type SharedElement<Part extends string> = {
  viewTransitionName: `post-${Part}-${string}`;
};

export function sharedPostElements(slug: string): {
  title: SharedElement<'title'>;
  date: SharedElement<'date'>;
} {
  const id = slug.replace(/[^a-zA-Z0-9_-]/g, '-');
  return {
    title: { viewTransitionName: `post-title-${id}` },
    date: { viewTransitionName: `post-date-${id}` },
  };
}
