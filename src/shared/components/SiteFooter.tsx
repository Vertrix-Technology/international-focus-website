import { ArrowUpRight } from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiTiktok,
  SiWhatsapp,
  SiX,
} from "react-icons/si";
import { Link } from "react-router";
import { Container } from "../layout/Container";

const companyLinks = [
  { label: "Oblivion Technologies", to: "/companies/oblivion-technologies" },
  { label: "Altair Unmanned Technologies", to: "/companies/altair-unmanned-technologies" },
];

const socialLinks = [
  {
    label: "X",
    href: "https://x.com/internatioxw3g",
    icon: "x",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/InternationalFocusCommunity",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/inte.rnationalfocus",
    icon: "instagram",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@internationalfocu7/",
    icon: "tiktok",
  },
  {
    label: "WhatsApp Channel",
    href: "https://whatsapp.com/channel/0029Vb6zDyT5kg74PNv1SD30",
    icon: "whatsapp",
  },
];

function SocialIcon({ name }: { name: string }) {
  const iconProps = {
    size: 18,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "x":
      return <SiX {...iconProps} />;
    case "facebook":
      return <SiFacebook {...iconProps} />;
    case "instagram":
      return <SiInstagram {...iconProps} />;
    case "tiktok":
      return <SiTiktok {...iconProps} />;
    case "whatsapp":
      return <SiWhatsapp {...iconProps} />;
    default:
      return null;
  }
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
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

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Follow us
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {socialLinks.map((social) => (
                <li key={social.icon}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit International Focus on ${social.label} (opens in a new tab)`}
                    className="inline-flex items-center gap-3 text-neutral-600 transition-colors hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
                  >
                    <SocialIcon name={social.icon} />
                    <span>{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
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
