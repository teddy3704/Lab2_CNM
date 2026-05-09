import Link from "next/link";
import { posts } from "@/data/posts";
import { focusCards, goals, profile, profileMetrics, toolbox } from "@/data/profile";
import { projects } from "@/data/projects";
import { getPortfolioSnapshot } from "@/lib/portfolio-insights";

const productionSurfaces = [
  {
    title: "Server Actions",
    detail: "Contact form validate trên server và mutate data có kiểm soát.",
  },
  {
    title: "Route Handlers",
    detail: "Mở API JSON cho contact, posts và dashboard insights.",
  },
  {
    title: "Nested Layouts",
    detail: "Blog có bộ khung riêng nhưng vẫn kế thừa root layout.",
  },
  {
    title: "Typed Content",
    detail: "Posts, projects và intake flow đều được model hoá bằng TypeScript.",
  },
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredPosts = posts.slice(0, 2);
  const featuredProjects = projects.slice(0, 2);
  const snapshot = await getPortfolioSnapshot();

  return (
    <div className="page-frame py-8 sm:py-10 lg:py-14">
      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="glass-card relative overflow-hidden px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-10 h-36 w-36 rounded-full bg-secondary/12 blur-3xl" />

          <div className="relative space-y-6">
            <p className="section-kicker">
              {profile.name} · MSSV {profile.studentId}
            </p>

            <div className="space-y-4">
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
                Một portfolio full-stack có art direction rõ ràng, đủ để thuyết trình như một sản phẩm thật.
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-muted sm:text-xl">
                {profile.headline}
              </p>
              <p className="max-w-2xl text-base leading-8 text-muted">
                {profile.shortBio}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/resume"
                className="button-primary"
              >
                Mở hồ sơ cá nhân
              </Link>
              <Link
                href="/projects"
                className="button-secondary"
              >
                Xem selected work
              </Link>
              <Link
                href="/contact"
                className="button-secondary border-primary/18 bg-primary/8 text-primary hover:bg-primary hover:text-white"
              >
                Gửi project brief
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {profileMetrics.map((item) => (
                <div key={item.label} className="rounded-3xl border border-foreground/10 bg-white/78 p-4 shadow-[0_14px_28px_rgba(24,35,15,0.06)]">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">{item.label}</p>
                  <p className="mt-3 text-lg font-semibold leading-7 text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-4xl border border-white/10 bg-foreground p-6 text-white shadow-[0_28px_70px_rgba(24,35,15,0.18)]">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-white/55">
                Portfolio pulse
              </p>
              <Link href="/api/insights" className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70 underline-offset-4 transition hover:text-white hover:underline">
                api/insights
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-3xl border border-white/10 bg-white/6 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">Projects</p>
                <p className="mt-3 text-3xl font-semibold">{snapshot.totals.projects}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/6 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">Posts</p>
                <p className="mt-3 text-3xl font-semibold">{snapshot.totals.posts}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/6 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">Requests</p>
                <p className="mt-3 text-3xl font-semibold">{snapshot.totals.requests}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/6 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">Premium leads</p>
                <p className="mt-3 text-3xl font-semibold">{snapshot.totals.premiumLeads}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {focusCards.map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-white/6 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/50">{item.label}</p>
                  <p className="mt-2 text-base font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card">
            <p className="section-kicker">Tín hiệu mới nhất</p>
            {snapshot.recentRequests[0] ? (
              <div className="mt-4 rounded-3xl border border-foreground/10 bg-white/76 p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-muted">Recent request</p>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
                  {snapshot.recentRequests[0].name}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {snapshot.recentRequests[0].company} · {snapshot.recentRequests[0].budget}
                </p>
                <p className="mt-4 text-base leading-7 text-muted">
                  {snapshot.recentRequests[0].messagePreview}
                </p>
              </div>
            ) : (
              <div className="mt-4 rounded-3xl border border-dashed border-foreground/14 bg-white/60 p-5 text-base leading-7 text-muted">
                Chưa có brief nào được gửi. Contact page đã được thiết kế như một intake flow thực sự và sẵn sàng để demo mutation trên server.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[0.84fr_1.16fr]">
        <div className="rounded-4xl border border-white/10 bg-primary p-8 text-white shadow-[0_26px_70px_rgba(31,95,81,0.22)]">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">
            Mục tiêu hiện tại
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Tôi muốn mỗi bài lab đều có thể dùng làm một sản phẩm demo thuyết phục.
          </h2>
          <div className="mt-6 space-y-3">
            {goals.slice(0, 4).map((goal, index) => (
              <article key={goal} className="rounded-3xl border border-white/12 bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">0{index + 1}</p>
                <p className="mt-3 text-base leading-7 text-white/82">{goal}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="glass-card">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-kicker">Core toolbox</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                  Nền tảng tôi đang biến thành hệ kỹ năng có thể đem vào project thật.
                </h2>
              </div>
              <Link href="/resume" className="button-link">
                Xem hồ sơ đầy đủ
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {toolbox.slice(0, 8).map((skill) => (
                <div key={skill} className="rounded-3xl border border-foreground/10 bg-white/78 p-4 text-sm font-medium text-foreground shadow-[0_12px_24px_rgba(24,35,15,0.05)]">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-kicker">Production surfaces</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                  Kiến trúc và trải nghiệm được trau chuốt để website trông như một portfolio của dev nghiêm túc.
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {snapshot.categories.map((category) => (
                  <span key={category} className="chip">
                    {category}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {productionSurfaces.map((surface) => (
                <article key={surface.title} className="rounded-3xl border border-foreground/10 bg-white/76 p-5">
                  <h3 className="text-xl font-semibold tracking-tight">{surface.title}</h3>
                  <p className="mt-3 text-base leading-7 text-muted">{surface.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
        <div className="glass-card">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="section-kicker">Selected work</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Những case study đang xây nên profile của tôi.
              </h2>
            </div>
            <Link href="/projects" className="button-link">
              Xem tất cả
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            {featuredProjects.map((project, index) => (
              <article
                key={project.title}
                className={`rounded-4xl border p-6 ${
                  index === 0
                    ? "border-foreground/10 bg-foreground text-white shadow-[0_24px_60px_rgba(24,35,15,0.16)]"
                    : "border-foreground/10 bg-white/78 text-foreground"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${index === 0 ? "border border-white/14 bg-white/8 text-white/82" : "border border-primary/10 bg-white text-primary"}`}>
                    {project.status}
                  </span>
                  <span className={index === 0 ? "text-white/62" : "text-muted"}>{project.year}</span>
                  <span className={index === 0 ? "text-white/62" : "text-muted"}>{project.category}</span>
                </div>

                <h3 className="mt-5 text-3xl font-semibold tracking-tight">{project.title}</h3>
                <p className={`mt-2 text-sm font-medium uppercase tracking-[0.18em] ${index === 0 ? "text-white/62" : "text-secondary-dark"}`}>
                  {project.role}
                </p>
                <p className={`mt-4 text-base leading-8 ${index === 0 ? "text-white/78" : "text-muted"}`}>
                  {project.description}
                </p>

                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {project.highlights.slice(0, 2).map((highlight) => (
                    <div key={highlight} className={`rounded-3xl border px-4 py-4 text-sm leading-7 ${index === 0 ? "border-white/10 bg-white/7 text-white/78" : "border-foreground/10 bg-background/50 text-muted"}`}>
                      {highlight}
                    </div>
                  ))}
                </div>

                <p className={`mt-5 text-sm font-medium ${index === 0 ? "text-white/75" : "text-secondary-dark"}`}>
                  {project.metrics}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="section-kicker">Writing</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                  Ghi chú kỹ thuật được viết như một phần của portfolio.
                </h2>
              </div>
              <Link href="/blog" className="button-link">
                Vào blog
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {featuredPosts.map((post) => (
                <article key={post.slug} className="rounded-4xl border border-foreground/10 bg-white/78 p-5">
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                    <span className="chip">{post.category}</span>
                    <span>{post.publishedAt}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight">{post.title}</h3>
                  <p className="mt-3 text-base leading-7 text-muted">{post.coverNote}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="button-link mt-4 inline-flex"
                  >
                    Đọc bài viết
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-4xl border border-foreground/10 bg-background/65 p-8 shadow-[0_18px_50px_rgba(24,35,15,0.06)]">
            <p className="section-kicker">Ready to connect</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
              Tôi đang mở cho internship, collaboration và những bài toán web cần sự cân bằng giữa design và implementation.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
              Nếu bạn muốn xem cách tôi nghĩ về product, UI system và Next.js full-stack, contact page là nơi thể hiện rõ nhất điều đó.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="button-primary"
              >
                Mở contact flow
              </Link>
              <Link
                href="/resume"
                className="button-secondary"
              >
                Xem hồ sơ đầy đủ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
