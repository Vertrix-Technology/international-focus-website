export function HomePage() {
  return (
    <main className="min-h-screen bg-white text-charcoal">
      <div className="mx-auto flex min-h-screen max-w-site flex-col px-6 py-8 sm:px-10 lg:px-16">
        <header className="flex items-center justify-between border-b border-border-subtle pb-6">
          <span className="text-sm font-bold uppercase tracking-[0.16em]">
            International Focus
          </span>

          <span className="hidden text-xs font-medium uppercase tracking-[0.14em] text-neutral-500 sm:block">
            Technology & Engineering · Ghana
          </span>
        </header>

        <section className="flex flex-1 flex-col justify-center py-24">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
            Independent expertise. Shared vision.
          </p>

          <h1 className="max-w-5xl text-5xl leading-[1.08] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            Engineering ideas into real-world impact.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
            International Focus brings together independent technology and
            engineering companies united by a shared vision for innovation,
            practical solutions and meaningful impact.
          </p>
        </section>

        <footer className="border-t border-border-subtle py-6">
          <p className="text-xs text-neutral-500">
            International Focus · Ghana
          </p>
        </footer>
      </div>
    </main>
  );
}
