import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CircuitBoard,
  Cpu,
  Plane,
  RadioTower,
  Settings,
  Wrench,
  GraduationCap,
  Crosshair,
  Boxes,
} from "lucide-react";
import { Link } from "react-router";
import { Reveal } from "../../../shared/components/Reveal";
import { SITE_IMAGES } from "../../../shared/assets/site-images";
import { Container } from "../../../shared/layout/Container";
import { Section } from "../../../shared/layout/Section";
import { SiteLayout } from "../../../shared/layout/SiteLayout";

const companies = [
  {
    number: "01",
    name: "Oblivion Technologies",
    category: "Electronics & embedded engineering",
    description:
      "Working across electronics, embedded systems and connected technologies to develop hardware and practical engineering applications.",
    focus: [
      "Electronics engineering",
      "Embedded systems",
      "Internet of Things (IoT)",
      "Hardware development",
      "Firmware development",
      "Prototyping",
    ],
    to: "/companies/oblivion-technologies",
    image: SITE_IMAGES.oblivion,
    imageLabel: "Electronics engineering",
    theme: "light",
  },
  {
    number: "02",
    name: "Altair Unmanned Technologies",
    category: "Unmanned aviation",
    description:
      "Working in unmanned aviation through drone development and manufacturing, UAV engineering, flight testing, maintenance and pilot training.",
    focus: [
      "UAV engineering",
      "Drone development and manufacturing",
      "Pilot training",
      "Aircraft maintenance",
      "Flight testing",
    ],
    to: "/companies/altair-unmanned-technologies",
    image: SITE_IMAGES.altair,
    imageLabel: "Unmanned aviation",
    theme: "dark",
  },
] as const;

function CompaniesHero() {
  return (
    <section className="relative overflow-hidden bg-[#f5f3ed]">
      <Container className="relative grid min-h-[540px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
        <Reveal className="relative z-10">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-9 bg-brand-orange" />
            <p className="if-eyebrow text-brand-teal">
              The International Focus network
            </p>
          </div>

          <h1 className="if-display max-w-3xl text-5xl leading-[1.04] tracking-[-0.055em] text-charcoal sm:text-6xl lg:text-7xl">
            Two independent
            <span className="mt-2 block text-brand-teal">
              engineering businesses.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-body sm:text-lg">
            International Focus connects independent engineering businesses
            with distinct capabilities across electronics, embedded systems
            and unmanned aviation.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#company-directory"
              className="group inline-flex min-h-12 items-center gap-3 border-b border-brand-teal pb-1 text-sm font-semibold text-brand-teal transition-colors hover:border-brand-orange hover:text-brand-orange"
            >
              Explore the companies
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <span className="if-technical text-[10px] uppercase tracking-[0.16em] text-muted">
              Two areas of expertise
            </span>
          </div>
        </Reveal>

        <Reveal direction="left" delayMs={120}>
          <div className="relative mx-auto w-full max-w-[620px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r border-t border-brand-teal/40 sm:-right-6 sm:-top-6" />

            <div className="relative grid grid-cols-[1fr_0.35fr] gap-3 sm:gap-4">
              <div className="relative min-h-[300px] overflow-hidden bg-charcoal sm:min-h-[390px]">
                <img
                  src={SITE_IMAGES.homeHero.src}
                  alt={SITE_IMAGES.homeHero.alt}
                  width={2400}
                  height={2660}
                  fetchPriority="high"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7">
                  <p className="if-technical text-[10px] uppercase tracking-[0.18em] text-white/65">
                    Engineering / 01
                  </p>
                  <p className="mt-2 max-w-xs text-xl font-semibold leading-tight text-white sm:text-2xl">
                    Electronics and engineering systems
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between border-y border-r border-[#d8d9d1] py-5 pl-3 sm:py-7 sm:pl-5">
                <div className="space-y-2">
                  <span className="block h-2 w-2 bg-brand-orange" />
                  <p className="if-technical text-[9px] uppercase tracking-[0.16em] text-muted [writing-mode:vertical-rl]">
                    Company areas
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <p className="if-technical text-[10px] text-brand-teal">
                      01
                    </p>
                    <CircuitBoard
                      size={23}
                      strokeWidth={1.4}
                      className="mt-2 text-brand-teal"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <p className="if-technical text-[10px] text-brand-orange">
                      02
                    </p>
                    <Plane
                      size={23}
                      strokeWidth={1.4}
                      className="mt-2 text-brand-orange"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <span className="if-technical text-[9px] uppercase tracking-widest text-muted">
                  IF / 2026
                </span>
              </div>
            </div>

            <div className="absolute -bottom-5 left-5 h-10 w-10 border-b border-l border-brand-orange/70 sm:-bottom-6 sm:left-7 sm:h-12 sm:w-12" />
          </div>
        </Reveal>
      </Container>

      <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-brand-teal" />
      <div className="absolute bottom-0 left-1/3 h-1 w-1/6 bg-brand-aqua" />
      <div className="absolute bottom-0 left-1/2 h-1 w-1/6 bg-brand-orange" />
    </section>
  );
}

function CompanyIntroduction() {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <Reveal>
          <p className="if-eyebrow text-brand-teal">
            About the companies
          </p>

          <h2 className="if-display mt-5 max-w-lg text-3xl leading-tight tracking-[-0.04em] text-charcoal sm:text-4xl">
            One shared identity. Independent operations.
          </h2>
        </Reveal>

        <Reveal direction="left" delayMs={100}>
          <div className="space-y-5 text-base leading-8 text-body">
            <p>
              International Focus brings together independent companies with
              distinct areas of engineering expertise. Each company manages
              its own operations and focuses on its respective field.
            </p>

            <p>
              The companies work in different areas, including electronics,
              embedded systems, connected technologies and unmanned aircraft.
            </p>

            <p>
              Explore each company to learn about its specialist focus,
              capabilities and work.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function CompanyFeature({
  company,
  reverse = false,
}: {
  company: (typeof companies)[number];
  reverse?: boolean;
}) {
  const isAltair = company.theme === "dark";

  return (
    <article
      className={`grid overflow-hidden ${
        isAltair
          ? "bg-charcoal text-white"
          : "border border-border-subtle bg-white text-charcoal"
      } lg:min-h-[540px] lg:grid-cols-2`}
    >
      <div
        className={`relative min-h-[300px] overflow-hidden sm:min-h-[400px] lg:min-h-full ${
          isAltair ? "bg-[#172126]" : "bg-[#e7e8e1]"
        } ${reverse ? "lg:order-2" : ""}`}
      >
        <img
          src={company.image.src}
          alt={company.image.alt}
          width={isAltair ? 1800 : 1800}
          height={isAltair ? 2700 : 1200}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.035] ${
            isAltair ? "object-[center_35%]" : "object-center"
          }`}
        />

        <div
          className={`absolute inset-0 ${
            isAltair
              ? "bg-gradient-to-t from-charcoal/65 via-transparent to-transparent"
              : "bg-gradient-to-t from-charcoal/45 via-transparent to-transparent"
          }`}
        />

        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between sm:bottom-8 sm:left-8 sm:right-8">
          <div>
            <p className="if-technical text-[10px] uppercase tracking-[0.18em] text-white/70">
              International Focus / {company.number}
            </p>
            <p className="mt-2 text-sm font-semibold text-white">
              {company.imageLabel}
            </p>
          </div>

          {isAltair ? (
            <Plane
              size={28}
              strokeWidth={1.2}
              className="text-brand-orange"
              aria-hidden="true"
            />
          ) : (
            <CircuitBoard
              size={28}
              strokeWidth={1.2}
              className="text-white"
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      <div
        className={`flex flex-col justify-center px-7 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 ${
          reverse ? "lg:order-1" : ""
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <p
            className={`if-technical text-[10px] uppercase tracking-[0.18em] ${
              isAltair ? "text-white/45" : "text-muted"
            }`}
          >
            Company / {company.number}
          </p>

          <span
            className={`h-px flex-1 max-w-16 ${
              isAltair ? "bg-brand-orange/70" : "bg-brand-teal/60"
            }`}
          />
        </div>

        <p
          className={`mt-9 text-[10px] font-bold uppercase tracking-[0.2em] ${
            isAltair ? "text-brand-orange" : "text-brand-teal"
          }`}
        >
          {company.category}
        </p>

        <h3 className="if-display mt-4 max-w-lg text-3xl leading-[1.1] tracking-[-0.04em] sm:text-4xl">
          {company.name}
        </h3>

        <p
          className={`mt-5 max-w-lg text-sm leading-7 sm:text-base sm:leading-8 ${
            isAltair ? "text-white/70" : "text-body"
          }`}
        >
          {company.description}
        </p>

        <div
          className={`mt-8 border-t pt-6 ${
            isAltair ? "border-white/15" : "border-border-subtle"
          }`}
        >
          <p
            className={`if-technical text-[10px] font-semibold uppercase tracking-[0.18em] ${
              isAltair ? "text-white/45" : "text-muted"
            }`}
          >
            Areas of focus
          </p>

          <ul className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
            {company.focus.map((item) => (
              <li
                key={item}
                className={`flex items-start gap-3 text-sm leading-6 ${
                  isAltair ? "text-white/75" : "text-body"
                }`}
              >
                <span
                  className={`mt-[9px] h-1.5 w-1.5 shrink-0 ${
                    isAltair ? "bg-brand-orange" : "bg-brand-teal"
                  }`}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-9">
          <Link
            to={company.to}
            className={`group inline-flex min-h-12 items-center gap-4 border-b pb-2 text-sm font-semibold transition-colors ${
              isAltair
                ? "border-brand-orange/60 text-white hover:border-brand-orange hover:text-brand-orange"
                : "border-brand-teal/50 text-brand-teal hover:border-brand-orange hover:text-brand-orange"
            }`}
          >
            Explore company
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

function CompanyDirectory() {
  return (
    <Section id="company-directory" className="scroll-mt-20 bg-[#f5f3ed]">
      <Reveal>
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div className="max-w-2xl">
            <p className="if-eyebrow text-brand-teal">
              Company directory
            </p>

            <h2 className="if-display mt-5 text-3xl leading-tight tracking-[-0.04em] text-charcoal sm:text-4xl lg:text-5xl">
              Areas of work and expertise.
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-7 text-body sm:text-base sm:leading-8">
            The companies work in different fields, from electronic systems
            and embedded technologies to unmanned aircraft.
          </p>
        </div>
      </Reveal>

      <div className="space-y-7 sm:space-y-9">
        <Reveal direction="up">
          <CompanyFeature company={companies[0]} />
        </Reveal>

        <Reveal direction="up" delayMs={100}>
          <CompanyFeature company={companies[1]} reverse />
        </Reveal>
      </div>

      <div className="mt-8 flex items-start gap-4 border-t border-[#d9d9d0] pt-6">
        <span className="if-technical pt-1 text-[10px] text-brand-teal">
          NOTE / 01
        </span>
        <p className="max-w-2xl text-xs leading-6 text-muted sm:text-sm">
          The companies operate independently, with their own areas of
          responsibility and expertise. Their connection through International
          Focus represents a shared identity, not a claim of common legal
          ownership.
        </p>
      </div>
    </Section>
  );
}

function CompaniesClosing() {
  return (
    <section className="relative overflow-hidden bg-brand-teal text-white">
      <Container className="relative flex flex-col gap-10 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between lg:py-28">
        <Reveal className="max-w-2xl">
          <p className="if-eyebrow text-white/70">
            Contact International Focus
          </p>

          <h2 className="if-display mt-5 text-4xl leading-tight tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            Have an idea worth putting into practice?
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
            Contact International Focus about engineering, collaboration or
            the work of its independent companies.
          </p>
        </Reveal>

        <Reveal direction="left" delayMs={100}>
          <Link
            to="/contact"
            className="group inline-flex min-h-14 w-fit items-center gap-5 border border-white/60 px-6 text-sm font-semibold !text-white transition-colors hover:border-white hover:bg-white hover:!text-brand-teal focus-visible:border-white focus-visible:bg-white focus-visible:!text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
          >
            <span className="!text-white group-hover:!text-brand-teal group-focus-visible:!text-brand-teal">
              Start a conversation
            </span>
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="!text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:!text-brand-teal group-focus-visible:!text-brand-teal"
            />
          </Link>
        </Reveal>
      </Container>

      <div className="pointer-events-none absolute -bottom-20 -right-12 hidden h-72 w-72 border border-white/10 lg:block" />
      <div className="pointer-events-none absolute -bottom-12 -right-4 hidden h-52 w-52 border border-white/10 lg:block" />
    </section>
  );
}

export function CompaniesPage() {
  return (
    <SiteLayout
      pageTitle="Our Companies | International Focus"
      pageDescription="Explore Oblivion Technologies and Altair Unmanned Technologies, two independent engineering businesses with distinct areas of expertise."
    >
      <main className="bg-white text-charcoal">
        <CompaniesHero />
        <CompanyIntroduction />
        <CompanyDirectory />
        <CompaniesClosing />
      </main>
    </SiteLayout>
  );
}

const profiles = {
  oblivion: {
    name: "Oblivion Technologies",
    category: "Electronics & embedded engineering",
    headline: "Electronics and embedded engineering.",
    introduction:
      "Oblivion Technologies works across electronics and embedded engineering, bringing together hardware, firmware and connected technologies to support practical applications.",
    description:
      "Its areas of focus span the development of electronic systems, embedded solutions and prototypes. The work connects the physical and digital sides of engineering, from circuit-level thinking to the behaviour of complete systems.",
    image: SITE_IMAGES.oblivion,
    imageCaption: "Electronics / Embedded systems",
    website: undefined,
    capabilities: [
      {
        title: "Electronics engineering",
        description:
          "Electronic systems and circuit-level engineering for practical applications.",
        icon: CircuitBoard,
      },
      {
        title: "Embedded systems",
        description:
          "Microcontroller-based systems and firmware that connect software with hardware.",
        icon: Cpu,
      },
      {
        title: "Connected technologies",
        description:
          "Internet of Things concepts and connected electronic applications.",
        icon: RadioTower,
      },
      {
        title: "Hardware development",
        description:
          "Hardware development and prototyping to move technical concepts towards working solutions.",
        icon: Boxes,
      },
      {
        title: "Firmware development",
        description:
          "Low-level software that enables electronic hardware to perform its intended functions.",
        icon: Settings,
      },
      {
        title: "Prototyping",
        description:
          "Practical development and testing of engineering concepts and prototypes.",
        icon: Wrench,
      },
    ],
    closing:
      "Explore the electronics, embedded systems and prototyping capabilities of Oblivion Technologies.",
    theme: "light",
  },
  altair: {
    name: "Altair Unmanned Technologies",
    category: "UAV engineering & unmanned aviation",
    headline: "We build drones. Then we teach Africa to fly them.",
    introduction:
      "Altair Unmanned Technologies works in unmanned aviation, bringing together UAV engineering, drone development, pilot training, maintenance and flight testing.",
    description:
      "Its approach connects the development and operation of unmanned aircraft with the knowledge required to fly and maintain them. The people who design and flight-test its aircraft are the ones who teach on them.",
    image: SITE_IMAGES.altair,
    imageCaption: "UAV engineering / Unmanned aviation",
    website: "https://altairunmanndedtech.com/",
    capabilities: [
      {
        title: "UAV engineering",
        description:
          "Engineering work focused on unmanned aerial vehicles and their systems.",
        icon: Plane,
      },
      {
        title: "Drone development",
        description:
          "Building and developing unmanned aircraft for practical applications.",
        icon: Crosshair,
      },
      {
        title: "Pilot training",
        description:
          "Training that develops the knowledge and skills needed to operate unmanned aircraft.",
        icon: GraduationCap,
      },
      {
        title: "Maintenance",
        description:
          "Maintenance and technical support for unmanned aircraft.",
        icon: Wrench,
      },
      {
        title: "Flight testing",
        description:
          "Flight testing as part of aircraft development and engineering.",
        icon: Settings,
      },
    ],
    closing:
      "The people who design and flight-test our aircraft are the ones who teach on them.",
    theme: "dark",
  },
};

type ProfileKey = keyof typeof profiles;
type CompanyProfileData = (typeof profiles)[ProfileKey];

function ProfileHero({
  profile,
  isAltair,
}: {
  profile: CompanyProfileData;
  isAltair: boolean;
}) {
  return (
    <section
      className={
        isAltair
          ? "bg-[#151b20] text-white"
          : "bg-[#f5f7f6] text-charcoal"
      }
    >
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:min-h-[650px] lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:py-24">
        <Reveal className="relative z-10">
          <Link
            to="/companies"
            className={`mb-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
              isAltair
                ? "text-white/55 hover:text-brand-orange"
                : "text-muted hover:text-brand-teal"
            }`}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            All companies
          </Link>

          <p
            className={`mb-6 text-xs font-bold uppercase tracking-[0.2em] ${
              isAltair ? "text-brand-orange" : "text-brand-teal"
            }`}
          >
            {profile.category}
          </p>

          <h1 className="if-display max-w-3xl text-5xl leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            {profile.headline}
          </h1>

          <p
            className={`mt-8 max-w-xl text-base leading-8 sm:text-lg ${
              isAltair ? "text-white/70" : "text-body"
            }`}
          >
            {profile.introduction}
          </p>

          {isAltair && profile.website && (
            <div className="mt-9">
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Altair Unmanned Technologies website (opens in a new tab)"
                className="group inline-flex min-h-12 items-center gap-3 border-b border-brand-orange/70 pb-2 text-sm font-semibold text-white transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                Visit Altair's website
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
              <p className="mt-3 text-xs leading-6 text-white/45">
                Visit Altair's own website for its services and training
                information.
              </p>
            </div>
          )}
        </Reveal>

        <Reveal direction="left" delayMs={120}>
          <figure
            className={`relative ${
              isAltair ? "bg-[#222c34]" : "bg-[#e7eae6]"
            }`}
          >
            <div
              className={`absolute -right-3 -top-3 z-10 h-16 w-16 border-r border-t sm:-right-4 sm:-top-4 sm:h-24 sm:w-24 ${
                isAltair ? "border-brand-orange/70" : "border-brand-teal/50"
              }`}
            />

            <div
              className={`relative overflow-hidden ${
                isAltair
                  ? "aspect-[3/4] sm:aspect-[4/5]"
                  : "aspect-[3/2]"
              } ${
                isAltair ? "border border-white/10" : "border border-[#dce3df]"
              }`}
            >
              <img
                src={profile.image.src}
                alt={profile.image.alt}
                width={1800}
                height={isAltair ? 2700 : 1200}
                fetchPriority="high"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover ${
                  isAltair ? "object-[center_35%]" : "object-center"
                }`}
              />

              <div
                className={`absolute inset-0 ${
                  isAltair
                    ? "bg-gradient-to-t from-[#151b20]/65 via-transparent to-transparent"
                    : "bg-gradient-to-t from-charcoal/45 via-transparent to-transparent"
                }`}
              />

              <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <p className="if-technical text-[10px] uppercase tracking-[0.18em] text-white/65">
                    International Focus / {isAltair ? "02" : "01"}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white sm:text-base">
                    {profile.imageCaption}
                  </p>
                </div>

                {isAltair ? (
                  <Plane
                    size={28}
                    strokeWidth={1.2}
                    className="shrink-0 text-brand-orange"
                    aria-hidden="true"
                  />
                ) : (
                  <CircuitBoard
                    size={28}
                    strokeWidth={1.2}
                    className="shrink-0 text-white"
                    aria-hidden="true"
                  />
                )}
              </figcaption>
            </div>

            <div
              className={`absolute -bottom-3 -left-3 h-12 w-12 border-b border-l sm:-bottom-4 sm:-left-4 sm:h-16 sm:w-16 ${
                isAltair ? "border-brand-orange/70" : "border-brand-teal/50"
              }`}
            />
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

function ProfileCapabilities({
  profile,
  isAltair,
}: {
  profile: CompanyProfileData;
  isAltair: boolean;
}) {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
        <Reveal>
          <p className="if-eyebrow text-brand-teal">
            Areas of expertise
          </p>

          <h2 className="if-display mt-5 text-3xl leading-tight tracking-[-0.04em] text-charcoal sm:text-4xl">
            {profile.name}
          </h2>

          <p className="mt-6 leading-8 text-body">
            {profile.description}
          </p>
        </Reveal>

        <div className="grid gap-x-8 sm:grid-cols-2">
          {profile.capabilities.map((capability, index) => {
            const Icon = capability.icon;

            return (
              <Reveal key={capability.title}>
                <article className="h-full border-t border-border-subtle py-7">
                  <div className="flex items-center justify-between">
                    <span className="if-technical text-xs font-semibold tracking-widest text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <Icon
                      size={21}
                      strokeWidth={1.5}
                      className={
                        isAltair ? "text-brand-orange" : "text-brand-teal"
                      }
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-charcoal">
                    {capability.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-body">
                    {capability.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function ProfileClosing({
  profile,
  isAltair,
}: {
  profile: CompanyProfileData;
  isAltair: boolean;
}) {
  const otherCompanyPath = isAltair
    ? "/companies/oblivion-technologies"
    : "/companies/altair-unmanned-technologies";

  return (
    <section
      className={
        isAltair
          ? "bg-[#151b20] text-white"
          : "bg-[#f5f7f6] text-charcoal"
      }
    >
      <Container className="py-20 sm:py-24 lg:py-28">
        <p
          className={`text-xs font-bold uppercase tracking-[0.2em] ${
            isAltair ? "text-brand-orange" : "text-brand-teal"
          }`}
        >
          {profile.name}
        </p>

        <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 className="if-display max-w-3xl text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
            {profile.closing}
          </h2>

          <Link
            to={otherCompanyPath}
            className={`inline-flex w-fit items-center gap-3 text-sm font-semibold transition-colors ${
              isAltair
                ? "text-white hover:text-brand-orange"
                : "text-brand-teal hover:text-[#006d76]"
            }`}
          >
            Explore the other company
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        {isAltair && profile.website && (
          <div className="mt-10 border-t border-white/15 pt-6">
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Continue to Altair Unmanned Technologies website (opens in a new tab)"
              className="inline-flex min-h-12 items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-brand-orange"
            >
              Continue to Altair's website
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        )}
      </Container>
    </section>
  );
}

function CompanyProfile({ profileKey }: { profileKey: ProfileKey }) {
  const profile = profiles[profileKey];
  const isAltair = profile.theme === "dark";

  return (
    <SiteLayout
      pageTitle={`${profile.name} | International Focus`}
      pageDescription={profile.introduction}
    >
      <main className="bg-white">
        <ProfileHero profile={profile} isAltair={isAltair} />
        <ProfileCapabilities profile={profile} isAltair={isAltair} />
        <ProfileClosing profile={profile} isAltair={isAltair} />
      </main>
    </SiteLayout>
  );
}

export function OblivionTechnologiesPage() {
  return <CompanyProfile profileKey="oblivion" />;
}

export function AltairUnmannedTechnologiesPage() {
  return <CompanyProfile profileKey="altair" />;
}