import Link from "next/link";
import { coursework, goals, milestones, profile, toolbox, workingPrinciples } from "@/data/profile";

export const metadata = {
  title: "Hồ sơ",
};

export default function ResumePage() {
  return (
    <div className="page-frame py-8 sm:py-10 lg:py-14">
      <section className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
        <div className="rounded-4xl border border-white/12 bg-foreground p-8 text-white shadow-[0_30px_80px_rgba(24,35,15,0.18)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">Hồ sơ cá nhân</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl">
            {profile.name} · MSSV {profile.studentId}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/78">{profile.shortBio}</p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/72">{profile.longBio}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/projects"
              className="button-secondary bg-white text-foreground"
            >
              Xem dự án đã làm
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
            <p className="section-kicker">Thông tin nhanh</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <div className="rounded-3xl border border-foreground/10 bg-white/78 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">Định hướng</p>
                <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Full-stack Next.js</p>
              </div>
              <div className="rounded-3xl border border-foreground/10 bg-white/78 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">Trạng thái</p>
                <p className="mt-3 text-lg font-semibold tracking-tight text-foreground">{profile.availability}</p>
              </div>
              <div className="rounded-3xl border border-foreground/10 bg-white/78 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">GitHub</p>
                <p className="mt-3 text-lg font-semibold tracking-tight text-foreground">{profile.githubLabel}</p>
              </div>
            </div>
          </div>

          <div className="glass-card">
            <p className="section-kicker">Mục tiêu gần</p>
            <div className="mt-5 space-y-3">
              {goals.slice(0, 3).map((goal, index) => (
                <article key={goal} className="rounded-3xl border border-foreground/10 bg-white/76 p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">0{index + 1}</p>
                  <p className="mt-3 text-base leading-7 text-muted">{goal}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <div className="rounded-4xl border border-white/10 bg-primary p-8 text-white shadow-[0_26px_70px_rgba(31,95,81,0.2)]">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">Nguyên tắc làm việc</p>
          <div className="mt-6 space-y-3">
            {workingPrinciples.map((item, index) => (
              <article key={item} className="rounded-3xl border border-white/12 bg-white/8 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-white/52">0{index + 1}</p>
                <p className="mt-3 text-base leading-7 text-white/82">{item}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="glass-card">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Công cụ và năng lực</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Stack tôi muốn biến thành hệ kỹ năng đem vào project thật</h2>
            </div>
            <span className="chip">Toolbox</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {toolbox.map((item) => (
              <div key={item} className="rounded-3xl border border-foreground/10 bg-white/78 p-4 text-sm font-medium text-foreground shadow-[0_10px_20px_rgba(24,35,15,0.05)]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="glass-card">
          <p className="section-kicker">Hành trình</p>
          <div className="mt-6 space-y-4">
            {milestones.map((item) => (
              <article key={item.year} className="grid gap-4 rounded-4xl border border-foreground/10 bg-white/78 p-5 md:grid-cols-[auto_1fr] md:items-start">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/14 bg-primary/8 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  {item.year}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground">{item.title}</h3>
                  <p className="mt-3 text-base leading-7 text-muted">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="glass-card">
          <p className="section-kicker">Nền tảng học tập</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {coursework.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
          <p className="mt-6 text-base leading-7 text-muted">
            Đây là các chủ đề tạo thành cột sống cho portfolio này: từ route structure, UI system cho đến cách kết nối dữ liệu và trình bày output một cách mạch lạc.
          </p>
        </div>
      </section>
    </div>
  );
}