import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Info,
  MapPin,
  MessageSquare,
  Send,
} from "lucide-react";
import { Link } from "react-router";
import { Container } from "../../../shared/layout/Container";
import { Section } from "../../../shared/layout/Section";
import { SiteLayout } from "../../../shared/layout/SiteLayout";

type EnquiryType =
  | "general"
  | "partnership"
  | "business"
  | "media"
  | "other";

export interface ContactFormValues {
  fullName: string;
  email: string;
  organisation: string;
  enquiryType: EnquiryType | "";
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const initialValues: ContactFormValues = {
  fullName: "",
  email: "",
  organisation: "",
  enquiryType: "",
  subject: "",
  message: "",
};

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.enquiryType) {
    errors.enquiryType = "Please select an enquiry type.";
  }

  if (values.subject.trim().length < 4) {
    errors.subject = "Your subject must contain at least 4 characters.";
  }

  if (values.message.trim().length < 20) {
    errors.message = "Please provide a little more detail (at least 20 characters).";
  }

  return errors;
}

const inputClassName =
  "mt-2 w-full rounded-sm border border-[#d9dfe1] bg-white px-4 py-3.5 text-sm text-charcoal outline-none transition placeholder:text-[#9ca3af] focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10";

const labelClassName = "text-sm font-semibold text-charcoal";

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [showIntegrationNotice, setShowIntegrationNotice] = useState(false);

  function updateField<K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setShowIntegrationNotice(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    setShowIntegrationNotice(false);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = Object.keys(nextErrors)[0];
      document.getElementById(firstInvalidField)?.focus();
      return;
    }

    /*
     * Backend handoff:
     * Send this ContactFormValues object to the agreed contact endpoint.
     * Add loading, success and failure states when the API contract is available.
     * Do not report success until the backend confirms that the enquiry was received.
     */
    setShowIntegrationNotice(true);
  }

  return (
    <SiteLayout
      pageTitle="Contact Us | International Focus"
      pageDescription="Get in touch with International Focus for general enquiries, partnerships and collaboration opportunities."
    >
      <main className="bg-white text-charcoal">
        <section className="relative overflow-hidden bg-[#f7f9f8]">
          <Container className="relative py-20 sm:py-24 lg:py-32">
            <div className="max-w-3xl">
              <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                <span className="h-px w-8 bg-brand-orange" />
                Contact International Focus
              </p>

              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
                Let's start a{" "}
                <span className="text-brand-teal">conversation.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[#687477] sm:text-lg">
                Have a question, an idea, or an opportunity to explore?
                Reach out to International Focus. We're open to meaningful
                conversations, partnerships and possibilities.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 hidden h-72 w-72 rounded-full border border-brand-teal/10 lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-4 hidden h-48 w-48 rounded-full border border-brand-orange/20 lg:block"
            />
          </Container>
        </section>

        <Section className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.75fr)] lg:gap-20">
            <div>
              <div className="mb-9">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
                  Send an enquiry
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  What would you like to discuss?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-[#687477]">
                  Share a few details below so we can understand your enquiry.
                  Fields marked with an asterisk are required.
                </p>
              </div>

              <form noValidate onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={labelClassName} htmlFor="fullName">
                      Full name <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="fullName"
                    required
                      name="fullName"
                      autoComplete="name"
                      className={inputClassName}
                      placeholder="Your full name"
                      value={values.fullName}
                      onChange={(event) => updateField("fullName", event.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? "fullName-error" : undefined}
                      maxLength={100}
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="mt-2 text-xs text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelClassName} htmlFor="email">
                      Email address <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="email"
                    required
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={inputClassName}
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      maxLength={254}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-2 text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={labelClassName} htmlFor="organisation">
                      Organisation{" "}
                      <span className="font-normal text-[#8a9699]">(optional)</span>
                    </label>
                    <input
                      id="organisation"
                      name="organisation"
                      autoComplete="organization"
                      className={inputClassName}
                      placeholder="Company or organisation"
                      value={values.organisation}
                      onChange={(event) =>
                        updateField("organisation", event.target.value)
                      }
                      maxLength={150}
                    />
                  </div>

                  <div>
                    <label className={labelClassName} htmlFor="enquiryType">
                      Enquiry type <span className="text-brand-orange">*</span>
                    </label>
                    <select
                      id="enquiryType"
                    required
                      name="enquiryType"
                      className={`${inputClassName} ${
                        values.enquiryType ? "" : "text-[#9ca3af]"
                      }`}
                      value={values.enquiryType}
                      onChange={(event) =>
                        updateField("enquiryType", event.target.value as EnquiryType | "")
                      }
                      aria-invalid={Boolean(errors.enquiryType)}
                      aria-describedby={
                        errors.enquiryType ? "enquiryType-error" : undefined
                      }
                    >
                      <option value="">Select an enquiry type</option>
                      <option value="general">General enquiry</option>
                      <option value="partnership">Partnership / collaboration</option>
                      <option value="business">Business enquiry</option>
                      <option value="media">Media enquiry</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.enquiryType && (
                      <p id="enquiryType-error" className="mt-2 text-xs text-red-700">
                        {errors.enquiryType}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className={labelClassName} htmlFor="subject">
                    Subject <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="subject"
                    required
                    name="subject"
                    className={inputClassName}
                    placeholder="What is your enquiry about?"
                    value={values.subject}
                    onChange={(event) => updateField("subject", event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    maxLength={160}
                  />
                  {errors.subject && (
                    <p id="subject-error" className="mt-2 text-xs text-red-700">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelClassName} htmlFor="message">
                    Your message <span className="text-brand-orange">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    name="message"
                    rows={6}
                    className={`${inputClassName} min-h-40 resize-y`}
                    placeholder="Tell us a little about what you have in mind..."
                    value={values.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    maxLength={5000}
                  />
                  <div className="mt-2 flex items-start justify-between gap-4">
                    {errors.message ? (
                      <p id="message-error" className="text-xs text-red-700">
                        {errors.message}
                      </p>
                    ) : (
                      <p className="text-xs text-[#899497]">
                        Please provide at least 20 characters.
                      </p>
                    )}
                    <span className="shrink-0 text-xs tabular-nums text-[#899497]">
                      {values.message.length}/5000
                    </span>
                  </div>
                </div>

                {showIntegrationNotice && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex gap-3 border border-[#f1d7a9] bg-[#fff9ed] p-4 text-sm leading-6 text-[#76521b]"
                  >
                    <Info className="mt-0.5 h-5 w-5 shrink-0" />
                    <p>
                      Your details are valid, but this form is not connected to
                      the contact service yet. Your enquiry has <strong>not</strong>{" "}
                      been sent. Please check back when the contact service is
                      available.
                    </p>
                  </div>
                )}

                <div className="flex flex-col gap-4 border-t border-[#e8edee] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-5 text-[#899497]">
                    The contact form is not connected, and your enquiry will not
                    be sent. Read our{" "}
                    <Link
                      to="/privacy-policy"
                      className="font-medium text-brand-teal underline underline-offset-2 hover:text-[#006d76]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>

                  <button
                    type="submit"
                    className="inline-flex min-h-13 shrink-0 items-center justify-center gap-3 bg-brand-teal px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#006c75] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
                  >
                    Check enquiry details
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>

            <aside className="h-fit bg-[#1a2527] p-7 text-white sm:p-9 lg:mt-1">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#70c5c9]">
                Connect with us
              </p>
              <h2 className="mt-4 text-2xl font-semibold leading-tight">
                One shared vision. Different areas of expertise.
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/65">
                International Focus brings together independent companies
                working across different areas of technology and engineering.
                Use this channel for general enquiries and conversations
                involving the wider group.
              </p>

              <div className="my-8 border-t border-white/15" />

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/10 text-[#70c5c9]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Our base</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">
                    Based in Ghana. Connected by a shared vision.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/10 text-[#70c5c9]">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Company-specific enquiries</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">
                    For a more focused enquiry, explore the profiles of our
                    individual companies.
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <Link
                  to="/companies/oblivion-technologies"
                  className="group flex items-center justify-between border border-white/15 px-4 py-4 text-sm transition hover:border-[#70c5c9]/60 hover:bg-white/5"
                >
                  <span className="flex items-center gap-3">
                    <Building2 className="h-4 w-4 text-[#70c5c9]" />
                    Oblivion Technologies
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>

                <Link
                  to="/companies/altair-unmanned-technologies"
                  className="group flex items-center justify-between border border-white/15 px-4 py-4 text-sm transition hover:border-[#70c5c9]/60 hover:bg-white/5"
                >
                  <span className="flex items-center gap-3">
                    <Building2 className="h-4 w-4 text-[#70c5c9]" />
                    Altair Unmanned Technologies
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>
              </div>

              <div className="mt-9 border-t border-white/15 pt-6">
                <Link
                  to="/companies"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#8bd2d5] transition hover:text-white"
                >
                  Explore our companies
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </Section>
      </main>
    </SiteLayout>
  );
}
