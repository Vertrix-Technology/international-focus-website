import {
  ArrowDownRight,
  ArrowUpRight,
  Cpu,
  GraduationCap,
  Handshake,
  Lightbulb,
  Plane,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { Reveal } from "../../../shared/components/Reveal";
import { SITE_IMAGES } from "../../../shared/assets/site-images";

const STORE_URL = "https://store-internationalfocus.mooo.com/";

const peopleDevelopmentActivities = [
  {
    number: "01",
    title: "Mentorship sessions",
    description:
      "Guidance and shared experience to help students and emerging engineers develop their thinking and direction.",
  },
  {
    number: "02",
    title: "Student training",
    description:
      "Opportunities to strengthen technical understanding through focused learning and practical experience.",
  },
  {
    number: "03",
    title: "Internships",
    description:
      "Exposure to professional environments and the practical demands of engineering work.",
  },
  {
    number: "04",
    title: "Engineering workshops",
    description:
      "Hands-on exploration of engineering concepts, tools and methods.",
  },
  {
    number: "05",
    title: "Project collaborations",
    description:
      "Working together to explore ideas, solve technical challenges and develop practical capability.",
  },
  {
    number: "06",
    title: "Practical demonstrations",
    description:
      "Making technical ideas easier to understand through demonstration and application.",
  },
  {
    number: "07",
    title: "Support for student-led projects",
    description:
      "Encouraging students to take ideas forward through guidance and practical engineering support.",
  },
];

const values = [
  {
    title: "Integrity",
    description: "Acting with honesty, transparency and sound ethical standards.",
    icon: ShieldCheck,
  },
  {
    title: "Innovation",
    description: "Exploring better ideas and developing effective solutions.",
    icon: Lightbulb,
  },
  {
    title: "Excellence",
    description: "Taking pride in quality, consistency and meaningful value.",
    icon: Sparkles,
  },
  {
    title: "Impact",
    description: "Focusing on real problems and lasting positive outcomes.",
    icon: Target,
  },
  {
    title: "Collaboration",
    description: "Building progress through teamwork and open communication.",
    icon: Handshake,
  },
  {
    title: "Accountability",
    description: "Taking ownership of commitments, decisions and results.",
    icon: ShieldCheck,
  },
  {
    title: "Respect",
    description: "Valuing people, perspectives and ideas with fairness.",
    icon: Handshake,
  },
];

const ecosystemAreas = [
  {
    number: "01",
    title: "Learning and development",
    description:
      "Robotics learning, online courses and practical guidance for students and innovators.",
  },
  {
    number: "02",
    title: "Hardware and products",
    description:
      "Access to electronics hardware and the development of technology products.",
  },
  {
    number: "03",
    title: "Engineering support",
    description:
      "Technical consultancy and support for engineering projects.",
  },
  {
    number: "04",
    title: "Practical application",
    description:
      "Encouraging ideas to move beyond theory into useful applications.",
  },
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="mx-auto grid min-h-[680px] w-full max-w-site items-center gap-12 px-[var(--if-page-gutter)] pb-20 pt-16 lg:min-h-[760px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:py-20">
        <div className="relative z-10 max-w-2xl">
          <Reveal>
            <p className="if-technical mb-7 flex items-center gap-3 text-brand-teal">
              <span className="h-px w-9 bg-brand-orange" />
              INTERNATIONAL FOCUS
              <span className="text-muted">/ ENGINEERING & INNOVATION</span>
            </p>
          </Reveal>

          <Reveal delayMs={90}>
            <h1 className="if-display max-w-[760px] text-[clamp(3.15rem,6.2vw,5.4rem)] leading-[0.99] tracking-[-0.055em] text-charcoal">
              Engineering ideas into{" "}
              <span className="text-brand-teal">real-world impact.</span>
            </h1>
          </Reveal>

          <Reveal delayMs={170}>
            <p className="mt-8 max-w-xl text-base leading-8 text-body sm:text-lg">
              We connect people, knowledge and independent engineering
              expertise to help turn curiosity into practical capability and
              meaningful solutions.
            </p>
          </Reveal>

          <Reveal delayMs={250}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#companies"
                className="group inline-flex min-h-14 items-center justify-between gap-8 bg-brand-teal px-6 py-4 text-sm font-semibold !text-white transition-colors duration-200 hover:bg-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
              >
                Explore our companies
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#our-story"
                className="group inline-flex min-h-14 items-center gap-3 px-2 py-4 text-sm font-semibold text-charcoal transition-colors hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
              >
                Discover our story
                <ArrowDownRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={330}>
            <div className="mt-16 flex items-center gap-5 border-t border-border-subtle pt-5">
              <span className="if-technical text-muted">OUR APPROACH</span>
              <span className="h-px w-10 bg-brand-orange" />
              <span className="text-sm text-body">
                Engineering Ideas Into Real-World Impact
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal direction="right" delayMs={160}>
          <div className="relative mx-auto w-full max-w-[660px] lg:ml-auto">
            <div className="absolute -right-3 -top-3 z-10 hidden h-24 w-24 border-r border-t border-brand-orange sm:block" />

            <div className="relative aspect-[4/4.5] overflow-hidden bg-charcoal sm:aspect-[5/4.5]">
              <img
                src={SITE_IMAGES.homeHero.src}
                alt={SITE_IMAGES.homeHero.alt}
                width="2400"
                height="2660"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-6 p-5 text-white sm:p-7">
                <div>
                  <p className="if-technical text-white/75">
                    KNOWLEDGE INTO PRACTICE
                  </p>
                  <p className="mt-2 max-w-xs text-lg font-medium leading-snug sm:text-xl">
                    Practical engineering and innovation.
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/60">
                  <ArrowDownRight size={20} aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="absolute -bottom-3 -left-3 h-16 w-16 border-b border-l border-brand-teal sm:-bottom-4 sm:-left-4 sm:h-24 sm:w-24" />
            <p className="if-technical mt-5 text-right text-muted">
              ENGINEERING / INNOVATION
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function GroupIntroduction() {
  return (
    <section className="bg-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto grid w-full max-w-site gap-12 px-[var(--if-page-gutter)] lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <p className="if-technical flex items-center gap-3 text-brand-teal">
            <span className="h-px w-8 bg-brand-orange" />
            A SHARED IDENTITY
          </p>
          <h2 className="if-display mt-6 max-w-sm text-4xl leading-[1.08] tracking-[-0.04em] text-charcoal sm:text-5xl">
            Independent businesses. Shared identity.
          </h2>
        </Reveal>

        <Reveal className="lg:col-span-7 lg:col-start-6" delayMs={120}>
          <p className="max-w-3xl text-xl leading-relaxed text-charcoal sm:text-2xl sm:leading-relaxed">
            International Focus brings together independent businesses
            connected by an interest in engineering, innovation and practical
            problem-solving.
          </p>
          <p className="mt-7 max-w-2xl text-base leading-8 text-body">
            Each business has its own specialist focus, responsibilities and
            operations. Together, they contribute to a wider identity shaped
            by curiosity, technical thinking and the belief that knowledge
            becomes more valuable when it is put into practice.
          </p>

          <a
            href="/companies"
            className="group mt-8 inline-flex items-center gap-3 border-b border-brand-teal pb-2 text-sm font-semibold text-brand-teal transition-colors hover:border-brand-orange hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
          >
            Get to know the businesses
            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function OriginStory() {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-charcoal py-24 text-white sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[34%] border-l border-white/10 lg:block" />
      <div className="pointer-events-none absolute right-[11%] top-0 hidden h-40 w-px bg-brand-orange/80 lg:block" />

      <div className="relative mx-auto grid w-full max-w-site gap-14 px-[var(--if-page-gutter)] lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <p className="if-technical flex items-center gap-3 text-brand-aqua">
            <span className="h-px w-8 bg-brand-orange" />
            WHERE IT BEGAN
          </p>
          <p className="if-display mt-8 text-6xl leading-none tracking-[-0.06em] text-white sm:text-7xl">
            01<span className="text-brand-orange">.</span>
          </p>
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
            A continuing commitment to connect academic learning with
            practical engineering.
          </p>
        </Reveal>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal delayMs={100}>
            <h2 className="if-display max-w-3xl text-4xl leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.5rem]">
              The idea was simple: learning should lead to making.
            </h2>
          </Reveal>

          <Reveal delayMs={180}>
            <div className="mt-9 max-w-2xl space-y-6 text-base leading-8 text-white/70">
              <p>
                International Focus began with a shared ambition among
                graduate engineers in Ghana: to help bridge the gap between
                what people learn academically and what they can build, test
                and apply in practice.
              </p>
              <p>
                The early effort involved supporting students and emerging
                innovators, particularly those approaching the end of their
                academic journey. This included practical guidance in
                electronics project development, circuit design, simulation,
                embedded systems, robotics, automation, programming and
                prototype development.
              </p>
              <p className="text-white">
                That founding motivation continues to inform the work today:
                connecting knowledge with practical application and helping
                people develop the confidence and capability to take on real
                engineering challenges.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={260}>
            <div className="mt-12 border-t border-white/15 pt-6">
              <span className="if-technical text-sm text-white/80">
                Engineering Ideas Into Real-World Impact
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function PeopleDevelopmentSection() {
  return (
    <section className="overflow-hidden bg-paper py-24 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-site px-[var(--if-page-gutter)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="if-technical flex items-center gap-3 text-brand-teal">
              <span className="h-px w-8 bg-brand-orange" />
              PEOPLE DEVELOPMENT
            </p>
            <h2 className="if-display mt-6 max-w-3xl text-4xl leading-[1.06] tracking-[-0.045em] text-charcoal sm:text-5xl lg:text-6xl">
              Engineering grows when people get the chance to practise.
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delayMs={120}>
            <p className="text-base leading-8 text-body">
              Supporting students, young engineers and emerging innovators
              means making room for guidance, collaboration and hands-on
              experience, not just theory.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="aspect-[3/2] overflow-hidden bg-white">
                <img
                  src={SITE_IMAGES.peopleDevelopment.handsOnEngineering.src}
                  alt={SITE_IMAGES.peopleDevelopment.handsOnEngineering.alt}
                  width="1800"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="if-technical mt-4 text-muted">
                PRACTICAL LEARNING
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delayMs={100}>
              <div className="flex items-start gap-4 border-b border-border-subtle pb-7">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-teal text-white">
                  <GraduationCap size={23} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="if-display text-2xl leading-tight text-charcoal sm:text-3xl">
                    Learning through participation.
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-body">
                    We support development through a range of activities that
                    bring people closer to engineering ideas, tools and
                    practice.
                  </p>
                </div>
              </div>
            </Reveal>

            <ol className="mt-2">
              {peopleDevelopmentActivities.map((activity, index) => (
                <li
                  key={activity.number}
                  className="group grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border-subtle py-5 sm:grid-cols-[3rem_1fr] sm:gap-5"
                >
                  <span className="if-technical pt-1 text-brand-teal">
                    {activity.number}
                  </span>
                  <div className="grid gap-2 sm:grid-cols-[minmax(10rem,0.8fr)_1.2fr] sm:gap-6">
                    <h3 className="text-base font-semibold text-charcoal transition-colors group-hover:text-brand-teal">
                      {activity.title}
                    </h3>
                    <p className="text-sm leading-6 text-body">
                      {activity.description}
                    </p>
                  </div>
                  {index === peopleDevelopmentActivities.length - 1 ? null : (
                    <span className="sr-only"> </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CompaniesSection() {
  return (
    <section id="companies" className="bg-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-site px-[var(--if-page-gutter)]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="if-technical flex items-center gap-3 text-brand-teal">
              <span className="h-px w-8 bg-brand-orange" />
              ENGINEERING EXPERTISE
            </p>
            <h2 className="if-display mt-6 max-w-3xl text-4xl leading-[1.06] tracking-[-0.045em] text-charcoal sm:text-5xl lg:text-6xl">
              Two independent engineering businesses.
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delayMs={120}>
            <p className="text-base leading-8 text-body">
              Two independent businesses bring different engineering
              disciplines to the wider International Focus identity.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-6">
          <Reveal>
            <article className="group flex h-full flex-col bg-paper">
              <div className="relative aspect-[3/2] overflow-hidden bg-charcoal">
                <img
                  src={SITE_IMAGES.oblivion.src}
                  alt={SITE_IMAGES.oblivion.alt}
                  width="1800"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
                <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center bg-brand-teal text-white">
                  <Cpu size={23} aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <p className="if-technical text-brand-teal">
                  ELECTRONICS & EMBEDDED ENGINEERING
                </p>
                <h3 className="if-display mt-4 text-3xl leading-tight tracking-[-0.035em] text-charcoal sm:text-4xl">
                  Oblivion Technologies
                </h3>
                <p className="mt-5 max-w-xl text-base leading-7 text-body">
                  Connecting electronics, embedded systems, hardware,
                  firmware and connected technologies to practical
                  applications.
                </p>

                <ul className="mt-7 grid gap-3 border-t border-border-subtle pt-6 sm:grid-cols-2">
                  {[
                    "Electronics engineering",
                    "Embedded systems",
                    "IoT and connected technologies",
                    "Hardware development",
                    "Firmware development",
                    "Prototyping",
                  ].map((capability) => (
                    <li
                      key={capability}
                      className="flex items-start gap-3 text-sm text-charcoal"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-orange" />
                      {capability}
                    </li>
                  ))}
                </ul>

                <a
                  href="/companies/oblivion-technologies"
                  className="group/link mt-9 inline-flex min-h-12 items-center justify-between gap-4 border-t border-border-subtle pt-5 text-sm font-semibold text-brand-teal transition-colors hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                >
                  Explore Oblivion Technologies
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delayMs={130}>
            <article className="group flex h-full flex-col bg-charcoal text-white">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#172126]">
                <img
                  src={SITE_IMAGES.altair.src}
                  alt={SITE_IMAGES.altair.alt}
                  width="1800"
                  height="2700"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
                <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center bg-brand-orange text-charcoal">
                  <Plane size={23} aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <p className="if-technical text-brand-aqua">
                  UAV ENGINEERING & UNMANNED AVIATION
                </p>
                <h3 className="if-display mt-4 text-3xl leading-tight tracking-[-0.035em] text-white sm:text-4xl">
                  Altair Unmanned Technologies
                </h3>
                <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
                  Focused on unmanned aviation, from drone development and
                  aircraft maintenance to flight testing and pilot training.
                </p>

                <ul className="mt-7 grid gap-3 border-t border-white/15 pt-6 sm:grid-cols-2">
                  {[
                    "UAV engineering",
                    "Drone development and manufacturing",
                    "Pilot training",
                    "Aircraft maintenance",
                    "Flight testing",
                  ].map((capability) => (
                    <li
                      key={capability}
                      className="flex items-start gap-3 text-sm text-white/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-orange" />
                      {capability}
                    </li>
                  ))}
                </ul>

                <p className="mt-7 border-l-2 border-brand-orange py-1 pl-4 text-sm leading-6 text-white/80">
                  “We build drones. Then we teach Africa to fly them.”
                  <span className="mt-2 block text-xs text-white/55">
                    The people who design and flight-test the aircraft are
                    the ones who teach on them.
                  </span>
                </p>

                <a
                  href="/companies/altair-unmanned-technologies"
                  className="group/link mt-9 inline-flex min-h-12 items-center justify-between gap-4 border-t border-white/15 pt-5 text-sm font-semibold text-brand-aqua transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                >
                  Explore Altair Unmanned Technologies
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delayMs={100}>
          <p className="mt-9 max-w-3xl text-sm leading-7 text-muted">
            Each business operates independently, with its own specialist
            responsibilities and expertise. International Focus is the shared
            identity that connects them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function PhilosophySection() {
  return (
    <section className="bg-paper py-24 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-site px-[var(--if-page-gutter)]">
        <Reveal>
          <p className="if-technical flex items-center gap-3 text-brand-teal">
            <span className="h-px w-8 bg-brand-orange" />
            WHAT GUIDES US
          </p>
          <h2 className="if-display mt-6 max-w-2xl text-4xl leading-[1.06] tracking-[-0.045em] text-charcoal sm:text-5xl lg:text-6xl">
            Our vision, mission and values.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <article className="h-full border-t-2 border-brand-teal pt-6">
              <p className="if-technical text-brand-teal">OUR VISION</p>
              <p className="if-display mt-5 max-w-xl text-2xl leading-snug text-charcoal sm:text-3xl">
                To be a world-class organization and a catalyst for effective
                innovation, engineering solutions, and positive impact in the
                society and beyond.
              </p>
            </article>
          </Reveal>

          <Reveal delayMs={120}>
            <article className="h-full border-t-2 border-brand-orange pt-6">
              <p className="if-technical text-brand-teal">OUR MISSION</p>
              <p className="if-display mt-5 max-w-xl text-2xl leading-snug text-charcoal sm:text-3xl">
                To engineer innovative solutions and deliver exceptional
                services that solve real-world problems, drive progress, and
                create lasting impact in the communities we serve.
              </p>
            </article>
          </Reveal>
        </div>

        <div className="mt-20 border-t border-border-subtle pt-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="if-technical text-brand-teal">OUR VALUES</p>
                <h3 className="if-display mt-4 text-3xl tracking-[-0.035em] text-charcoal sm:text-4xl">
                  Our values.
                </h3>
              </div>
              <p className="max-w-md text-sm leading-7 text-body">
                The standards that shape how we think, work with others and
                approach the challenges in front of us.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal key={value.title} delayMs={index * 45}>
                  <article className="border-t border-border-subtle py-6">
                    <div className="flex items-center justify-between gap-4">
                      <span className="if-technical text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon
                        size={19}
                        aria-hidden="true"
                        className="text-brand-teal"
                      />
                    </div>
                    <h4 className="mt-5 text-lg font-semibold text-charcoal">
                      {value.title}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-body">
                      {value.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EcosystemSection() {
  return (
    <section className="bg-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto grid w-full max-w-site gap-14 px-[var(--if-page-gutter)] lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="if-technical flex items-center gap-3 text-brand-teal">
              <span className="h-px w-8 bg-brand-orange" />
              KNOWLEDGE IN APPLICATION
            </p>
            <h2 className="if-display mt-6 max-w-xl text-4xl leading-[1.06] tracking-[-0.045em] text-charcoal sm:text-5xl">
              Ideas grow when knowledge is put to work.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-body">
              Engineering is more than understanding how something works.
              It is also about experimenting, developing practical skills and
              finding thoughtful ways to apply knowledge to real needs.
            </p>
            <p className="mt-5 max-w-lg text-base leading-8 text-body">
              This wider outlook connects learning, access to tools and
              engineering support with the possibility of turning ideas into
              useful applications.
            </p>
          </Reveal>

          <Reveal delayMs={130}>
            <div className="mt-10 flex items-center gap-4 border-t border-border-subtle pt-6">
              <span className="flex h-11 w-11 items-center justify-center bg-brand-teal text-white">
                <Lightbulb size={21} aria-hidden="true" />
              </span>
              <p className="max-w-xs text-sm font-medium leading-6 text-charcoal">
                From curiosity and learning to experimentation and application.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delayMs={100}>
            <p className="if-technical mb-5 text-muted">
              AREAS OF INTEREST
            </p>
          </Reveal>

          <div className="border-t border-border-subtle">
            {ecosystemAreas.map((area, index) => (
              <Reveal key={area.number} delayMs={index * 65}>
                <article className="grid grid-cols-[2.5rem_1fr] gap-5 border-b border-border-subtle py-7 sm:grid-cols-[3.5rem_1fr] sm:gap-7">
                  <span className="if-technical pt-1 text-brand-teal">
                    {area.number}
                  </span>
                  <div>
                    <h3 className="if-display text-2xl leading-tight text-charcoal sm:text-3xl">
                      {area.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-sm leading-7 text-body">
                      {area.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StoreSection() {
  return (
    <section className="overflow-hidden bg-[#e9eee9] py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-site gap-10 px-[var(--if-page-gutter)] lg:grid-cols-12 lg:items-center lg:gap-8">
        <Reveal className="lg:col-span-7">
          <p className="if-technical flex items-center gap-3 text-brand-teal">
            <span className="h-px w-8 bg-brand-orange" />
            THE INTERNATIONAL FOCUS STORE
          </p>
          <h2 className="if-display mt-6 max-w-2xl text-4xl leading-[1.06] tracking-[-0.045em] text-charcoal sm:text-5xl lg:text-6xl">
            Explore the separate online store.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-body">
            The corporate website introduces the people, purpose and
            engineering expertise behind International Focus. For the
            separate shopping experience, visit the online store.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-4 lg:col-start-9" delayMs={120}>
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit the International Focus online store (opens in a new tab)"
            className="group flex min-h-24 items-center justify-between gap-6 border border-charcoal/20 bg-white p-6 text-charcoal transition-colors duration-200 hover:border-brand-teal hover:bg-brand-teal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange sm:p-8"
          >
            <span>
              <span className="if-technical block text-muted transition-colors group-hover:text-white/70">
                SEPARATE DESTINATION
              </span>
              <span className="mt-3 block text-lg font-semibold">
                Visit Store
              </span>
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-current transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
              <ArrowUpRight size={21} aria-hidden="true" />
            </span>
          </a>
          <p className="mt-4 text-xs leading-5 text-muted">
            Opens the International Focus store in a new tab.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function HomeCallToAction() {
  return (
    <section className="relative overflow-hidden bg-brand-teal py-24 text-white sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10 sm:h-[28rem] sm:w-[28rem]" />
      <div className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full border border-white/10 sm:h-96 sm:w-96" />

      <div className="relative mx-auto grid w-full max-w-site gap-10 px-[var(--if-page-gutter)] lg:grid-cols-12 lg:items-end lg:gap-8">
        <Reveal className="lg:col-span-8">
          <p className="if-technical flex items-center gap-3 text-white/75">
            <span className="h-px w-8 bg-brand-orange" />
            START A CONVERSATION
          </p>
          <h2 className="if-display mt-6 max-w-4xl text-4xl leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl lg:text-7xl">
            Let&apos;s build something meaningful.
          </h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
            Have an idea, a project or an opportunity to explore? We welcome
            conversations around engineering, learning and practical
            collaboration.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-3 lg:col-start-10" delayMs={140}>
          <a
            href="/contact"
            className="group inline-flex min-h-14 w-full items-center justify-between gap-5 border border-white/70 px-6 py-4 text-sm font-semibold !text-white transition-colors duration-200 hover:border-white hover:bg-white hover:!text-brand-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange focus-visible:!text-brand-teal"
          >
            <span className="!text-white group-hover:!text-brand-teal group-focus-visible:!text-brand-teal">
              Get in touch
            </span>
            <ArrowUpRight
              size={19}
              aria-hidden="true"
              className="!text-white transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:!text-brand-teal group-focus-visible:!text-brand-teal"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}