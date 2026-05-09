import Link from "next/link";
import { profile } from "@/data/profile";

const footerLinks = [
  { href: "/resume", label: "Hồ sơ cá nhân" },
  { href: "/projects", label: "Dự án tiêu biểu" },
  { href: "/blog", label: "Bài viết mới" },
  { href: "/contact", label: "Liên hệ nhanh" },
];

export function Footer() {
  return (
    <footer className="mt-24 pb-10">
      <div className="page-frame">
        <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <section className="ink-panel sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">
              {profile.name} · MSSV {profile.studentId}
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Portfolio được đóng gói như một bộ demo sản phẩm, không chỉ như một bài nộp môn học.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/72">
              Toàn bộ website kết hợp UI có định hướng, App Router, content structure, server action,
              route handler và contact flow để thể hiện năng lực ở cả design lẫn implementation.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">Stack</p>
                <p className="mt-3 text-lg font-semibold tracking-tight text-white">Next.js 16</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">Flow</p>
                <p className="mt-3 text-lg font-semibold tracking-tight text-white">UI - Action - API</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">Định hướng</p>
                <p className="mt-3 text-lg font-semibold tracking-tight text-white">Premium student portfolio</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="button-secondary bg-white text-foreground">
                Gửi brief
              </Link>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="button-dark">
                Mở GitHub
              </a>
            </div>
          </section>

          <section className="paper-panel flex flex-col justify-between gap-6">
            <div>
              <p className="section-kicker">Điều hướng nhanh</p>
              <div className="mt-5 flex flex-col gap-3">
                {footerLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="surface-link"
                  >
                    <span>{item.label}</span>
                    <span className="text-sm text-muted">/</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="soft-divider" />
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-foreground/10 bg-white/76 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">Email</p>
                  <a href={`mailto:${profile.email}`} className="mt-3 inline-flex text-sm font-semibold text-primary transition hover:text-primary-dark">
                    {profile.email}
                  </a>
                </div>
                <div className="rounded-3xl border border-foreground/10 bg-white/76 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">Trạng thái</p>
                  <p className="mt-3 text-sm font-semibold leading-6 text-foreground">{profile.availability}</p>
                </div>
              </div>
              <p className="text-sm text-muted">
                2026 {profile.name} · MSSV {profile.studentId}
              </p>
            </div>
          </section>
        </div>
      </div>
    </footer>
  );
}