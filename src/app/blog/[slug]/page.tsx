import Link from "next/link";
import { notFound } from "next/navigation";
import { LikeButton } from "@/components/like-button";
import { getPostBySlug, posts } from "@/data/posts";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return {
    title: post ? post.title : "Bài viết không tồn tại",
    description: post?.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const postIndex = posts.findIndex((item) => item.slug === post.slug);
  const relatedPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 2);

  await sleep(650);

  return (
    <article className="space-y-6">
      <section className="ink-panel sm:p-8">
        <Link href="/blog" className="inline-flex text-sm font-semibold text-white/74 transition hover:text-white">
          Quay lại danh sách
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/62">
          <span className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-xs font-medium text-white/82">
            {post.category}
          </span>
          <span>{post.publishedAt}</span>
          <span>{post.readTime}</span>
          <span>Bài 0{postIndex + 1}</span>
        </div>

        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl">
          {post.title}
        </h1>
        <p className="mt-5 max-w-3xl text-xl leading-9 text-white/76">{post.coverNote}</p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-white/64">{post.excerpt}</p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
        <div className="paper-panel">
          <p className="text-xl leading-9 text-foreground sm:text-2xl">{post.content[0]}</p>
          <div className="soft-divider mt-8" />
          <div className="mt-8 space-y-4">
            {post.content.slice(1).map((paragraph, index) => (
              <div key={paragraph} className="rounded-3xl border border-foreground/10 bg-white/72 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">0{index + 2}</p>
                <p className="mt-3 text-base leading-8 text-muted sm:text-lg">{paragraph}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card">
            <p className="section-kicker">Client component</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Một điểm tương tác nhỏ nhưng có chủ ý thiết kế</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Nút yêu thích này được viết bằng client component để minh hoạ cách một interaction nhỏ có thể sống cùng một bài viết được render từ server.
            </p>
            <div className="mt-6">
              <LikeButton initialCount={26} />
            </div>
          </div>

          <div className="paper-panel">
            <p className="section-kicker">Đọc tiếp</p>
            <div className="mt-5 space-y-3">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="block rounded-3xl border border-foreground/10 bg-white/72 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_18px_40px_rgba(24,35,15,0.08)]"
                >
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">{item.category}</p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{item.readTime}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}