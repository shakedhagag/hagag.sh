import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/posts')({
  component: PostsLayout,
});

function PostsLayout() {
  return (
    <main className="content-grid pbe-28">
      <Outlet />
    </main>
  );
}
