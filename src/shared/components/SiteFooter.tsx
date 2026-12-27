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

const STORE_URL = "https://store-internationalfocus.mooo.com/";

const exploreLinks = [
  { label: "Home", to: "/" },
  { label: "About International Focus", to: "/about" },
  { label: "Our Companies", to: "/companies" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

const companyLinks = [
  {
    label: "Oblivion Technologies",
    to: "/companies/oblivion-technologies",
  },
  {
    label: "Altair Unmanned Technologies",
    to: "/companies/altair-unmanned-technologies",
  },
];

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Use", to: "/terms-of-use" },
];

type SocialIconName =
  | "x"
  | "facebook"
  | "instagram"
  | "tiktok"
  | "whatsapp";

const socialLinks: {
  label: string;
  href: string;
  icon: SocialIconName;
}[] = [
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

function SocialIcon({ name }: { name: SocialIconName }) {
  const iconProps = {
    size: 17,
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
  }
}

const footerLinkClass =
  "inline-flex min-h-8 items-center text-sm text-white/65 transition-colors duration-200 hover:text-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow";

function FooterLinkList({
  links,
}: {
  links: { label: string; to: string }[];
}) {
  return (
    <ul className="mt-5 space-y-2">
      {links.map((link) => (
        <li key={link.to}>
          <Link to={link.to} className={footerLinkClass}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-charcoal text-white">
      <Container className="pt-14 sm:pt-18 lg:pt-20">
        <div className="grid gap-12 border-b border-white/15 pb-12 lg:grid-cols-[1.35fr_0.8fr_1fr_0.85fr] lg:gap-10 lg:pb-16">
          <div className="max-w-sm">
            <Link
              to="/"
              aria-label="International Focus home"
              className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
            >
              <img
                src="/international-focus-logo.png"
                alt=""
                width="42"
                height="41"
                className="h-10 w-10 object-contain"
              />
              <span className="text-base font-bold tracking-[-0.035em] text-white">
                International Focus
              </span>
            </Link>

            <p className="mt-6 text-sm leading-7 text-white/65">
              A shared identity connecting independently operating engineering
              businesses, people and ideas.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-8 bg-brand-orange" />
              <span className="if-technical text-[10px] uppercase tracking-[0.2em] text-white/50">
                Engineering Ideas Into Real-World Impact
              </span>
            </div>
          </div>

          <div>
            <h2 className="if-technical text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-yellow">
              Explore
            </h2>
            <FooterLinkList links={exploreLinks} />
          </div>

          <div>
            <h2 className="if-technical text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-yellow">
              Independent businesses
            </h2>
            <FooterLinkList links={companyLinks} />

            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 w-full max-w-xs items-center justify-between gap-3 bg-brand-orange px-4 py-3 text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
            >
              Visit the online store
              <span className="inline-flex items-center gap-2">
                <ArrowUpRight size={17} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:grid-cols-1 lg:gap-7">
            <div>
              <h2 className="if-technical text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-yellow">
                Follow
              </h2>
              <ul className="mt-5 space-y-3">
                {socialLinks.map((social) => (
                  <li key={social.icon}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit International Focus on ${social.label} (opens in a new tab)`}
                      className="inline-flex min-h-8 items-center gap-3 text-sm text-white/65 transition-colors duration-200 hover:text-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
                    >
                      <SocialIcon name={social.icon} />
                      <span>{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="if-technical text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-yellow">
                Information
              </h2>
              <FooterLinkList links={legalLinks} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/50">
            <span>International Focus</span>
            <span aria-hidden="true">·</span>
            <span>Ghana</span>
          </div>

          <span className="if-technical text-[10px] uppercase tracking-[0.16em] text-white/40">
            Engineering Ideas Into Real-World Impact
          </span>
        </div>
      </Container>
    </footer>
  );
}