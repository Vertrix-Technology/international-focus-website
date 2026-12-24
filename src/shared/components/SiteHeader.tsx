import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { Container } from "../layout/Container";

const navigation = [
  { label: "About", to: "/about" },
  { label: "Companies", to: "/companies" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors hover:text-brand-teal ${
    isActive ? "text-brand-teal" : "text-charcoal"
  }`;

export function SiteHeader() {
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  // The menu is open only for the route on which it was opened.
  const isMenuOpen = menuOpenForPath === location.pathname;

  useEffect(() => {
    if (!isMenuOpen) return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpenForPath(null);
        menuButtonRef.current?.focus();
      }
    };

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpenForPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [isMenuOpen]);

  return (
    <header className="relative z-20 border-b border-border-subtle bg-white">
      <Container className="flex min-h-20 items-center justify-between gap-6">
        <Link
          to="/"
          aria-label="International Focus home"
          className="flex shrink-0 items-center gap-3"
          onClick={() => setMenuOpenForPath(null)}
        >
          <img
            src="/international-focus-logo.png"
            alt=""
            width="46"
            height="45"
            className="h-11 w-11 object-contain"
          />
          <span className="text-sm font-bold tracking-[-0.03em] text-charcoal sm:text-base">
            International Focus
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}

          <NavLink
            to="/contact"
            className="inline-flex items-center gap-2 bg-brand-teal px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#006d76]"
          >
            Get in touch
            <ArrowUpRight size={16} aria-hidden="true" />
          </NavLink>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center text-charcoal transition-colors hover:text-brand-teal md:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() =>
            setMenuOpenForPath(isMenuOpen ? null : location.pathname)
          }
        >
          {isMenuOpen ? (
            <X size={23} aria-hidden="true" />
          ) : (
            <Menu size={23} aria-hidden="true" />
          )}
        </button>
      </Container>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-b border-border-subtle bg-white shadow-lg md:hidden"
        >
          <Container className="flex flex-col gap-1 py-5">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-3 text-sm font-medium ${
                    isActive ? "text-brand-teal" : "text-charcoal"
                  }`
                }
                onClick={() => setMenuOpenForPath(null)}
              >
                {item.label}
              </NavLink>
            ))}

            <NavLink
              to="/contact"
              className="mt-2 inline-flex items-center justify-center gap-2 bg-brand-teal px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setMenuOpenForPath(null)}
            >
              Get in touch
              <ArrowUpRight size={16} aria-hidden="true" />
            </NavLink>
          </Container>
        </nav>
      )}
    </header>
  );
}
