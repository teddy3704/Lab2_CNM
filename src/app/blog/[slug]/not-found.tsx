import Link from "next/link";

export default function BlogPostNotFound() {
  return (
    <div className="space-y-6 text-center">
      <section className="ink-panel sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">Blog 404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Bài viết không tồn tại.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
          Có thể slug đã sai hoặc bài viết chưa được xuất bản. Blog này có local not-found riêng để thông điệp được đúng bối cảnh hơn.
        </p>
      </section>

      <section className="paper-panel">
        <p className="mx-auto max-w-2xl text-base leading-8 text-muted">
          Bạn có thể quay lại danh sách blog để tiếp tục đọc những bài khác, hoặc trở về homepage nếu muốn xem tổng quan portfolio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/blog" className="button-primary">
            Quay lại blog
          </Link>
          <Link href="/" className="button-secondary border-primary/14 text-primary hover:bg-primary hover:text-white">
            Về trang chủ
          </Link>
        </div>
      </section>
    </div>
  );
}