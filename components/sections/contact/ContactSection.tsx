"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { SharedSocialGlyph } from "@/components/sections/shared/SectionChrome";
import { CONTACT_CONTENT, CONTACT_LIMITS } from "@/data/contact";
import { MOTION_EASE } from "@/lib/motion";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type FieldName = "email" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface ContactSectionProps {
  isStandalone?: boolean;
}

/**
 * Contact Me section matching the Figma underwater-space reference screenshot,
 * with controlled validation, honeypot spam protection, and Resend API integration.
 */
export function ContactSection({ isStandalone = false }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validateFields = (): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedEmail) {
      errors.email = "Email is required.";
    } else if (
      trimmedEmail.length > CONTACT_LIMITS.maxEmailLength ||
      !EMAIL_REGEX.test(trimmedEmail)
    ) {
      errors.email = "Please enter a valid email address.";
    }

    if (!trimmedSubject) {
      errors.subject = "Subject is required.";
    } else if (trimmedSubject.length > CONTACT_LIMITS.maxSubjectLength) {
      errors.subject = `Subject must be ${CONTACT_LIMITS.maxSubjectLength} characters or fewer.`;
    }

    if (!trimmedMessage) {
      errors.message = "Message is required.";
    } else if (trimmedMessage.length > CONTACT_LIMITS.maxMessageLength) {
      errors.message = `Message must be ${CONTACT_LIMITS.maxMessageLength} characters or fewer.`;
    }

    return errors;
  };

  const clearFieldError = (field: FieldName) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (status === "error" || status === "success") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleGoBack = () => {
    const sectionEl = sectionRef.current;
    const prevSection = sectionEl?.previousElementSibling;
    if (prevSection instanceof HTMLElement) {
      prevSection.scrollIntoView({ behavior: "smooth" });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const errors = validateFields();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("idle");
      setStatusMessage("");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setFieldErrors(data.fieldErrors);
          setStatus("idle");
          setStatusMessage("");
          return;
        }

        setStatus("error");
        setStatusMessage(CONTACT_CONTENT.errorMessage);
        return;
      }

      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
      setStatus("success");
      setStatusMessage(CONTACT_CONTENT.successMessage);
    } catch {
      setStatus("error");
      setStatusMessage(CONTACT_CONTENT.errorMessage);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact Me"
      className="relative isolate flex min-h-svh w-full flex-col justify-between overflow-x-clip bg-[#060920] px-4 pt-16 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-14 md:pt-16"
    >
      {/* Supplied Contact Me underwater-space background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/contact/contact-background.png')",
        }}
      />

      {/* Deep-blue atmospheric contrast overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060922]/55 via-[#070c2a]/28 to-[#06081d]/65"
      />

      {/* Top-left GO BACK link */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: MOTION_EASE }}
        className="absolute top-3.5 left-3.5 z-30 min-[375px]:top-4 min-[375px]:left-5 sm:top-7 sm:left-8 md:top-8 md:left-10"
      >
        {isStandalone ? (
          <Link
            href="/"
            className="font-hero-condensed inline-flex min-h-11 items-center gap-1 text-base font-bold tracking-[0.06em] text-white uppercase transition-all duration-200 hover:text-hero-lavender hover:drop-shadow-[0_0_12px_rgba(206,183,255,0.75)] min-[375px]:text-lg sm:text-xl md:text-[1.35rem]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            <span>{CONTACT_CONTENT.goBackLabel}</span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleGoBack}
            className="font-hero-condensed inline-flex min-h-11 cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-base font-bold tracking-[0.06em] text-white uppercase transition-all duration-200 hover:text-hero-lavender hover:drop-shadow-[0_0_12px_rgba(206,183,255,0.75)] min-[375px]:text-lg sm:text-xl md:text-[1.35rem]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            <span>{CONTACT_CONTENT.goBackLabel}</span>
          </button>
        )}
      </motion.div>

      {/* Top-center CONTACT ME heading with CSS decorative bars */}
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
        className="relative z-20 mx-auto flex w-full max-w-[780px] flex-col items-center pt-2 sm:pt-0"
      >
        <span
          aria-hidden="true"
          className="mb-1.5 h-2 w-[180px] border border-hero-lavender/75 shadow-[0_0_10px_rgba(206,183,255,0.3)] min-[375px]:w-[205px] sm:mb-2 sm:h-2.5 sm:w-[245px] md:w-[270px]"
        />
        <h2 className="font-hero-display text-hero-outline text-center text-[1.5rem] leading-[1.08] font-bold tracking-[0.06em] whitespace-nowrap uppercase min-[375px]:text-[1.75rem] sm:text-[2.2rem] md:text-[2.45rem] lg:text-[2.65rem]">
          {CONTACT_CONTENT.heading}
        </h2>
        <span
          aria-hidden="true"
          className="mt-1.5 h-2 w-[180px] border border-hero-lavender/75 shadow-[0_0_10px_rgba(206,183,255,0.3)] min-[375px]:w-[205px] sm:mt-2 sm:h-2.5 sm:w-[245px] md:w-[270px]"
        />
      </motion.header>

      {/* Centered contact form */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE }}
        className="relative z-20 mx-auto my-auto w-full max-w-[680px] py-8 sm:py-10"
      >
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4 sm:gap-5"
        >
          {/* Hidden honeypot field for basic automated bot filtering */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          {/* Email */}
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[110px_1fr] sm:items-start sm:gap-5">
            <label
              htmlFor="contact-email"
              className="font-hero-condensed text-sm font-bold tracking-[0.06em] text-white uppercase drop-shadow-[0_2px_6px_rgba(5,8,26,0.7)] sm:pt-2.5 sm:text-right sm:text-lg"
            >
              {CONTACT_CONTENT.emailLabel}
            </label>
            <div className="w-full">
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={CONTACT_LIMITS.maxEmailLength}
                autoComplete="email"
                placeholder={CONTACT_CONTENT.emailPlaceholder}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearFieldError("email");
                }}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                className="w-full min-h-11 border border-white/15 bg-[#9AA8D8]/24 px-4 py-2.5 font-sans text-sm text-white backdrop-blur-[4px] transition-colors placeholder:font-sans placeholder:text-white/45 focus:border-hero-lavender focus:bg-[#131b46]/55 focus:outline-none"
              />
              {fieldErrors.email && (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="mt-1.5 font-sans text-xs font-medium text-[#FFC2D1]"
                >
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          {/* Subject */}
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[110px_1fr] sm:items-start sm:gap-5">
            <label
              htmlFor="contact-subject"
              className="font-hero-condensed text-sm font-bold tracking-[0.06em] text-white uppercase drop-shadow-[0_2px_6px_rgba(5,8,26,0.7)] sm:pt-2.5 sm:text-right sm:text-lg"
            >
              {CONTACT_CONTENT.subjectLabel}
            </label>
            <div className="w-full">
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                maxLength={CONTACT_LIMITS.maxSubjectLength}
                placeholder={CONTACT_CONTENT.subjectPlaceholder}
                value={subject}
                onChange={(event) => {
                  setSubject(event.target.value);
                  clearFieldError("subject");
                }}
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
                className="w-full min-h-11 border border-white/15 bg-[#9AA8D8]/24 px-4 py-2.5 font-sans text-sm text-white backdrop-blur-[4px] transition-colors placeholder:font-sans placeholder:text-white/45 focus:border-hero-lavender focus:bg-[#131b46]/55 focus:outline-none"
              />
              {fieldErrors.subject && (
                <p
                  id="contact-subject-error"
                  role="alert"
                  className="mt-1.5 font-sans text-xs font-medium text-[#FFC2D1]"
                >
                  {fieldErrors.subject}
                </p>
              )}
            </div>
          </div>

          {/* Message */}
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[110px_1fr] sm:items-start sm:gap-5">
            <label
              htmlFor="contact-message"
              className="font-hero-condensed text-sm font-bold tracking-[0.06em] text-white uppercase drop-shadow-[0_2px_6px_rgba(5,8,26,0.7)] sm:pt-2.5 sm:text-right sm:text-lg"
            >
              {CONTACT_CONTENT.messageLabel}
            </label>
            <div className="w-full">
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                maxLength={CONTACT_LIMITS.maxMessageLength}
                placeholder={CONTACT_CONTENT.messagePlaceholder}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  clearFieldError("message");
                }}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                className="min-h-[140px] w-full resize-y border border-white/15 bg-[#9AA8D8]/24 px-4 py-3 font-sans text-sm leading-relaxed text-white backdrop-blur-[4px] transition-colors placeholder:font-sans placeholder:text-white/45 focus:border-hero-lavender focus:bg-[#131b46]/55 focus:outline-none sm:min-h-[168px]"
              />
              {fieldErrors.message && (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-1.5 font-sans text-xs font-medium text-[#FFC2D1]"
                >
                  {fieldErrors.message}
                </p>
              )}
            </div>
          </div>

          {/* Submit button aligned with input column */}
          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] sm:gap-5">
            <div className="sm:col-start-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="font-hero-condensed min-h-12 w-full cursor-pointer bg-[#9E66FF] px-6 py-3 text-base font-bold tracking-[0.08em] text-white uppercase shadow-[0_6px_24px_rgba(158,102,255,0.4)] transition-all duration-200 hover:bg-[#AE7EFF] hover:shadow-[0_8px_28px_rgba(174,126,255,0.55)] active:bg-[#8E52F5] disabled:cursor-not-allowed disabled:opacity-70 sm:text-lg"
              >
                {status === "submitting"
                  ? CONTACT_CONTENT.submitLoading
                  : CONTACT_CONTENT.submitIdle}
              </button>

              {statusMessage && (
                <p
                  role={status === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`mt-3 border px-4 py-2.5 text-center font-sans text-xs font-medium backdrop-blur-sm sm:text-sm ${
                    status === "success"
                      ? "border-[#7DE8FF]/50 bg-[#0d2238]/75 text-[#C7F5FF]"
                      : "border-[#FF8FA3]/50 bg-[#2b0f24]/75 text-[#FFD0DC]"
                  }`}
                >
                  {statusMessage}
                </p>
              )}
            </div>
          </div>
        </form>
      </motion.div>

      {/* Bottom-centered social links */}
      <motion.nav
        aria-label="Social links"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.12, ease: MOTION_EASE }}
        className="relative z-20 mx-auto flex flex-wrap items-center justify-center gap-4 pt-2 sm:gap-7"
      >
        {CONTACT_CONTENT.socialLinks.map((item) => (
          <a
            key={item.id}
            href={item.href ?? "#"}
            target={item.href ? "_blank" : undefined}
            rel={item.href ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            onClick={(event) => {
              if (!item.href) event.preventDefault();
            }}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-[#ECE4FF]/95 transition-all duration-200 hover:scale-110 hover:text-white hover:drop-shadow-[0_0_12px_rgba(206,183,255,0.85)] focus-visible:rounded-sm"
          >
            <SharedSocialGlyph
              id={item.id}
              className="h-6 w-6 sm:h-7 sm:w-7"
            />
          </a>
        ))}
      </motion.nav>
    </section>
  );
}
