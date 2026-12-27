import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { Container } from "../layout/Container";

const STORE_URL = "https://store-internationalfocus.mooo.com/";

const navigation = [
  { label: "About", to: "/about" },
  { label: "Companies", to: "/companies" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `group relative inline-flex min-h-11 items-center text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal ${
    isActive ? "text-brand-teal" : "text-charcoal hover:text-brand-teal"
  }`;

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-12 items-center justify-between border-b border-border-subtle px-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-teal ${
    isActive
      ? "text-brand-teal"
      : "text-charcoal hover:bg-white/70 hover:text-brand-teal"
  }`;

export function SiteHeader() {
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  // The mobile menu belongs to the route where it was opened.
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

  const closeMenu = () => setMenuOpenForPath(null);

  return (
    <header className="relative z-30 border-b border-border-subtle bg-paper">
      <Container className="flex min-h-20 items-center justify-between gap-5">
        <Link
          to="/"
          aria-label="International Focus home"
          className="group flex min-w-0 shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
          onClick={closeMenu}
        >
          <img
            src="/international-focus-logo.png"
            alt=""
            width="46"
            height="45"
            className="h-11 w-11 shrink-0 object-contain"
          />

          <span className="flex min-w-0 flex-col">
            <span className="text-sm font-bold tracking-[-0.035em] text-charcoal transition-colors group-hover:text-brand-teal sm:text-base">
              International Focus
            </span>
            <span className="mt-0.5 hidden text-[9px] font-medium uppercase tracking-[0.2em] text-muted sm:block">
              Engineering Ideas Into Real-World Impact
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} className={desktopLinkClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-brand-teal transition-transform duration-200 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}

          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 bg-brand-orange px-5 py-3 text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
          >
            Visit Store
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-border-subtle text-charcoal transition-colors duration-200 hover:border-brand-teal hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal md:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() =>
            setMenuOpenForPath(isMenuOpen ? null : location.pathname)
          }
        >
          {isMenuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </Container>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!isMenuOpen}
        className="absolute inset-x-0 top-full border-b border-border-subtle bg-paper shadow-lg md:hidden"
      >
        <Container className="flex flex-col py-3">
          <div className="mb-2 px-3 pt-2">
            <span className="if-technical text-[10px] uppercase tracking-[0.18em] text-muted">
              Explore International Focus
            </span>
          </div>

          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={mobileLinkClass}
              onClick={closeMenu}
            >
              {item.label}
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="text-muted"
              />
            </NavLink>
          ))}

          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-12 items-center justify-between gap-3 bg-brand-orange px-4 py-3 text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
            onClick={closeMenu}
          >
            Visit the online store
            <span className="inline-flex items-center gap-2">
              <ArrowUpRight size={17} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </a>
        </Container>
      </nav>
    </header>
  );
}