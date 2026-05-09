import Link from "next/link";
import { projects } from "@/data/projects";
import { profile, toolbox } from "@/data/profile";

export const metadata = {
  title: "Dự án",
};

export default function ProjectsPage() {
  const completeCount = projects.filter((project) => project.status === "Hoàn thành").length;
  const buildingCount = projects.filter((project) => project.status === "Đang triển khai").length;

  return (
    <div className="page-frame py-8 sm:py-10 lg:py-14">
      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-4xl border border-white/10 bg-foreground p-8 text-white shadow-[0_30px_80px_rgba(24,35,15,0.18)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">Selected projects</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl">
            Danh mục dự án được trình bày như những case study có bản sắc, không chỉ là danh sách công nghệ.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/78">
            Mỗi project dưới đây được chọn để thể hiện một góc khác nhau trong profile của {profile.name}: App Router, form logic, data UX, content structure và khả năng mở rộng thành hệ thống thật.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-3xl border border-white/10 bg-white/7 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/52">Tổng project</p>
              <p className="mt-3 text-3xl font-semibold">{projects.length}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/7 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/52">Đã hoàn thành</p>
              <p className="mt-3 text-3xl font-semibold">{completeCount}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/7 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/52">Đang xây</p>
              <p className="mt-3 text-3xl font-semibold">{buildingCount}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/7 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-white/52">Định hướng</p>
              <p className="mt-3 text-lg font-semibold">Case-study first</p>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <p className="section-kicker">Toolbox used across projects</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {toolbox.slice(0, 8).map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted">
            Thay vì chỉ liệt kê công nghệ, tôi ưu tiên cách mỗi project phản ánh một lát cắt trong kỹ năng: từ UI hierarchy, typed content đến form flow và route architecture.
          </p>
        </div>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className={`flex h-full flex-col justify-between rounded-4xl border p-6 transition hover:-translate-y-1 ${
              index === 0
                ? "border-white/12 bg-primary p-7 text-white shadow-[0_30px_80px_rgba(31,95,81,0.22)] xl:col-span-2"
                : "border-foreground/10 bg-white/80 shadow-[0_22px_60px_rgba(24,35,15,0.07)]"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${index === 0 ? "border border-white/14 bg-white/10 text-white/82" : "border border-primary/10 bg-white text-primary"}`}>
                  {project.status}
                </span>
                <span className={index === 0 ? "text-white/62" : "text-muted"}>{project.year}</span>
                <span className={index === 0 ? "text-white/62" : "text-muted"}>{project.category}</span>
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight">{project.title}</h2>
              <p className={`mt-2 text-sm font-medium uppercase tracking-[0.18em] ${index === 0 ? "text-white/62" : "text-secondary-dark"}`}>
                {project.role}
              </p>
              <p className={`mt-4 flex-1 text-base leading-8 ${index === 0 ? "text-white/78" : "text-muted"}`}>
                {project.description}
              </p>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <div key={highlight} className={`rounded-3xl border px-4 py-4 text-sm leading-7 ${index === 0 ? "border-white/10 bg-white/8 text-white/78" : "border-foreground/10 bg-background/50 text-muted"}`}>
                    {highlight}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <p className={`text-sm font-medium ${index === 0 ? "text-white/72" : "text-secondary-dark"}`}>
                {project.metrics}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className={`rounded-full px-3 py-1 text-xs font-medium ${index === 0 ? "border border-white/14 bg-white/8 text-white/82" : "bg-foreground text-white"}`}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
        <div className="paper-panel">
          <p className="section-kicker">How these projects connect</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">
            Mỗi case study trong đây đều được dùng như một phần của narrative về năng lực, không tách rời nhau.
          </h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <div className="rounded-3xl border border-foreground/10 bg-white/76 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-muted">UI</p>
              <p className="mt-3 text-sm leading-7 text-foreground">Visual hierarchy có chủ đích và khả năng scan nhanh.</p>
            </div>
            <div className="rounded-3xl border border-foreground/10 bg-white/76 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-muted">Logic</p>
              <p className="mt-3 text-sm leading-7 text-foreground">Data flow rõ ràng, typed content và state handling mạch lạc.</p>
            </div>
            <div className="rounded-3xl border border-foreground/10 bg-white/76 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-muted">Growth</p>
              <p className="mt-3 text-sm leading-7 text-foreground">Sẵn sàng mở rộng thành product nghiêm túc hơn sau bài lab.</p>
            </div>
          </div>
        </div>

        <div className="ink-panel sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">Next move</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Nếu bạn muốn xem cách tôi đưa tư duy này vào một bài toán cụ thể, contact flow là nơi thể hiện rõ nhất.
          </h2>
          <p className="mt-5 text-base leading-8 text-white/72">
            Projects page không chỉ dùng để show giao diện. Nó dẫn người xem đến resume, blog và contact để thấy được tư duy sản phẩm ở nhiều góc độ khác nhau.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="button-secondary bg-white text-foreground">
              Mở contact flow
            </Link>
            <Link href="/resume" className="button-dark">
              Xem hồ sơ đầy đủ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}