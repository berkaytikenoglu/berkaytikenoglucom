import BlogListClient from "../../components/BlogListClient";
import { getPosts } from "../../lib/phatsa";

// Phatsa env exists only at runtime, not during `next build`; data stays cached 60s via fetch.
export const dynamic = "force-dynamic";

export default async function BlogPage() {
  return <BlogListClient posts={await getPosts()} />;
}
