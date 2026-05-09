"use client";

type BlogErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function BlogError({ error, reset }: BlogErrorProps) {
  return (
    <div className="space-y-6 text-center">
      <section className="ink-panel sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/55">Error boundary</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Blog đang gặp sự cố tạm thời.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
          {error.message || "Không thể tải nội dung blog vào lúc này. Hãy thử lại sau ít phút."}
        </p>
      </section>

      <section className="paper-panel">
        <p className="text-base leading-8 text-muted">
          Segment blog vẫn giữ lỗi trong phạm vi riêng của nó. Bạn có thể thử reload segment này mà không ảnh hưởng đến các route khác trong portfolio.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="button-primary mt-6"
        >
          Thử lại
        </button>
      </section>
    </div>
  );
}