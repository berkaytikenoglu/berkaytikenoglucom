import { notFound } from "next/navigation";
import BlogPostClient from "../../../components/BlogPostClient";
import { getPosts } from "../../../lib/phatsa";

export const revalidate = 60;

const escape = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// The panel textarea holds plain text; HTML content (written by panel admins only) is rendered as-is.
const toHtml = (s) =>
  /<[a-z][\s\S]*>/i.test(s) ? s : s.split(/\n\s*\n/).map((p) => `<p>${escape(p).replace(/\n/g, "<br/>")}</p>`).join("");

export default async function BlogPostPage({ params }) {
  const [post] = await getPosts(`&slug=eq.${encodeURIComponent(params.slug)}`);
  if (!post) notFound();
  return <BlogPostClient post={{ ...post, subtitle: post.excerpt, content: toHtml(post.content) }} />;
}
