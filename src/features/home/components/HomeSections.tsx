import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Lightbulb,
  Target,
  Handshake,
  ShieldCheck,
  Sparkles,
  Plane,
} from "lucide-react";
import { Container } from "../../../shared/layout/Container";
import { Section } from "../../../shared/layout/Section";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8f6]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] border-l border-[#e5e7eb] lg:block"
      />
      <Container className="relative grid min-h-[680px] items-center gap-14 py-20 sm:py-24 lg:min-h-[720px] lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:py-28">
        <div className="relative z-10 max-w-4xl">
          <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
            <span className="h-px w-8 bg-brand-orange" />
            Independent expertise. Shared vision.
          </p>

          <h1 className="max-w-4xl text-[clamp(3.25rem,7.2vw,6.75rem)] leading-[0.98] font-semibold tracking-[-0.065em] text-charcoal">
            Engineering ideas into{" "}
            <span className="text-brand-teal">real-world impact.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-neutral-600 sm:text-lg">
            International Focus brings together independent technology and
            engineering companies united by a shared vision for innovation,
            practical solutions and meaningful impact.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#companies"
              className="group inline-flex min-h-14 items-center gap-4 bg-brand-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-[#006d76]"
            >
              Explore our companies
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#our-story"
              className="inline-flex min-h-14 items-center gap-3 px-3 text-sm font-semibold text-charcoal transition-colors hover:text-brand-teal"
            >
              Discover our story
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative hidden min-h-[430px] items-center justify-center lg:flex">
          <div
            aria-hidden="true"
            className="absolute inset-8 border border-[#dce2df]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-16 border border-dashed border-[#d2d9d5]"
          />
          <div className="relative flex aspect-square w-[min(100%,340px)] items-center justify-center bg-charcoal p-12">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            <img
              src="/international-focus-logo.png"
              alt=""
              width="180"
              height="175"
              className="relative z-10 w-36 object-contain sm:w-44"
            />
            <span className="absolute bottom-7 left-7 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/65">
              Engineering ideas into impact
            </span>
            <span className="absolute right-7 top-7 h-2 w-2 rounded-full bg-brand-orange" />
          </div>
          <span className="absolute bottom-2 left-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Technology  Engineering  Innovation
          </span>
        </div>
      </Container>

      <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-brand-teal" />
      <div className="absolute bottom-0 left-1/3 h-1 w-1/6 bg-brand-orange" />
    </section>
  );
}

export function GroupIntroduction() {
  return (
    <Section className="bg-white" containerClassName="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
          Who we are
        </p>
        <h2 className="max-w-xl text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-charcoal sm:text-5xl">
          A shared vision. Different fields of expertise.
        </h2>
      </div>

      <div className="lg:col-span-7 lg:pt-10">
        <p className="text-lg leading-8 text-neutral-700">
          International Focus is a shared identity connecting independent
          companies working across technology and engineering. Each company
          manages its own operations and brings a distinct area of expertise
          to a wider commitment to practical innovation.
        </p>
        <p className="mt-6 max-w-2xl leading-8 text-neutral-600">
          From electronics and embedded systems to unmanned aviation, our
          collective outlook is grounded in a simple belief: ideas matter most
          when they can be applied to solve real problems.
        </p>
        <a
          href="#our-story"
          className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-brand-teal transition-colors hover:text-[#006d76]"
        >
          Get to know us
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}

export function OriginStory() {
  return (
    <section id="our-story" className="scroll-mt-20 bg-charcoal text-white">
      <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-32">
        <div className="lg:col-span-5">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#48c0c4]">
            Where it began
          </p>
          <h2 className="max-w-lg text-4xl leading-[1.08] font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            From knowledge to application.
          </h2>
        </div>

        <div className="lg:col-span-7 lg:pt-12">
          <p className="text-xl leading-9 text-white/90 sm:text-2xl sm:leading-10">
            Engineering should not stop at understanding how something works.
            It should help us create something that works in the real world.
          </p>
          <p className="mt-7 leading-8 text-white/65">
            Established by graduate engineers in Ghana, International Focus
            grew from a desire to bridge academic knowledge and practical
            application. The original focus was to support students and
            innovators, particularly those approaching the end of their
            academic journeys, with guidance in electronics, programming,
            prototyping and engineering practice.
          </p>
          <p className="mt-5 leading-8 text-white/65">
            That same purpose continues to shape our outlook: encourage
            curiosity, develop useful capabilities and turn promising ideas
            into practical solutions.
          </p>
        </div>
      </Container>
    </section>
  );
}

const companies = [
  {
    number: "01",
    category: "Electronics & embedded systems",
    name: "Oblivion Technologies",
    description:
      "Engineering across electronics, embedded systems and connected technologies, with an emphasis on turning technical concepts into working hardware and practical applications.",
    capabilities: [
      "Electronics engineering",
      "Embedded systems & IoT",
      "Hardware and firmware development",
      "Prototyping",
    ],
    icon: Cpu,
    theme: "light",
  },
  {
    number: "02",
    category: "Unmanned aviation",
    name: "Altair Unmanned Technologies",
    description:
      "Focused on unmanned aerial systems, bringing together aircraft development, flight testing, technical maintenance and pilot training.",
    capabilities: [
      "UAV engineering and development",
      "Drone building and manufacturing",
      "Pilot training",
      "Maintenance and flight testing",
    ],
    icon: Plane,
    theme: "dark",
  },
];

export function CompaniesSection() {
  return (
    <Section id="companies" className="scroll-mt-20 bg-[#f7f8f6]">
      <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
            Our companies
          </p>
          <h2 className="max-w-3xl text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-charcoal sm:text-5xl">
            Independent expertise. Shared vision.
          </h2>
        </div>
        <p className="max-w-lg leading-8 text-neutral-600 lg:col-span-5 lg:justify-self-end">
          Different disciplines. Distinct capabilities. A common commitment
          to engineering solutions that make a difference.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {companies.map((company) => {
          const Icon = company.icon;
          const isDark = company.theme === "dark";

          return (
            <article
              key={company.number}
              className={`relative flex min-h-[510px] flex-col overflow-hidden p-8 sm:p-10 ${
                isDark ? "bg-charcoal text-white" : "border border-[#e1e5e2] bg-white text-charcoal"
              }`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`text-xs font-semibold tracking-[0.18em] ${
                    isDark ? "text-white/45" : "text-neutral-400"
                  }`}
                >
                  {company.number} / 02
                </span>
                <div
                  className={`flex h-12 w-12 items-center justify-center ${
                    isDark ? "bg-white/10 text-[#48c0c4]" : "bg-[#eaf5f4] text-brand-teal"
                  }`}
                >
                  <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                </div>
              </div>

              <p
                className={`mt-12 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  isDark ? "text-[#48c0c4]" : "text-brand-teal"
                }`}
              >
                {company.category}
              </p>
              <h3 className="mt-4 max-w-md text-3xl leading-tight font-semibold tracking-[-0.04em] sm:text-4xl">
                {company.name}
              </h3>
              <p
                className={`mt-5 max-w-lg leading-7 ${
                  isDark ? "text-white/65" : "text-neutral-600"
                }`}
              >
                {company.description}
              </p>

              <ul className="mt-8 grid gap-x-6 gap-y-3 border-t border-current/15 pt-7 sm:grid-cols-2">
                {company.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className={`flex items-start gap-3 text-sm ${
                      isDark ? "text-white/75" : "text-neutral-700"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                        isDark ? "bg-brand-orange" : "bg-brand-teal"
                      }`}
                    />
                    {capability}
                  </li>
                ))}
              </ul>

              {isDark && (
                <p className="mt-8 border-l-2 border-brand-orange pl-4 text-sm font-medium leading-6 text-white/85">
                  We build drones. Then we teach Africa to fly them.
                </p>
              )}
            </article>
          );
        })}
      </div>

      <p className="mt-7 text-sm leading-6 text-neutral-500">
        Each company operates independently and maintains its own areas of
        responsibility and expertise.
      </p>
    </Section>
  );
}

const values = [
  {
    name: "Integrity",
    description: "Acting with honesty, transparency and sound ethical standards.",
    icon: ShieldCheck,
  },
  {
    name: "Innovation",
    description: "Exploring better ideas and developing effective solutions.",
    icon: Lightbulb,
  },
  {
    name: "Excellence",
    description: "Taking pride in quality, consistency and meaningful value.",
    icon: Sparkles,
  },
  {
    name: "Impact",
    description: "Focusing on real problems and lasting positive outcomes.",
    icon: Target,
  },
  {
    name: "Collaboration",
    description: "Building progress through teamwork and open communication.",
    icon: Handshake,
  },
  {
    name: "Accountability",
    description: "Taking ownership of commitments, decisions and results.",
    icon: ShieldCheck,
  },
  {
    name: "Respect",
    description: "Valuing people, perspectives and ideas with fairness.",
    icon: Handshake,
  },
];

export function PhilosophySection() {
  return (
    <Section id="our-philosophy" className="scroll-mt-20 bg-white">
      <div className="mb-14 max-w-3xl">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
          What guides us
        </p>
        <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-charcoal sm:text-5xl">
          Purpose gives direction. Principles shape the work.
        </h2>
      </div>

      <div className="grid gap-5 border-y border-[#e5e7eb] py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal">
            Our vision
          </p>
          <p className="text-2xl leading-9 font-medium tracking-[-0.025em] text-charcoal sm:text-3xl sm:leading-10">
            To be a world-class organization and a catalyst for effective
            innovation, engineering solutions, and positive impact in the
            society and beyond.
          </p>
        </div>
        <div className="lg:border-l lg:border-[#e5e7eb] lg:pl-14">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal">
            Our mission
          </p>
          <p className="text-lg leading-8 text-neutral-700 sm:text-xl sm:leading-9">
            To engineer innovative solutions and deliver exceptional services
            that solve real-world problems, drive progress, and create lasting
            impact in the communities we serve.
          </p>
        </div>
      </div>

      <div className="mt-14">
        <h3 className="text-2xl font-semibold tracking-[-0.035em] text-charcoal">
          The values behind our work
        </h3>
        <div className="mt-8 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <article key={value.name} className="border-t border-[#e5e7eb] pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.15em] text-neutral-400">
                    0{index + 1}
                  </span>
                  <Icon
                    size={19}
                    strokeWidth={1.6}
                    className="text-brand-teal"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="mt-5 text-lg font-semibold text-charcoal">
                  {value.name}
                </h4>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export function EcosystemSection() {
  return (
    <section className="bg-[#f7f8f6]">
      <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-28">
        <div className="lg:col-span-5">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
            Beyond disciplines
          </p>
          <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-charcoal sm:text-5xl">
            Ideas grow when knowledge is put to work.
          </h2>
        </div>
        <div className="lg:col-span-7">
          <p className="text-lg leading-8 text-neutral-700">
            Our wider ecosystem reflects an interest in making engineering
            knowledge and practical tools more accessible.
          </p>
          <div className="mt-8 grid gap-0 border-y border-[#dfe4e1] sm:grid-cols-2">
            <div className="border-b border-[#dfe4e1] py-5 sm:border-r sm:pr-7">
              <p className="font-semibold text-charcoal">Learning & development</p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                Robotics learning, online courses and practical guidance for
                students and innovators.
              </p>
            </div>
            <div className="border-b border-[#dfe4e1] py-5 sm:pl-7">
              <p className="font-semibold text-charcoal">Hardware & products</p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                Access to electronics hardware and the development of
                technology products.
              </p>
            </div>
            <div className="py-5 sm:border-r sm:border-[#dfe4e1] sm:pr-7">
              <p className="font-semibold text-charcoal">Engineering support</p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                Technical consultancy and support for engineering projects.
              </p>
            </div>
            <div className="py-5 sm:pl-7">
              <p className="font-semibold text-charcoal">Practical application</p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                Encouraging ideas to move beyond theory into useful
                applications.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HomeCallToAction() {
  return (
    <section className="bg-brand-teal text-white">
      <Container className="flex flex-col gap-9 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between lg:py-28">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Start a conversation
          </p>
          <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Let's build something meaningful.
          </h2>
          <p className="mt-6 max-w-xl leading-8 text-white/80">
            Have an idea, a project or an opportunity to collaborate? We would
            be glad to hear from you.
          </p>
        </div>
        <a
          href="/contact"
          className="group inline-flex min-h-14 shrink-0 items-center justify-between gap-8 border border-white/50 px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-teal"
        >
          Get in touch
          <ArrowUpRight
            size={19}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </Container>
    </section>
  );
}

