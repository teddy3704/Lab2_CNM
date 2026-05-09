import Link from "next/link";
import { posts } from "@/data/posts";

type BlogPageProps = {
  searchParams: Promise<{ demo?: string }>;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const metadata = {
  title: "Blog",
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { demo } = await searchParams;
  const [featuredPost, ...morePosts] = posts;

  if (demo === "error") {
    throw new Error("Demo error boundary for blog segment");
  }

  await sleep(700);

  return (
    <div className="space-y-6">
      <section className="ink-panel sm:p-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">Danh sách bài viết</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl">
              Ghi chú về App Router, giao diện và quy trình phát triển được trình bày như một editorial archive.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">
              Mỗi bài viết là một ghi chú ngắn về route structure, visual hierarchy và những chi tiết nhỏ
              giúp portfolio trông giống một sản phẩm hoàn chỉnh hơn.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:max-w-sm">
            <div className="rounded-3xl border border-white/10 bg-white/8 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/52">Tổng bài</p>
              <p className="mt-3 text-3xl font-semibold">{posts.length}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/8 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/52">Focus</p>
              <p className="mt-3 text-lg font-semibold">App Router + UX</p>
            </div>
          </div>
        </div>

        <article className="mt-8 rounded-4xl border border-white/12 bg-white/8 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
          <div className="flex flex-wrap items-center gap-3 text-sm text-white/62">
            <span className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-xs font-medium text-white/82">
              {featuredPost.category}
            </span>
            <span>{featuredPost.publishedAt}</span>
            <span>{featuredPost.readTime}</span>
          </div>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{featuredPost.title}</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/76">{featuredPost.excerpt}</p>
          <div className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <p className="max-w-2xl text-sm leading-7 text-white/62">{featuredPost.coverNote}</p>
            <Link
              href={`/blog/${featuredPost.slug}`}
              prefetch={false}
              className="button-secondary shrink-0 bg-white text-foreground"
            >
              Đọc bài nổi bật
            </Link>
          </div>
        </article>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        {morePosts.map((post, index) => (
          <article
            key={post.slug}
            className="paper-panel flex h-full flex-col justify-between transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(24,35,15,0.1)]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-primary">0{index + 2}</span>
                <span className="chip">{post.category}</span>
                <span>{post.publishedAt}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{post.title}</h2>
              <p className="mt-4 text-base leading-8 text-muted">{post.excerpt}</p>
            </div>

            <div className="mt-6 space-y-5">
              <div className="rounded-3xl border border-foreground/10 bg-white/72 p-4 text-sm leading-7 text-secondary-dark">
                {post.coverNote}
              </div>
              <Link
                href={`/blog/${post.slug}`}
                prefetch={false}
                className="button-secondary border-primary/14 text-primary hover:bg-primary hover:text-white"
              >
                Đọc chi tiết
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}