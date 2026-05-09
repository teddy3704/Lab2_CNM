import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { profile } from "@/data/profile";
import { getContactOverview, listRecentContactSubmissions } from "@/lib/contact-store";

export const metadata = {
  title: "Liên hệ",
};

export const dynamic = "force-dynamic";

const email = profile.email;

const channels = [
  {
    label: "Email",
    value: email,
    href: `mailto:${email}`,
  },
  {
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.githubUrl,
  },
  {
    label: "Hồ sơ cá nhân",
    value: `Phan Van Tien · MSSV ${profile.studentId}`,
    href: "/resume",
  },
];

export default async function ContactPage() {
  const [overview, recentRequests] = await Promise.all([
    getContactOverview(),
    listRecentContactSubmissions(3),
  ]);

  return (
    <div className="page-frame py-8 sm:py-10 lg:py-14">
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <div className="rounded-4xl border border-white/10 bg-foreground p-8 text-white shadow-[0_30px_80px_rgba(24,35,15,0.18)] sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Full-stack studio intake</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl">
              Liên hệ với {profile.name} để trao đổi về internship, collab học tập hoặc dự án web cần giao diện có chiều sâu.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
              Trang này không chỉ để xem thông tin liên hệ. Đây là một touchpoint full-stack của portfolio:
              dữ liệu được validate bằng Zod, gửi qua server action, lưu vào data store nội bộ và đọc lại trên chính giao diện.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60">{profile.emailNote}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/12 bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/55">Tổng request</p>
                <p className="mt-3 text-3xl font-semibold">{overview.totalRequests}</p>
              </div>
              <div className="rounded-3xl border border-white/12 bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/55">Lead lớn</p>
                <p className="mt-3 text-3xl font-semibold">{overview.premiumLeadCount}</p>
              </div>
              <div className="rounded-3xl border border-white/12 bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/55">Cần gấp</p>
                <p className="mt-3 text-3xl font-semibold">{overview.urgentLeadCount}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${email}`}
                className="button-secondary bg-white text-foreground"
              >
                Gửi email trực tiếp
              </a>
              <CopyEmailButton email={email} />
            </div>
          </div>

          <div className="glass-card space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="section-kicker">Kênh liên hệ</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">Thông tin kết nối</h2>
              </div>
              <span className="chip">{overview.companyCount} đơn vị đã liên hệ</span>
            </div>

            <div className="rounded-3xl border border-foreground/10 bg-white/76 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-muted">Profile note</p>
              <p className="mt-3 text-base leading-7 text-muted">
                {profile.name} · MSSV {profile.studentId}. Tôi ưu tiên những bài toán có thể hiện rõ tư duy App Router, UI system, server-side form handling và full-stack Next.js.
              </p>
            </div>

            {channels.map((channel) => (
              <div key={channel.label} className="rounded-3xl border border-foreground/10 bg-white/76 p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-muted">{channel.label}</p>
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                  className="mt-3 inline-flex text-lg font-semibold text-foreground transition hover:text-primary"
                >
                  {channel.value}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <ContactForm />

          <div className="rounded-4xl border border-white/10 bg-primary p-8 text-white shadow-[0_26px_70px_rgba(31,95,81,0.2)]">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">Recent requests</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">Feed brief mới nhất</h2>
              </div>
              <span className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-xs font-medium text-white/78">
                Đọc từ server store
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {recentRequests.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-white/18 bg-white/8 p-6 text-base leading-7 text-white/78">
                  Chưa có brief nào được gửi. Hãy thử form bên trên để tạo một mutation thực sự trong app.
                </div>
              ) : (
                recentRequests.map((request) => (
                  <article key={request.id} className="rounded-3xl border border-white/12 bg-white/8 p-5">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-white/68">
                      <span className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-xs font-medium text-white/82">
                        {request.inquiryType}
                      </span>
                      <span>{request.budget}</span>
                      <span>{request.timeline}</span>
                      <span>{request.relativeCreatedAt}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                      {request.name} · {request.company}
                    </h3>
                    <p className="mt-2 text-sm text-white/62">{request.email}</p>
                    <p className="mt-4 text-base leading-7 text-white/78">{request.messagePreview}</p>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}