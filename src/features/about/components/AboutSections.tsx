import { ArrowDown, ArrowUpRight, Compass, Handshake, Lightbulb, ShieldCheck, Target, TrendingUp, Users, Award } from "lucide-react";
import { Link } from "react-router";
import { Container } from "../../../shared/layout/Container";
import { Section } from "../../../shared/layout/Section";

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
    <section className="relative overflow-hidden bg-[#f5f7f6]">
      <Container className="relative grid min-h-[520px] items-center gap-12 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-32">
        <div className="max-w-3xl">
          <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            <span className="h-px w-9 bg-brand-orange" />
            About International Focus
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-charcoal sm:text-6xl lg:text-7xl">
            Driven by innovation.{" "}
            <span className="text-brand-teal">Grounded in purpose.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            We bring together independent technology and engineering
            expertise around a shared belief: ideas should move beyond
            possibility and become practical solutions that make a difference.
          </p>

          <a
            href="#who-we-are"
            className="mt-10 inline-flex items-center gap-3 text-sm font-semibold text-charcoal transition-colors hover:text-brand-teal"
          >
            Get to know us
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="relative hidden min-h-[340px] items-center justify-center lg:flex">
          <div className="absolute right-8 top-4 h-64 w-64 rounded-full border border-brand-teal/20" />
          <div className="absolute bottom-4 left-8 h-52 w-52 rounded-full border border-brand-orange/30" />
          <div className="relative flex h-64 w-64 items-center justify-center bg-charcoal">
            <img
              src="/international-focus-logo.png"
              alt=""
              className="h-36 w-36 object-contain"
            />
            <span className="absolute bottom-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">
              Ideas into impact
            </span>
          </div>
          <span className="absolute right-0 top-1/2 h-3 w-3 bg-brand-orange" />
          <span className="absolute bottom-10 left-4 h-2 w-2 rounded-full bg-brand-teal" />
        </div>
      </Container>
    </section>
  );
}

function WhoWeAreSection() {
  return (
    <Section id="who-we-are">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Who we are
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] text-charcoal sm:text-4xl">
            Different disciplines. One shared direction.
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-gray-600">
          <p>
            International Focus is a shared identity connecting independent
            companies working across technology and engineering. Each brings
            its own expertise, operations and approach to solving problems.
          </p>
          <p>
            Our collective direction is shaped by a common commitment to
            innovation, practical engineering and solutions that respond to
            real needs.
          </p>
          <p>
            From electronics and embedded technologies to unmanned aviation,
            our areas of expertise reflect a belief that progress happens when
            knowledge is put into practice.
          </p>
        </div>
      </div>
    </Section>
  );
}

function OriginSection() {
  return (
    <section className="overflow-hidden bg-charcoal text-white">
      <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 lg:py-32">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-aqua">
            Where the journey began
          </p>
          <h2 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl">
            From knowledge
            <br />
            to application.
          </h2>
          <div className="mt-10 h-1 w-16 bg-brand-orange" />
        </div>

        <div className="space-y-6 text-base leading-8 text-white/70">
          <p>
            International Focus began with a shared ambition among graduate
            engineers in Ghana: to help close the gap between what students
            learn and what they can build, test and apply in the real world.
          </p>
          <p>
            The original motivation was to support students and innovators,
            particularly those approaching the end of their academic journeys,
            with practical guidance in engineering and technology.
          </p>
          <p>
            This included areas such as electronics project development,
            circuit design, simulation, embedded systems, robotics,
            automation, programming and prototype development.
          </p>
          <p className="text-white">
            That practical, problem-solving mindset remains central to the
            direction of International Focus.
          </p>
        </div>
      </Container>
    </section>
  );
}

function PhilosophySection() {
  return (
    <Section className="bg-[#f5f7f6]">
      <div className="mb-14 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
          What guides us
        </p>
        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-charcoal sm:text-4xl">
          Turning knowledge into possibility.
        </h2>
        <p className="mt-5 leading-8 text-gray-600">
          Our vision and mission express the direction we work towards and
          the purpose behind our collective efforts.
        </p>
      </div>

      <div className="grid gap-px bg-gray-200 md:grid-cols-2">
        <article className="bg-white p-8 sm:p-12">
          <div className="flex h-12 w-12 items-center justify-center bg-brand-teal/10 text-brand-teal">
            <Compass size={23} aria-hidden="true" />
          </div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
            Our vision
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-charcoal">
            The future we aspire to create.
          </h3>
          <p className="mt-5 text-base leading-8 text-gray-600">
            To be a world-class organization and a catalyst for effective
            innovation, engineering solutions, and positive impact in the
            society and beyond.
          </p>
        </article>

        <article className="bg-white p-8 sm:p-12">
          <div className="flex h-12 w-12 items-center justify-center bg-brand-orange/10 text-brand-orange">
            <Target size={23} aria-hidden="true" />
          </div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
            Our mission
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-charcoal">
            The work that moves us forward.
          </h3>
          <p className="mt-5 text-base leading-8 text-gray-600">
            To engineer innovative solutions and deliver exceptional services
            that solve real-world problems, drive progress, and create lasting
            impact in the communities we serve.
          </p>
        </article>
      </div>
    </Section>
  );
}

function ValuesSection() {
  return (
    <Section>
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Our values
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-charcoal sm:text-4xl">
            Principles behind every possibility.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-7 text-gray-500">
          These principles shape how we approach our work, our relationships
          and the impact we aim to make.
        </p>
      </div>

      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {values.map(({ number, title, description, icon: Icon }) => (
          <article key={number} className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-widest text-brand-teal">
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
            <p className="mt-3 text-sm leading-7 text-gray-600">
              {description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function DirectionSection() {
  return (
    <section className="bg-[#f5f7f6]">
      <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Looking ahead
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] text-charcoal sm:text-5xl">
            Looking beyond what exists today.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600">
            We believe meaningful progress comes from curiosity, practical
            thinking and the willingness to explore better ways of doing
            things. Our focus remains on helping ideas move towards
            application and creating value through engineering.
          </p>
        </div>

        <Link
          to="/#companies"
          className="inline-flex w-fit items-center gap-3 bg-brand-teal px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#006d76]"
        >
          Explore our companies
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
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
      <PhilosophySection />
      <ValuesSection />
      <DirectionSection />
    </>
  );
}
