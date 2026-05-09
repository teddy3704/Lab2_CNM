import Link from "next/link";
import { posts } from "@/data/posts";

const categories = Array.from(new Set(posts.map((post) => post.category)));
const blogSignals = [
  { label: "Bài viết", value: String(posts.length) },
  { label: "Danh mục", value: String(categories.length) },
  { label: "Mới nhất", value: posts[0]?.publishedAt ?? "Đang cập nhật" },
];

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="page-frame py-8 sm:py-10 lg:py-14">
      <div className="grid gap-6 xl:grid-cols-[0.84fr_1.56fr]">
        <aside className="space-y-6 xl:sticky xl:top-28 xl:h-fit">
          <section className="ink-panel sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">Nested layout</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Không gian editorial riêng cho blog</h2>
            <p className="mt-4 text-base leading-8 text-white/72">
              Segment này được dùng như một tạp chí nhỏ trong portfolio: có sidebar riêng, có logic
              đọc tiếp và có những state loading, error, 404 được thiết kế có chủ đích.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
              {blogSignals.map((signal) => (
                <div key={signal.label} className="rounded-3xl border border-white/10 bg-white/8 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/52">{signal.label}</p>
                  <p className="mt-3 text-lg font-semibold tracking-tight text-white">{signal.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="button-secondary bg-white text-foreground">
                Gửi brief
              </Link>
              <Link href="/resume" className="button-dark">
                Xem hồ sơ
              </Link>
            </div>
          </section>

          <section className="paper-panel">
            <p className="section-kicker">Danh mục</p>
            <div className="mt-5 space-y-3">
              {categories.map((category, index) => (
                <div key={category} className="flex items-center justify-between gap-4 rounded-3xl border border-foreground/10 bg-white/72 px-4 py-3">
                  <span className="text-sm font-medium text-foreground">{category}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-primary">0{index + 1}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="paper-panel">
            <p className="section-kicker">Thử nhanh</p>
            <p className="mt-4 text-base leading-7 text-muted">
              Nếu muốn thử error boundary của segment blog, hãy mở route demo bên dưới. Lỗi sẽ được
              khoá trong đúng nhóm route này, không vỡ toàn bộ site.
            </p>
            <Link
              href="/blog?demo=error"
              className="button-secondary mt-5 border-primary/14 text-primary hover:bg-primary hover:text-white"
            >
              Mở demo error
            </Link>
          </section>
        </aside>

        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}