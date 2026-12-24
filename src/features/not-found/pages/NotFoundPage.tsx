import { useEffect } from "react";
import { Link } from "react-router";

export function NotFoundPage() {
  useEffect(() => {
    // A not-found page should not be indexed or treated as the homepage.
    let robotsMeta = document.head.querySelector<HTMLMetaElement>(
      'meta[name="robots"]',
    );

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.name = "robots";
      document.head.appendChild(robotsMeta);
    }

    robotsMeta.content = "noindex, nofollow";

    // Remove the default homepage canonical URL.
    document.head
      .querySelector('link[rel="canonical"]')
      ?.remove();

    return () => {
      robotsMeta?.remove();
    };
  }, []);

  return (
    <>
      <title>Page Not Found | International Focus</title>
      <meta
        name="description"
        content="The requested page could not be found. Return to the International Focus homepage."
      />

      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-charcoal">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal">
          404 · Page not found
        </p>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          This page does not exist.
        </h1>

        <p className="mt-4 max-w-md text-neutral-600">
          The page you are looking for may have moved or may no longer be
          available.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center rounded-sm bg-brand-teal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#006d76]"
        >
          Return home
        </Link>
      </main>
    </>
  );
}
