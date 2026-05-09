import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-frame py-16">
      <div className="space-y-6 text-center">
        <section className="ink-panel sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">404 toàn cục</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl">
            Không tìm thấy trang bạn đang cần.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
            Route này không tồn tại trong portfolio. Tôi giữ cả global 404 và local 404 của blog có identity riêng để app trông như một hệ thống có chủ đích, không phải trang lỗi mặc định.
          </p>
        </section>

        <section className="paper-panel">
          <p className="mx-auto max-w-2xl text-base leading-8 text-muted">
            Bạn có thể quay lại home để xem tổng quan, vào blog để đọc các ghi chú kỹ thuật, hoặc mở contact flow để xem phần full-stack mutation của bài lab.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="button-primary">
              Về trang chủ
            </Link>
            <Link href="/blog" className="button-secondary">
              Mở blog
            </Link>
            <Link href="/contact" className="button-secondary border-primary/18 bg-primary/8 text-primary hover:bg-primary hover:text-white">
              Mở contact flow
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}