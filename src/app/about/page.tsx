import Link from "next/link";
import { coursework, goals, milestones, profile, workingPrinciples } from "@/data/profile";

export const metadata = {
  title: "Giới thiệu",
};

export default function AboutPage() {
  return (
    <div className="page-frame py-8 sm:py-10 lg:py-14">
      <section className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
        <div className="rounded-4xl border border-white/12 bg-foreground p-8 text-white shadow-[0_28px_70px_rgba(24,35,15,0.18)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">
            Giới thiệu bản thân
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl">
            {profile.name} đang theo đuổi một portfolio có thể dùng để thuyết trình như một sản phẩm thật.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/78">
            {profile.shortBio}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/72">{profile.longBio}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/resume"
              className="button-secondary bg-white text-foreground"
            >
              Xem hồ sơ đầy đủ
            </Link>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="button-dark"
            >
              Mở GitHub
            </a>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="glass-card">
            <p className="section-kicker">Profile snapshot</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <div className="rounded-3xl border border-foreground/10 bg-white/78 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">MSSV</p>
                <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                  {profile.studentId}
                </p>
              </div>
              <div className="rounded-3xl border border-foreground/10 bg-white/78 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">Định hướng</p>
                <p className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                  Full-stack Next.js / UI systems
                </p>
              </div>
              <div className="rounded-3xl border border-foreground/10 bg-white/78 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">Trạng thái</p>
                <p className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                  {profile.availability}
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card">
            <p className="section-kicker">Nền tảng học tập</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {coursework.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="glass-card">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Hành trình phát triển</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Từ bài tập môn học đến tư duy làm sản phẩm</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {goals.slice(0, 2).map((goal) => (
                <span key={goal} className="chip">
                  {goal.slice(0, 30)}...
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {milestones.map((item) => (
              <article key={item.year} className="grid gap-4 rounded-4xl border border-foreground/10 bg-white/78 p-5 md:grid-cols-[auto_1fr] md:items-start">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/14 bg-primary/8 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  {item.year}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground">{item.title}</h2>
                  <p className="mt-3 text-base leading-7 text-muted">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-4xl border border-white/10 bg-primary p-8 text-white shadow-[0_26px_70px_rgba(31,95,81,0.2)]">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">
            Nguyên tắc làm việc
          </p>
          <div className="mt-6 space-y-3">
            {workingPrinciples.map((item, index) => (
              <article key={item} className="rounded-3xl border border-white/12 bg-white/8 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">0{index + 1}</p>
                <p className="mt-3 text-base leading-7 text-white/82">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}