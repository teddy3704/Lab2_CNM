export default function BlogPostLoading() {
  return (
    <article className="space-y-6 animate-pulse">
      <section className="ink-panel sm:p-8">
        <div className="skeleton-light h-4 w-40 rounded-full" />
        <div className="skeleton-light mt-6 h-5 w-56 rounded-full" />
        <div className="skeleton-light mt-5 h-16 w-full max-w-4xl rounded-3xl" />
        <div className="skeleton-light mt-4 h-5 w-3/4 rounded-full" />
        <div className="skeleton-light mt-2 h-5 w-2/3 rounded-full" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
        <div className="paper-panel">
          <div className="skeleton-dark h-6 w-full rounded-full" />
          <div className="mt-8 h-px w-full bg-foreground/8" />
          <div className="mt-8 space-y-4">
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="rounded-3xl border border-foreground/8 bg-white/72 p-5">
                <div className="skeleton-dark h-3 w-12 rounded-full" />
                <div className="skeleton-dark mt-4 h-4 w-full rounded-full" />
                <div className="skeleton-dark mt-2 h-4 w-5/6 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card">
            <div className="skeleton-dark h-3 w-28 rounded-full" />
            <div className="skeleton-dark mt-5 h-10 w-3/4 rounded-3xl" />
            <div className="skeleton-dark mt-4 h-4 w-full rounded-full" />
            <div className="skeleton-dark mt-6 h-11 w-40 rounded-full" />
          </div>
          <div className="paper-panel">
            <div className="skeleton-dark h-3 w-24 rounded-full" />
            <div className="mt-5 space-y-3">
              {Array.from({ length: 2 }).map((_, index) => (
                <div key={index} className="skeleton-dark h-24 rounded-3xl" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}