import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Container } from "../layout/Container";

const companyLinks = [
  { label: "Oblivion Technologies", to: "/companies/oblivion-technologies" },
  { label: "Altair Unmanned Technologies", to: "/companies/altair-unmanned-technologies" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/international-focus-logo.png"
                alt=""
                width="40"
                height="39"
                className="h-10 w-10 object-contain"
              />
              <span className="text-sm font-bold tracking-[-0.03em]">
                International Focus
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-neutral-600">
              Independent expertise, united by a shared vision for practical
              innovation and meaningful impact.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link className="hover:text-brand-teal" to="/">Home</Link></li>
              <li><Link className="hover:text-brand-teal" to="/about">About</Link></li>
              <li><Link className="hover:text-brand-teal" to="/companies">Companies</Link></li>
              <li><Link className="hover:text-brand-teal" to="/contact">Contact</Link></li>
              <li>
                <Link className="hover:text-brand-teal" to="/privacy-policy">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link className="hover:text-brand-teal" to="/terms-of-use">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Our companies
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {companyLinks.map((company) => (
                <li key={company.to}>
                  <Link className="hover:text-brand-teal" to={company.to}>
                    {company.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal hover:text-[#006d76]"
            >
              Start a conversation
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-border-subtle pt-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <span>International Focus</span>
            <span aria-hidden="true">·</span>
            <span>Ghana</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
