import { posts } from "@/data/posts";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    total: posts.length,
    categories: Array.from(new Set(posts.map((post) => post.category))),
    posts: posts.map((post) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      publishedAt: post.publishedAt,
      readTime: post.readTime,
    })),
  });
}