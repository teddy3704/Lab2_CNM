export default function BlogLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <section className="ink-panel sm:p-8">
        <div className="skeleton-light h-3 w-32 rounded-full" />
        <div className="skeleton-light mt-5 h-14 w-full max-w-4xl rounded-3xl" />
        <div className="skeleton-light mt-4 h-5 w-full max-w-2xl rounded-full" />
        <div className="skeleton-light mt-2 h-5 w-full max-w-xl rounded-full" />
        <div className="mt-8 rounded-4xl border border-white/10 bg-white/8 p-6">
          <div className="skeleton-light h-4 w-44 rounded-full" />
          <div className="skeleton-light mt-5 h-10 w-5/6 rounded-3xl" />
          <div className="skeleton-light mt-4 h-4 w-full rounded-full" />
          <div className="skeleton-light mt-2 h-4 w-4/5 rounded-full" />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="paper-panel">
            <div className="skeleton-dark h-4 w-36 rounded-full" />
            <div className="skeleton-dark mt-5 h-9 w-4/5 rounded-3xl" />
            <div className="skeleton-dark mt-4 h-4 w-full rounded-full" />
            <div className="skeleton-dark mt-2 h-4 w-5/6 rounded-full" />
            <div className="skeleton-dark mt-6 h-14 rounded-3xl" />
          </div>
        ))}
      </section>
    </div>
  );
}