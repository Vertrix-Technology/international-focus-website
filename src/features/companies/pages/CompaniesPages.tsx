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
import { Container } from "../../../shared/layout/Container";
import { Section } from "../../../shared/layout/Section";
import { SiteLayout } from "../../../shared/layout/SiteLayout";

const companies = [
  {
    number: "01",
    name: "Oblivion Technologies",
    category: "Electronics & embedded engineering",
    description:
      "Working across electronics, embedded systems and connected technologies to turn technical concepts into functional hardware and practical applications.",
    focus: [
      "Electronics engineering",
      "Embedded systems",
      "Internet of Things (IoT)",
      "Hardware development",
      "Firmware development",
      "Prototyping",
    ],
    to: "/companies/oblivion-technologies",
    icon: CircuitBoard,
    accent: "teal",
  },
  {
    number: "02",
    name: "Altair Unmanned Technologies",
    category: "Unmanned aviation",
    description:
      "Developing unmanned aerial capabilities through drone building, UAV engineering, flight testing, maintenance and pilot training.",
    focus: [
      "UAV engineering",
      "Drone development and manufacturing",
      "Pilot training",
      "Aircraft maintenance",
      "Flight testing",
    ],
    to: "/companies/altair-unmanned-technologies",
    icon: Plane,
    accent: "orange",
  },
];

function CompaniesHero() {
  return (
    <section className="bg-[#f5f7f6]">
      <Container className="grid min-h-[470px] items-center gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
        <div className="max-w-3xl">
          <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            <span className="h-px w-9 bg-brand-orange" />
            The International Focus network
          </p>

          <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-charcoal sm:text-6xl lg:text-7xl">
            Independent expertise.{" "}
            <span className="text-brand-teal">Shared vision.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            Different engineering disciplines, distinct capabilities and
            independent operations, connected by a common commitment to
            practical innovation.
          </p>
        </div>

        <div className="relative hidden min-h-[300px] items-center justify-center lg:flex">
          <div className="absolute inset-5 border border-[#d9e0dc]" />
          <div className="absolute inset-12 border border-dashed border-[#cbd5d0]" />

          <div className="relative grid w-full max-w-[340px] grid-cols-2 gap-px bg-[#d9e0dc] p-px">
            <div className="flex aspect-square flex-col justify-between bg-white p-6">
              <CircuitBoard
                size={29}
                strokeWidth={1.4}
                className="text-brand-teal"
              />
              <span className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                Electronics
              </span>
            </div>

            <div className="flex aspect-square flex-col justify-between bg-charcoal p-6 text-white">
              <Plane
                size={29}
                strokeWidth={1.4}
                className="text-brand-orange"
              />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Aviation
              </span>
            </div>
          </div>

          <span className="absolute bottom-0 right-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
            Two areas of expertise
          </span>
        </div>
      </Container>
    </section>
  );
}

function CompanyIntroduction() {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            A connected direction
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] text-charcoal sm:text-4xl">
            Different challenges. Specialised thinking.
          </h2>
        </div>

        <div className="space-y-5 text-base leading-8 text-gray-600">
          <p>
            International Focus brings together independent companies with
            distinct areas of engineering expertise. Each company manages its
            own operations and focuses on its respective field.
          </p>

          <p>
            This shared identity reflects a wider interest in applying
            engineering knowledge to practical challenges, from electronic
            systems and connected devices to unmanned aircraft.
          </p>
        </div>
      </div>
    </Section>
  );
}

function CompanyDirectory() {
  return (
    <Section id="company-directory" className="scroll-mt-20 bg-[#f5f7f6]">
      <div className="mb-14 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
          Explore the companies
        </p>

        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-charcoal sm:text-4xl">
          Two disciplines. Distinct capabilities.
        </h2>

        <p className="mt-5 leading-8 text-gray-600">
          Explore each company to understand its focus, engineering areas and
          specialist work.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {companies.map((company) => {
          const Icon = company.icon;
          const isAltair = company.accent === "orange";

          return (
            <article
              key={company.number}
              className={`flex min-h-[570px] flex-col p-8 sm:p-10 ${
                isAltair
                  ? "bg-charcoal text-white"
                  : "border border-[#e0e5e2] bg-white text-charcoal"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-semibold tracking-[0.18em] ${
                    isAltair ? "text-white/40" : "text-gray-400"
                  }`}
                >
                  COMPANY / {company.number}
                </span>

                <div
                  className={`flex h-12 w-12 items-center justify-center ${
                    isAltair
                      ? "bg-white/10 text-brand-orange"
                      : "bg-[#eaf5f4] text-brand-teal"
                  }`}
                >
                  <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                </div>
              </div>

              <p
                className={`mt-12 text-[10px] font-bold uppercase tracking-[0.2em] ${
                  isAltair ? "text-brand-orange" : "text-brand-teal"
                }`}
              >
                {company.category}
              </p>

              <h3 className="mt-4 max-w-md text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                {company.name}
              </h3>

              <p
                className={`mt-5 max-w-lg leading-7 ${
                  isAltair ? "text-white/65" : "text-gray-600"
                }`}
              >
                {company.description}
              </p>

              <div
                className={`mt-8 border-t pt-6 ${
                  isAltair ? "border-white/15" : "border-gray-200"
                }`}
              >
                <p
                  className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                    isAltair ? "text-white/45" : "text-gray-400"
                  }`}
                >
                  Areas of focus
                </p>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {company.focus.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-3 text-sm ${
                        isAltair ? "text-white/75" : "text-gray-700"
                      }`}
                    >
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          isAltair ? "bg-brand-orange" : "bg-brand-teal"
                        }`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-9">
                <Link
                  to={company.to}
                  className={`group inline-flex min-h-12 items-center gap-4 text-sm font-semibold ${
                    isAltair
                      ? "text-white hover:text-brand-orange"
                      : "text-brand-teal hover:text-[#006d76]"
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
            </article>
          );
        })}
      </div>

      <p className="mt-7 text-sm leading-6 text-gray-500">
        The companies operate independently, with their own areas of
        responsibility and expertise.
      </p>
    </Section>
  );
}

function CompaniesClosing() {
  return (
    <section className="bg-brand-teal text-white">
      <Container className="flex flex-col gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
            Shared purpose
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
            Engineering with purpose. Progress through application.
          </h2>
        </div>

        <Link
          to="/contact"
          className="inline-flex min-h-14 w-fit items-center gap-5 border border-white/60 px-6 text-sm font-semibold transition-colors hover:bg-white hover:text-brand-teal"
        >
          Start a conversation
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Container>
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
    headline: "Engineering the systems behind intelligent technology.",
    introduction:
      "Oblivion Technologies works across electronics and embedded engineering, bringing together hardware, firmware and connected technologies to support practical applications.",
    description:
      "Its areas of focus span the development of electronic systems, embedded solutions and prototypes. The work connects the physical and digital sides of engineering, from circuit-level thinking to the behaviour of complete systems.",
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
      "From electronic concepts to working prototypes, the focus is on making engineering practical.",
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

function ProfileHero({
  profile,
  isAltair,
}: {
  profile: (typeof profiles)[ProfileKey];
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
      <Container className="grid min-h-[570px] items-center gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
        <div>
          <Link
            to="/companies"
            className={`mb-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
              isAltair
                ? "text-white/55 hover:text-brand-orange"
                : "text-gray-500 hover:text-brand-teal"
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

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            {profile.headline}
          </h1>

          <p
            className={`mt-8 max-w-xl text-base leading-8 sm:text-lg ${
              isAltair ? "text-white/65" : "text-gray-600"
            }`}
          >
            {profile.introduction}
          </p>
        </div>

        <div
          className={`relative hidden min-h-[350px] items-center justify-center lg:flex ${
            isAltair ? "border border-white/10" : "border border-[#dce3df]"
          }`}
        >
          <div
            className={`absolute inset-8 border ${
              isAltair ? "border-white/10" : "border-[#dce3df]"
            }`}
          />

          <div
            className={`relative flex h-56 w-56 items-center justify-center ${
              isAltair
                ? "bg-[#222c34] text-brand-orange"
                : "bg-white text-brand-teal"
            }`}
          >
            {isAltair ? (
              <Plane size={100} strokeWidth={0.9} aria-hidden="true" />
            ) : (
              <CircuitBoard
                size={100}
                strokeWidth={0.9}
                aria-hidden="true"
              />
            )}
          </div>

          <span
            className={`absolute bottom-5 left-6 text-[10px] font-semibold uppercase tracking-[0.2em] ${
              isAltair ? "text-white/40" : "text-gray-400"
            }`}
          >
            {isAltair ? "Unmanned aviation" : "Electronics engineering"}
          </span>

          <span
            className={`absolute right-6 top-6 h-2 w-2 ${
              isAltair ? "bg-brand-orange" : "bg-brand-teal"
            }`}
          />
        </div>
      </Container>
    </section>
  );
}

function ProfileCapabilities({
  profile,
  isAltair,
}: {
  profile: (typeof profiles)[ProfileKey];
  isAltair: boolean;
}) {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Areas of expertise
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] text-charcoal sm:text-4xl">
            Specialist knowledge. Practical engineering.
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            {profile.description}
          </p>
        </div>

        <div className="grid gap-x-8 sm:grid-cols-2">
          {profile.capabilities.map((capability, index) => {
            const Icon = capability.icon;

            return (
              <article
                key={capability.title}
                className="border-t border-gray-200 py-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-gray-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    className={
                      isAltair ? "text-[#c8792d]" : "text-brand-teal"
                    }
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-lg font-semibold text-charcoal">
                  {capability.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {capability.description}
                </p>
              </article>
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
  profile: (typeof profiles)[ProfileKey];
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
      <Container className="py-20 sm:py-24 lg:py-28">
        <p
          className={`text-xs font-bold uppercase tracking-[0.2em] ${
            isAltair ? "text-brand-orange" : "text-brand-teal"
          }`}
        >
          {profile.name}
        </p>

        <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
            {profile.closing}
          </h2>

          <Link
            to="/companies"
            className={`inline-flex w-fit items-center gap-3 text-sm font-semibold ${
              isAltair
                ? "text-white hover:text-brand-orange"
                : "text-brand-teal hover:text-[#006d76]"
            }`}
          >
            Explore the other company
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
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
