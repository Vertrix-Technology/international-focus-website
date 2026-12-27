
import { useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleAlert,
  MessageSquare,
  Send,
} from "lucide-react";
import { Link } from "react-router";

import {
  createInquiry,
  type InquiryType,
} from "../api/inquiries";
import { Reveal } from "../../../shared/components/Reveal";
import { Container } from "../../../shared/layout/Container";
import { SiteLayout } from "../../../shared/layout/SiteLayout";

type EnquiryType =
  | "general"
  | "partnership"
  | "business"
  | "media"
  | "other";

interface ContactFormValues {
  fullName: string;
  email: string;
  organisation: string;
  enquiryType: EnquiryType | "";
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

const INITIAL_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  organisation: "",
  enquiryType: "",
  subject: "",
  message: "",
};

const ENQUIRY_OPTIONS: { value: EnquiryType; label: string }[] = [
  { value: "general", label: "General enquiry" },
  { value: "partnership", label: "Partnership or collaboration" },
  { value: "business", label: "Business enquiry" },
  { value: "media", label: "Media enquiry" },
  { value: "other", label: "Other" },
];

const API_ENQUIRY_TYPES: Record<EnquiryType, InquiryType> = {
  general: "GeneralInquiry",
  partnership: "PartnershipCollaboration",
  business: "BusinessInquiry",
  media: "Media",
  other: "Others",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.enquiryType) {
    errors.enquiryType = "Please select an enquiry type.";
  }

  if (values.subject.trim().length < 4) {
    errors.subject = "Your subject must contain at least 4 characters.";
  }

  if (values.message.trim().length < 20) {
    errors.message =
      "Please provide a little more detail (at least 20 characters).";
  }

  return errors;
}

const inputClassName =
  "w-full rounded-none border-0 border-b border-[#D5D8D5] bg-transparent px-0 py-3 text-[15px] text-charcoal outline-none transition-colors placeholder:text-[#969D9D] focus:border-brand-teal";

const labelClassName =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#626C6E]";

interface FieldErrorProps {
  id: string;
  message?: string;
}

function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null;

  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-2 text-sm text-red-700"
      role="alert"
    >
      <CircleAlert
        size={15}
        className="mt-0.5 shrink-0"
        aria-hidden="true"
      />
      <span>{message}</span>
    </p>
  );
}

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });

  const isSubmitting = submission.status === "submitting";

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K],
  ) => {
    if (isSubmitting) return;

    setValues((current) => ({ ...current, [field]: value }));

    if (submission.status !== "idle") {
      setSubmission({ status: "idle" });
    }

    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    setSubmission({ status: "idle" });

    const firstInvalidField = Object.keys(nextErrors)[0] as
      | keyof ContactFormValues
      | undefined;

    if (firstInvalidField) {
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
      return;
    }

    if (!values.enquiryType) return;

    setSubmission({ status: "submitting" });

    try {
      await createInquiry({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        organization: values.organisation.trim(),
        inquiryType: API_ENQUIRY_TYPES[values.enquiryType],
        subject: values.subject.trim(),
        message: values.message.trim(),
      });

      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmission({ status: "success" });
    } catch (error) {
      setSubmission({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong while submitting your enquiry. Please try again.",
      });
    }
  };

  return (
    <SiteLayout
      pageTitle="Contact | International Focus"
      pageDescription="Get in touch with International Focus about general enquiries, business opportunities, partnerships and collaboration."
    >
      <main className="overflow-hidden bg-white text-charcoal">
        {/* Page introduction */}
        <section className="relative border-b border-border-subtle bg-surface">
          <Container className="relative py-20 sm:py-24 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Reveal>
                  <p className="if-eyebrow mb-7 flex items-center gap-3">
                    <span className="h-px w-8 bg-brand-orange" />
                    GET IN TOUCH
                    <span className="font-mono text-muted">/ 06</span>
                  </p>

                  <h1 className="max-w-4xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] text-charcoal sm:text-6xl lg:text-7xl">
                    Good things begin
                    <span className="font-display font-normal italic text-brand-teal">
                      {" "}with a conversation.
                    </span>
                  </h1>

                  <p className="mt-8 max-w-2xl text-base leading-8 text-body sm:text-lg">
                    Have a question, an idea or an opportunity to explore?
                    We welcome conversations around engineering, business,
                    collaboration and the development of practical ideas.
                  </p>
                </Reveal>
              </div>

              <Reveal direction="left" className="lg:col-span-4">
                <div className="border-l-2 border-brand-orange py-2 pl-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    INTERNATIONAL FOCUS
                  </p>
                  <p className="mt-4 max-w-xs text-sm leading-7 text-body">
                    One shared identity. Independently operating businesses.
                    A common interest in people, engineering and practical
                    innovation.
                  </p>
                  <Link
                    to="/about"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition-colors hover:text-brand-orange"
                  >
                    Discover our story
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="mt-16 flex items-center justify-between border-t border-[#DCDDD7] pt-5">
              <span className="if-technical">CONTACT / GHANA</span>
              <span className="if-technical">LET'S START A CONVERSATION</span>
            </div>
          </Container>
        </section>

        {/* Contact form and context */}
        <section className="py-20 sm:py-24 lg:py-28">
          <Container>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-4">
                <Reveal>
                  <p className="if-eyebrow">01 / YOUR ENQUIRY</p>

                  <h2 className="mt-6 max-w-sm text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
                    Tell us what you have in mind.
                  </h2>

                  <p className="mt-6 max-w-sm text-sm leading-7 text-body">
                    Share a little context so we can understand the nature of
                    your enquiry. Whether it concerns a business, a possible
                    collaboration or a general question, start with the form.
                  </p>

                  <div className="mt-12 border-t border-border-subtle pt-7">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-surface text-brand-teal">
                        <MessageSquare size={19} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-charcoal">
                          A useful starting point
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-body">
                          Choose the enquiry category that best describes
                          what you would like to discuss.
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delayMs={100}>
                  <div className="mt-10 border-t border-border-subtle pt-7">
                    <p className="if-eyebrow">OUR BUSINESSES</p>
                    <p className="mt-4 text-sm leading-6 text-body">
                      For enquiries relating to a particular engineering
                      discipline, you can also explore the businesses within
                      the International Focus identity.
                    </p>

                    <div className="mt-5 space-y-4">
                      <Link
                        to="/companies/oblivion-technologies"
                        className="group flex items-center justify-between border-b border-border-subtle pb-4 text-sm font-medium transition-colors hover:text-brand-teal"
                      >
                        Oblivion Technologies
                        <ArrowUpRight
                          size={16}
                          className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>

                      <Link
                        to="/companies/altair-unmanned-technologies"
                        className="group flex items-center justify-between border-b border-border-subtle pb-4 text-sm font-medium transition-colors hover:text-brand-teal"
                      >
                        Altair Unmanned Technologies
                        <ArrowUpRight
                          size={16}
                          className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-8">
                <Reveal direction="up">
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    aria-busy={isSubmitting}
                    className="border border-border-subtle bg-white p-6 sm:p-9 lg:p-12"
                  >
                    <div className="mb-10 flex items-start justify-between gap-5">
                      <div>
                        <p className="if-eyebrow">CONTACT FORM</p>
                        <h2 className="mt-3 text-2xl font-medium tracking-[-0.035em] sm:text-3xl">
                          Your details
                        </h2>
                      </div>
                      <span className="if-technical hidden sm:block">
                        FORM / 001
                      </span>
                    </div>

                    <fieldset
                      disabled={isSubmitting}
                      className="m-0 min-w-0 border-0 p-0"
                    >
                      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-fullName"
                            className={labelClassName}
                          >
                            Full name{" "}
                            <span className="text-brand-orange">*</span>
                          </label>
                          <input
                            id="contact-fullName"
                            name="fullName"
                            type="text"
                            autoComplete="name"
                            required
                            maxLength={100}
                            value={values.fullName}
                            onChange={(event) =>
                              updateField("fullName", event.target.value)
                            }
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={
                              errors.fullName
                                ? "contact-fullName-error"
                                : undefined
                            }
                            className={inputClassName}
                            placeholder="Your name"
                          />
                          <FieldError
                            id="contact-fullName-error"
                            message={errors.fullName}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className={labelClassName}
                          >
                            Email address{" "}
                            <span className="text-brand-orange">*</span>
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            maxLength={254}
                            value={values.email}
                            onChange={(event) =>
                              updateField("email", event.target.value)
                            }
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                              errors.email
                                ? "contact-email-error"
                                : undefined
                            }
                            className={inputClassName}
                            placeholder="you@example.com"
                          />
                          <FieldError
                            id="contact-email-error"
                            message={errors.email}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-organisation"
                            className={labelClassName}
                          >
                            Organisation
                            <span className="ml-2 font-normal normal-case tracking-normal text-muted">
                              (optional)
                            </span>
                          </label>
                          <input
                            id="contact-organisation"
                            name="organisation"
                            type="text"
                            autoComplete="organization"
                            maxLength={150}
                            value={values.organisation}
                            onChange={(event) =>
                              updateField("organisation", event.target.value)
                            }
                            className={inputClassName}
                            placeholder="Company or organisation"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-enquiryType"
                            className={labelClassName}
                          >
                            Enquiry type{" "}
                            <span className="text-brand-orange">*</span>
                          </label>
                          <select
                            id="contact-enquiryType"
                            name="enquiryType"
                            required
                            value={values.enquiryType}
                            onChange={(event) =>
                              updateField(
                                "enquiryType",
                                event.target.value as EnquiryType | "",
                              )
                            }
                            aria-invalid={Boolean(errors.enquiryType)}
                            aria-describedby={
                              errors.enquiryType
                                ? "contact-enquiryType-error"
                                : undefined
                            }
                            className={`${inputClassName} appearance-none ${
                              values.enquiryType ? "" : "text-[#969D9D]"
                            }`}
                          >
                            <option value="" disabled>
                              Select a category
                            </option>
                            {ENQUIRY_OPTIONS.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                          <FieldError
                            id="contact-enquiryType-error"
                            message={errors.enquiryType}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="contact-subject"
                            className={labelClassName}
                          >
                            Subject{" "}
                            <span className="text-brand-orange">*</span>
                          </label>
                          <input
                            id="contact-subject"
                            name="subject"
                            type="text"
                            required
                            maxLength={160}
                            value={values.subject}
                            onChange={(event) =>
                              updateField("subject", event.target.value)
                            }
                            aria-invalid={Boolean(errors.subject)}
                            aria-describedby={
                              errors.subject
                                ? "contact-subject-error"
                                : undefined
                            }
                            className={inputClassName}
                            placeholder="What would you like to discuss?"
                          />
                          <FieldError
                            id="contact-subject-error"
                            message={errors.subject}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <div className="flex items-end justify-between gap-4">
                            <label
                              htmlFor="contact-message"
                              className={labelClassName}
                            >
                              Message{" "}
                              <span className="text-brand-orange">*</span>
                            </label>
                            <span className="mb-2 font-mono text-[10px] text-muted">
                              {values.message.length}/5000
                            </span>
                          </div>
                          <textarea
                            id="contact-message"
                            name="message"
                            required
                            rows={6}
                            maxLength={5000}
                            value={values.message}
                            onChange={(event) =>
                              updateField("message", event.target.value)
                            }
                            aria-invalid={Boolean(errors.message)}
                            aria-describedby={
                              errors.message
                                ? "contact-message-error"
                                : undefined
                            }
                            className={`${inputClassName} min-h-36 resize-y border border-border-subtle px-4 py-4 focus:border-brand-teal`}
                            placeholder="Tell us a little about your enquiry..."
                          />
                          <FieldError
                            id="contact-message-error"
                            message={errors.message}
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
                          disabled={isSubmitting}
                          className="group mt-7 inline-flex min-h-14 w-full items-center justify-between gap-5 bg-brand-teal px-6 py-4 text-left text-sm font-semibold text-white transition-colors hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-64"
                        >
                          <span className="flex items-center gap-3">
                            <Send size={16} aria-hidden="true" />
                            {isSubmitting
                              ? "Sending enquiry..."
                              : "Send enquiry"}
                          </span>
                          <ArrowRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </fieldset>

                    {submission.status === "error" && (
                      <div
                        className="mt-8 border-l-2 border-red-600 bg-red-50 p-5"
                        role="alert"
                      >
                        <div className="flex items-start gap-3">
                          <CircleAlert
                            size={19}
                            className="mt-0.5 shrink-0 text-red-700"
                            aria-hidden="true"
                          />
                          <div>
                            <h3 className="text-sm font-semibold text-charcoal">
                              Your enquiry could not be sent
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-body">
                              {submission.message}
                            </p>
                            <p className="mt-2 text-sm leading-6 text-body">
                              Your details are still in the form. Please try
                              again.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {submission.status === "success" && (
                      <div
                        className="mt-8 border-l-2 border-brand-teal bg-surface p-5"
                        role="status"
                        aria-live="polite"
                      >
                        <div className="flex items-start gap-3">
                          <Check
                            size={19}
                            className="mt-0.5 shrink-0 text-brand-teal"
                            aria-hidden="true"
                          />
                          <div>
                            <h3 className="text-sm font-semibold text-charcoal">
                              Your enquiry has been submitted
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-body">
                              Thank you for contacting International Focus.
                              Your enquiry has been received successfully.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </form>
                </Reveal>

                <p className="mt-5 text-xs leading-6 text-muted">
                  Please do not include passwords, financial details or other
                  sensitive or confidential information in this form.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Closing section */}
        <section className="overflow-hidden bg-charcoal py-20 text-white sm:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-8">
                <p className="if-eyebrow text-brand-yellow">
                  BEYOND THE FIRST CONVERSATION
                </p>
                <h2 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  Explore what we're building, and the people behind it.
                </h2>
              </Reveal>

              <Reveal direction="left" className="lg:col-span-4">
                <p className="max-w-sm text-sm leading-7 text-[#C1C8C8]">
                  Learn more about our shared identity, the businesses that
                  operate within it and the engineering interests that bring
                  them together.
                </p>
                <Link
                  to="/companies"
                  className="group mt-7 inline-flex items-center gap-3 border-b border-brand-yellow pb-3 text-sm font-semibold text-white transition-colors hover:text-brand-yellow"
                >
                  Explore our companies
                  <ArrowDownRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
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