import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Lightbulb,
  Users,
} from "lucide-react";
import { Link } from "react-router";
import { Reveal } from "../../../shared/components/Reveal";
import { Container } from "../../../shared/layout/Container";
import { SiteLayout } from "../../../shared/layout/SiteLayout";

const developmentAreas = [
  {
    number: "01",
    title: "Mentorship and guidance",
    description:
      "Learn through mentorship sessions and guidance from people working across practical engineering disciplines.",
    icon: Users,
  },
  {
    number: "02",
    title: "Training and internships",
    description:
      "Build knowledge and practical experience through student training and internship opportunities.",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Practical engineering",
    description:
      "Engage with engineering workshops, demonstrations and project collaborations that connect learning with application.",
    icon: BriefcaseBusiness,
  },
  {
    number: "04",
    title: "Ideas and experimentation",
    description:
      "Explore technical interests, contribute ideas and develop the confidence to pursue practical projects.",
    icon: Lightbulb,
  },
];

const businesses = [
  {
    number: "01",
    name: "Oblivion Technologies",
    discipline: "ELECTRONICS & CONNECTED TECHNOLOGIES",
    description:
      "Explore interests in electronics engineering, embedded systems, connected technologies, hardware development, firmware and prototyping.",
    href: "/companies/oblivion-technologies",
  },
  {
    number: "02",
    name: "Altair Unmanned Technologies",
    discipline: "UAV ENGINEERING & AVIATION",
    description:
      "Explore the world of unmanned aerial systems, drone development, pilot training, aircraft maintenance and flight testing.",
    href: "/companies/altair-unmanned-technologies",
  },
];

export function CareersPage() {
  const [showReviewNotice, setShowReviewNotice] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowReviewNotice(true);
  }

  return (
    <SiteLayout
      pageTitle="Careers | International Focus"
      pageDescription="Explore opportunities to learn, contribute and grow through engineering, mentorship, training and practical collaboration at International Focus."
    >
      <main className="overflow-hidden bg-white text-charcoal">
        {/* Introduction */}
        <section className="border-b border-border-subtle bg-surface">
          <Container className="py-20 sm:py-24 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Reveal>
                  <p className="if-eyebrow mb-7 flex items-center gap-3">
                    <span className="h-px w-8 bg-brand-orange" />
                    CAREERS & DEVELOPMENT
                    <span className="font-mono text-muted">/ 07</span>
                  </p>

                  <h1 className="max-w-4xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                    Build your knowledge.
                    <span className="font-display font-normal italic text-brand-teal">
                      {" "}Put it into practice.
                    </span>
                  </h1>

                  <p className="mt-8 max-w-2xl text-base leading-8 text-body sm:text-lg">
                    We believe engineering develops through curiosity,
                    practical experience and the willingness to keep learning.
                    At International Focus, people and ideas are an important
                    part of the work.
                  </p>

                  <div className="mt-9 flex flex-wrap gap-4">
                    <a
                      href="#career-enquiry"
                      className="group inline-flex min-h-14 items-center gap-4 bg-brand-teal px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                    >
                      Introduce yourself
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>

                    <a
                      href="#development"
                      className="inline-flex min-h-14 items-center gap-2 border border-border-subtle px-6 py-4 text-sm font-semibold text-charcoal transition-colors hover:border-brand-teal hover:text-brand-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
                    >
                      Explore development
                      <ArrowDownRight size={17} aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              </div>

              <Reveal direction="left" className="lg:col-span-4">
                <div className="border-l-2 border-brand-orange py-2 pl-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    A PLACE FOR IDEAS AND INITIATIVE
                  </p>
                  <p className="mt-4 max-w-xs text-sm leading-7 text-body">
                    Whether you are beginning your engineering journey or
                    bringing experience of your own, we welcome conversations
                    about learning, contribution and collaboration.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCDDD7] pt-5">
              <span className="if-technical">PEOPLE / ENGINEERING / GROWTH</span>
              <span className="if-technical">INTERNATIONAL FOCUS · GHANA</span>
            </div>
          </Container>
        </section>

        {/* Development philosophy */}
        <section id="development" className="py-20 sm:py-24 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-5">
                <Reveal>
                  <p className="if-eyebrow">01 / HOW PEOPLE DEVELOP</p>

                  <h2 className="mt-6 max-w-lg text-4xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-5xl">
                    Learning should lead to{" "}
                    <span className="font-display font-normal italic text-brand-teal">
                      doing.
                    </span>
                  </h2>

                  <p className="mt-7 max-w-md text-sm leading-7 text-body sm:text-base">
                    We recognise the importance of giving students, young
                    engineers and emerging innovators opportunities to develop
                    their knowledge and engage with practical engineering.
                  </p>

                  <p className="mt-5 max-w-md text-sm leading-7 text-body">
                    Our people-development activities bring learning,
                    mentorship, collaboration and practical exploration
                    together.
                  </p>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <div className="border-t border-border-subtle">
                  {developmentAreas.map((area) => {
                    const Icon = area.icon;

                    return (
                      <Reveal key={area.number}>
                        <article className="grid gap-5 border-b border-border-subtle py-7 sm:grid-cols-[56px_1fr] sm:gap-7">
                          <span className="font-mono text-xs text-brand-orange">
                            {area.number}
                          </span>

                          <div className="flex gap-5">
                            <div className="hidden h-11 w-11 shrink-0 items-center justify-center bg-surface text-brand-teal sm:flex">
                              <Icon size={20} aria-hidden="true" />
                            </div>

                            <div>
                              <h3 className="text-xl font-medium tracking-[-0.03em]">
                                {area.title}
                              </h3>
                              <p className="mt-3 max-w-xl text-sm leading-7 text-body">
                                {area.description}
                              </p>
                            </div>
                          </div>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Business pathways */}
        <section className="bg-paper py-20 sm:py-24 lg:py-28">
          <Container>
            <Reveal>
              <div className="max-w-3xl">
                <p className="if-eyebrow">02 / ENGINEERING DIRECTIONS</p>

                <h2 className="mt-6 text-4xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-5xl">
                  Two independent businesses.
                  <span className="font-display font-normal italic text-brand-teal">
                    {" "}Different disciplines.
                  </span>
                </h2>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-body sm:text-base">
                  International Focus connects two independently operating
                  engineering businesses. Each brings a different technical
                  direction and set of areas to explore.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid border border-border-subtle bg-white lg:grid-cols-2">
              {businesses.map((business, index) => (
                <Reveal
                  key={business.number}
                  direction={index === 0 ? "up" : "left"}
                  className={
                    index === 0
                      ? "border-b border-border-subtle lg:border-b-0 lg:border-r"
                      : ""
                  }
                >
                  <article className="flex h-full flex-col p-7 sm:p-10 lg:p-12">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-brand-orange">
                        {business.number} / ENGINEERING
                      </span>
                      <span className="h-px w-12 bg-border-subtle" />
                    </div>

                    <p className="if-technical mt-12 text-[10px] text-muted">
                      {business.discipline}
                    </p>

                    <h3 className="mt-4 max-w-md text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
                      {business.name}
                    </h3>

                    <p className="mt-5 max-w-md text-sm leading-7 text-body">
                      {business.description}
                    </p>

                    <Link
                      to={business.href}
                      className="group mt-10 inline-flex min-h-11 items-center gap-3 self-start border-b border-brand-teal pb-2 text-sm font-semibold text-brand-teal transition-colors hover:border-brand-orange hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
                    >
                      Explore the business
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* General career enquiry */}
        <section id="career-enquiry" className="py-20 sm:py-24 lg:py-28">
          <Container>
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-5">
                <Reveal>
                  <p className="if-eyebrow">03 / START A CONVERSATION</p>

                  <h2 className="mt-6 max-w-lg text-4xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-5xl">
                    Your next step can start with{" "}
                    <span className="font-display font-normal italic text-brand-teal">
                      an introduction.
                    </span>
                  </h2>

                  <p className="mt-7 max-w-md text-sm leading-7 text-body sm:text-base">
                    You do not need to be responding to an advertised vacancy
                    to introduce yourself. We welcome general career enquiries
                    and expressions of interest from people who would like to
                    share their background, interests and CV.
                  </p>

                  <p className="mt-5 max-w-md text-sm leading-7 text-body">
                    Tell us about your interests, the areas you would like to
                    explore and how you hope to contribute.
                  </p>

                  <div className="mt-10 border-l-2 border-brand-orange py-2 pl-5">
                    <p className="text-sm font-semibold text-charcoal">
                      A note about opportunities
                    </p>
                    <p className="mt-2 text-sm leading-6 text-body">
                      This page does not announce a current vacancy. An
                      expression of interest is not a job offer or a
                      confirmation of an available position.
                    </p>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <Reveal direction="up">
                  <form
                    onSubmit={handleSubmit}
                    className="border border-border-subtle bg-white p-6 sm:p-9 lg:p-12"
                  >
                    <div className="mb-9 flex items-start justify-between gap-5">
                      <div>
                        <p className="if-eyebrow">CAREER ENQUIRY</p>
                        <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em] sm:text-3xl">
                          Introduce yourself
                        </h3>
                      </div>
                      <span className="if-technical hidden sm:block">
                        FORM / 002
                      </span>
                    </div>

                    <div className="grid gap-x-7 gap-y-7 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="careers-name"
                          className="mb-2 block text-sm font-medium"
                        >
                          Full name <span className="text-brand-orange">*</span>
                        </label>
                        <input
                          id="careers-name"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          maxLength={100}
                          className="min-h-12 w-full border border-border-subtle bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-teal focus:ring-1 focus:ring-brand-teal"
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="careers-email"
                          className="mb-2 block text-sm font-medium"
                        >
                          Email address <span className="text-brand-orange">*</span>
                        </label>
                        <input
                          id="careers-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          maxLength={254}
                          className="min-h-12 w-full border border-border-subtle bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-teal focus:ring-1 focus:ring-brand-teal"
                          placeholder="you@example.com"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="careers-interest"
                          className="mb-2 block text-sm font-medium"
                        >
                          Area of interest
                        </label>
                        <select
                          id="careers-interest"
                          name="areaOfInterest"
                          defaultValue=""
                          className="min-h-12 w-full border border-border-subtle bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand-teal focus:ring-1 focus:ring-brand-teal"
                        >
                          <option value="">Select an area (optional)</option>
                          <option value="electronics">
                            Electronics and connected technologies
                          </option>
                          <option value="uav">
                            UAV engineering and aviation
                          </option>
                          <option value="training">
                            Training, mentorship and internships
                          </option>
                          <option value="other">Other interests</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="careers-cv"
                          className="mb-2 block text-sm font-medium"
                        >
                          CV or résumé
                          <span className="ml-2 font-normal text-muted">
                            (optional)
                          </span>
                        </label>
                        <input
                          id="careers-cv"
                          name="cv"
                          type="file"
                          className="block min-h-12 w-full border border-border-subtle bg-white text-sm text-body file:mr-4 file:min-h-12 file:border-0 file:bg-surface file:px-4 file:font-medium file:text-charcoal hover:file:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
                        />
                        <p className="mt-2 text-xs leading-5 text-muted">
                          You may attach your CV. File requirements will be
                          confirmed when the application service is connected.
                        </p>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="careers-message"
                          className="mb-2 block text-sm font-medium"
                        >
                          A little about yourself{" "}
                          <span className="text-brand-orange">*</span>
                        </label>
                        <textarea
                          id="careers-message"
                          name="message"
                          rows={6}
                          maxLength={5000}
                          required
                          className="min-h-36 w-full resize-y border border-border-subtle bg-white px-4 py-3 text-sm leading-7 outline-none transition-colors focus:border-brand-teal focus:ring-1 focus:ring-brand-teal"
                          placeholder="Tell us about your background, interests and what you would like to explore..."
                        />
                      </div>
                    </div>

                    <div className="mt-8 border-t border-border-subtle pt-7">
                      <p className="text-xs leading-6 text-muted">
                        By providing your details, you acknowledge that you
                        have read our{" "}
                        <Link
                          to="/privacy-policy"
                          className="font-semibold text-brand-teal underline decoration-brand-teal/40 underline-offset-4 hover:text-brand-orange"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </p>

                      <button
                        type="submit"
                        className="group mt-7 inline-flex min-h-14 w-full items-center justify-between gap-5 bg-brand-teal px-6 py-4 text-left text-sm font-semibold text-white transition-colors hover:bg-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange sm:w-auto sm:min-w-64"
                      >
                        <span>Review career enquiry</span>
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {showReviewNotice && (
                      <div
                        className="mt-8 border-l-2 border-brand-orange bg-surface p-5"
                        role="status"
                        aria-live="polite"
                      >
                        <h4 className="text-sm font-semibold text-charcoal">
                          Your details passed browser validation
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-body">
                          The career enquiry service is not connected yet.
                          Nothing has been submitted or sent to International
                          Focus. Please wait until online applications are
                          enabled before treating this as an application.
                        </p>
                      </div>
                    )}
                  </form>
                </Reveal>

                <p className="mt-5 text-xs leading-6 text-muted">
                  Please do not include passwords, financial details or other
                  sensitive or confidential information.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Closing */}
        <section className="overflow-hidden bg-charcoal py-20 text-white sm:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-8">
                <p className="if-eyebrow text-brand-yellow">
                  KEEP EXPLORING
                </p>
                <h2 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  There is more than one way to make an impact.
                </h2>
              </Reveal>

              <Reveal direction="left" className="lg:col-span-4">
                <p className="max-w-sm text-sm leading-7 text-[#C1C8C8]">
                  Discover the story behind International Focus and the
                  independent engineering businesses connected by its shared
                  identity.
                </p>
                <Link
                  to="/about"
                  className="group mt-7 inline-flex items-center gap-3 border-b border-brand-yellow pb-3 text-sm font-semibold text-white transition-colors hover:text-brand-yellow"
                >
                  About International Focus
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            </div>
          </Container>
        </section>
      </main>
    </SiteLayout>
  );
}