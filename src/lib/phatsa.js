// Server-only: PHATSA_SECRET_KEY must never reach the browser (Phatsa rejects sk_ with an Origin header).
export async function phatsa(path) {
  const res = await fetch(`${process.env.PHATSA_URL}/api/v1/${path}`, {
    headers: { apikey: process.env.PHATSA_SECRET_KEY },
    next: { revalidate: 60 },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Phatsa ${res.status}: ${json.error?.message || path}`);
  return json.data;
}

// Inserts a row as the site's server; plugin RLS only accepts writes from the sk_ key.
export async function phatsaInsert(path, row) {
  const res = await fetch(`${process.env.PHATSA_URL}/api/v1/${path}`, {
    method: "POST",
    headers: { apikey: process.env.PHATSA_SECRET_KEY, "content-type": "application/json" },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!res.ok) {
    const json = await res.json().catch(() => ({}));
    throw new Error(`Phatsa ${res.status}: ${json.error?.message || path}`);
  }
}

// Override with "dev.com.berkaytikenoglu.portfolio" to test against the panel's dev copy.
export const PORTFOLIO = process.env.PHATSA_PORTFOLIO_PLUGIN || "com.berkaytikenoglu.portfolio";

const fmtDate =(d) => (d ? new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "");

// Maps a blog plugin row to the shape the existing UI components use.
export async function getPosts(filter = "") {
  const [posts, categories] = await Promise.all([
    phatsa(`blog/posts?status=eq.published&order=published_at.desc&limit=100&expand=users${filter}`),
    phatsa("blog/post_categories?limit=100"),
  ]);
  const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]));
  return posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.summary || "",
    content: p.content,
    image: p.cover_url,
    category: catName[p.category_id] || "",
    author: p.author_id?.name || "Berkay Tikenoğlu",
    date: fmtDate(p.published_at || p.created_at),
    readTime: `${Math.max(1, Math.round(p.content.split(/\s+/).length / 200))} dk okuma`,
  }));
}
