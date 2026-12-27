import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Compass,
  GraduationCap,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Link } from "react-router";
import { SITE_IMAGES } from "../../../shared/assets/site-images";
import { Reveal } from "../../../shared/components/Reveal";
import { Container } from "../../../shared/layout/Container";

const peopleDevelopmentActivities = [
  "Mentorship sessions",
  "Student training",
  "Internships",
  "Engineering workshops",
  "Project collaborations",
  "Practical demonstrations",
  "Support for student-led projects",
];

const values = [
  {
    number: "01",
    title: "Integrity",
    description:
      "We act with honesty, transparency and strong ethical principles in our decisions and relationships.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Innovation",
    description:
      "We embrace creativity and continuous improvement to develop smart, effective and sustainable solutions.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Excellence",
    description:
      "We pursue high standards in our work, consistently aiming to exceed expectations and create value.",
    icon: Award,
  },
  {
    number: "04",
    title: "Impact",
    description:
      "We focus on solving real problems and contributing to meaningful, lasting change.",
    icon: Target,
  },
  {
    number: "05",
    title: "Collaboration",
    description:
      "We believe in teamwork, partnerships and open communication as foundations for progress.",
    icon: Handshake,
  },
  {
    number: "06",
    title: "Accountability",
    description:
      "We take ownership of our responsibilities, honour our commitments and stand behind our results.",
    icon: TrendingUp,
  },
  {
    number: "07",
    title: "Respect",
    description:
      "We value people, diverse perspectives and ideas, treating everyone with dignity and fairness.",
    icon: Users,
  },
];

function AboutHero() {
  return (
    <section className="overflow-hidden bg-paper">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:min-h-[660px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <Reveal className="relative z-10">
          <p className="if-eyebrow flex items-center gap-3">
            <span className="h-px w-9 bg-brand-orange" />
            About International Focus
          </p>

          <h1 className="if-display mt-7 max-w-3xl text-5xl leading-[1.04] tracking-[-0.055em] text-charcoal sm:text-6xl lg:text-[4.5rem]">
            Engineering begins when{" "}
            <span className="text-brand-teal">knowledge meets practice.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-body sm:text-lg sm:leading-9">
            International Focus connects people, ideas and independent
            engineering expertise around a shared belief: knowledge becomes
            more meaningful when it can be put to work.
          </p>

          <a
            href="#who-we-are"
            className="mt-10 inline-flex min-h-11 items-center gap-3 border-b border-brand-teal pb-2 text-sm font-semibold text-charcoal transition-colors hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
          >
            Discover our story
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal
          direction="left"
          className="relative mx-auto w-full max-w-xl lg:ml-auto"
        >
          <div className="relative">
            <div className="absolute -right-3 -top-3 h-24 w-24 border-r border-t border-brand-orange sm:-right-5 sm:-top-5 sm:h-32 sm:w-32" />
            <div className="absolute -bottom-3 -left-3 h-24 w-24 border-b border-l border-brand-teal/50 sm:-bottom-5 sm:-left-5 sm:h-32 sm:w-32" />
            <div className="relative aspect-[4/4.3] overflow-hidden bg-[#dfe6e2]">
              <img
                src={SITE_IMAGES.peopleDevelopment.handsOnEngineering.src}
                alt={SITE_IMAGES.peopleDevelopment.handsOnEngineering.alt}
                width="1200"
                height="1290"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                <span className="if-technical text-[10px] uppercase tracking-[0.2em] text-white/70">
                  Knowledge in practice
                </span>
                <p className="mt-2 max-w-xs text-xl font-medium leading-snug sm:text-2xl">
                  Building capability through hands-on engineering.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-8 right-5 hidden bg-white px-5 py-4 shadow-sm sm:block lg:-right-8">
            <span className="if-technical block text-[10px] uppercase tracking-[0.16em] text-muted">
              OUR APPROACH
            </span>
            <span className="mt-1 block text-sm font-semibold text-charcoal">
              Engineering Ideas Into Real-World Impact
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      className="scroll-mt-20 bg-white py-20 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <p className="if-eyebrow">01 / Who we are</p>
            <h2 className="if-display mt-6 max-w-lg text-4xl leading-[1.12] tracking-[-0.045em] text-charcoal sm:text-5xl">
              A shared identity across independent engineering businesses.
            </h2>
          </Reveal>

          <Reveal direction="left" className="lg:pt-2">
            <div className="max-w-2xl space-y-6 text-base leading-8 text-body sm:text-lg sm:leading-9">
              <p>
                International Focus is a shared identity connecting
                independently operating companies working across technology
                and engineering. Each brings its own expertise, operations
                and approach to solving problems.
              </p>
              <p>
                Our collective direction is shaped by a common commitment to
                innovation, practical engineering and solutions that respond
                to real needs.
              </p>
              <p>
                From electronics and embedded technologies to unmanned
                aviation, our areas of expertise reflect a belief that
                progress happens when knowledge is put into practice.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-4 border-t border-border-subtle pt-6">
              <span className="if-technical text-xs text-brand-teal">
                A shared identity
              </span>
              <span className="h-px flex-1 bg-border-subtle" />
              <span className="if-technical text-xs text-muted">
                Independent operations
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function OriginSection() {
  return (
    <section className="overflow-hidden bg-charcoal text-white">
      <Container className="py-20 sm:py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <Reveal>
            <p className="if-eyebrow text-brand-aqua">02 / Where it began</p>
            <h2 className="if-display mt-7 max-w-xl text-4xl leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              From academic learning to practical engineering.
            </h2>
            <div className="mt-9 h-1 w-16 bg-brand-orange" />
          </Reveal>

          <Reveal direction="left">
            <div className="space-y-6 text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
              <p>
                International Focus began with a shared ambition among
                graduate engineers in Ghana: to help bridge the gap between
                what students learn and what they can build, test and apply
                in the real world.
              </p>
              <p>
                The original motivation was to support students and emerging
                innovators, particularly those approaching the end of their
                academic journeys, with practical guidance in engineering
                and technology.
              </p>
              <p>
                This included electronics project development, circuit
                design, simulation, embedded systems, robotics, automation,
                programming and prototype development.
              </p>
              <p className="border-l-2 border-brand-orange pl-5 text-white">
                That practical, problem-solving mindset remains central to
                the direction of International Focus.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16 lg:mt-20">
          <figure className="relative grid overflow-hidden bg-white/5 md:grid-cols-[1.15fr_0.85fr]">
            <div className="aspect-[16/10] overflow-hidden md:aspect-auto">
              <img
                src={SITE_IMAGES.peopleDevelopment.electronicsPractice.src}
                alt={SITE_IMAGES.peopleDevelopment.electronicsPractice.alt}
                width="1200"
                height="750"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <span className="if-technical text-[10px] uppercase tracking-[0.2em] text-brand-aqua">
                The starting point
              </span>
              <p className="if-display mt-5 text-2xl leading-snug text-white sm:text-3xl">
                Learning should create the confidence to experiment, build
                and solve.
              </p>
              <span className="mt-8 h-px w-12 bg-brand-orange" />
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

function PeopleDevelopmentSection() {
  return (
    <section className="bg-paper py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <Reveal>
            <p className="if-eyebrow">03 / People and progress</p>
            <h2 className="if-display mt-6 max-w-lg text-4xl leading-[1.12] tracking-[-0.045em] text-charcoal sm:text-5xl">
              Engineering grows when people grow.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-body">
              Practical engineering is not only about what gets built. It is
              also about the people who gain the knowledge, confidence and
              experience to take ideas further.
            </p>
            <p className="mt-5 max-w-lg text-base leading-8 text-body">
              International Focus supports students, young engineers and
              emerging innovators through opportunities to learn, collaborate
              and engage with engineering in practice.
            </p>
            <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-brand-teal">
              <GraduationCap size={20} aria-hidden="true" />
              Learning through practical engagement
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="border-t border-border-subtle">
              {peopleDevelopmentActivities.map((activity, index) => (
                <div
                  key={activity}
                  className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-border-subtle py-5 sm:py-6"
                >
                  <span className="if-technical text-xs text-brand-teal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-medium text-charcoal sm:text-lg">
                    {activity}
                  </h3>
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-muted"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal className="mb-14 max-w-2xl">
          <p className="if-eyebrow">04 / What guides us</p>
          <h2 className="if-display mt-6 text-4xl leading-[1.12] tracking-[-0.045em] text-charcoal sm:text-5xl">
            A clear purpose. A direction worth pursuing.
          </h2>
          <p className="mt-6 text-base leading-8 text-body">
            Our vision and mission express the direction we work towards and
            the purpose behind our collective efforts.
          </p>
        </Reveal>

        <div className="grid gap-px bg-border-subtle md:grid-cols-2">
          <Reveal>
            <article className="h-full bg-paper p-8 sm:p-10 lg:p-14">
              <div className="flex h-12 w-12 items-center justify-center bg-brand-teal/10 text-brand-teal">
                <Compass size={23} aria-hidden="true" />
              </div>
              <p className="if-eyebrow mt-8">Our vision</p>
              <h3 className="if-display mt-4 text-2xl leading-snug text-charcoal sm:text-3xl">
                Our vision
              </h3>
              <p className="mt-6 text-base leading-8 text-body">
                To be a world-class organization and a catalyst for effective
                innovation, engineering solutions, and positive impact in the
                society and beyond.
              </p>
            </article>
          </Reveal>

          <Reveal direction="left">
            <article className="h-full bg-paper p-8 sm:p-10 lg:p-14">
              <div className="flex h-12 w-12 items-center justify-center bg-brand-orange/10 text-brand-orange">
                <Target size={23} aria-hidden="true" />
              </div>
              <p className="if-eyebrow mt-8">Our mission</p>
              <h3 className="if-display mt-4 text-2xl leading-snug text-charcoal sm:text-3xl">
                Our mission
              </h3>
              <p className="mt-6 text-base leading-8 text-body">
                To engineer innovative solutions and deliver exceptional
                services that solve real-world problems, drive progress, and
                create lasting impact in the communities we serve.
              </p>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function ValuesSection() {
  return (
    <section className="bg-paper py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="if-eyebrow">05 / Our values</p>
            <h2 className="if-display mt-6 text-4xl leading-[1.12] tracking-[-0.045em] text-charcoal sm:text-5xl">
              The values that guide our work.
            </h2>
          </Reveal>
          <Reveal direction="left" className="max-w-sm">
            <p className="text-sm leading-7 text-body">
              These principles shape how we approach our work, our
              relationships and the impact we aim to make.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ number, title, description, icon: Icon }, index) => (
            <Reveal key={number} delayMs={index * 60}>
              <article className="h-full border-t border-border-subtle pt-6">
                <div className="flex items-center justify-between">
                  <span className="if-technical text-xs text-brand-teal">
                    {number}
                  </span>
                  <Icon
                    size={21}
                    strokeWidth={1.6}
                    className="text-brand-teal"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-7 text-xl font-semibold text-charcoal">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-body">
                  {description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function DirectionSection() {
  return (
    <section className="overflow-hidden bg-white">
      <Container className="py-20 sm:py-24 lg:py-28">
        <Reveal className="relative overflow-hidden bg-charcoal px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10 sm:-right-8 sm:-top-36 sm:h-96 sm:w-96"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 right-24 h-64 w-64 rounded-full border border-brand-teal/30"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <p className="if-eyebrow text-brand-aqua">Looking ahead</p>
              <h2 className="if-display mt-6 text-4xl leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl">
                Our direction in engineering and people development.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-white/65">
                We believe meaningful progress comes from curiosity,
                practical thinking and the willingness to explore better ways
                of doing things. Our focus remains on helping ideas move
                towards application and creating value through engineering.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <Link
                to="/companies"
                className="inline-flex min-h-12 items-center gap-3 bg-brand-orange px-6 py-4 text-sm font-semibold text-charcoal transition-colors hover:bg-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
              >
                Explore our companies
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-aqua"
              >
                Get in touch
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function AboutSections() {
  return (
    <>
      <AboutHero />
      <WhoWeAreSection />
      <OriginSection />
      <PeopleDevelopmentSection />
      <PhilosophySection />
      <ValuesSection />
      <DirectionSection />
    </>
  );
}