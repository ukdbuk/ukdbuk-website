"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Turnstile,
  type TurnstileInstance,
} from "@marsidev/react-turnstile";

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const enquiryTypes = [
  { value: "general", label: "General Enquiry" },
  { value: "membership", label: "Membership" },
  { value: "events", label: "Events & Activities" },
  { value: "volunteering", label: "Volunteering" },
  { value: "donations", label: "Donations & Support" },
  { value: "feedback", label: "Suggestions & Feedback" },
  { value: "other", label: "Other" },
];

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState("");

  const turnstileRef = useRef<TurnstileInstance>(null);
  const submittingRef = useRef(false);

  const labelClass =
    "block text-sm font-semibold text-[#063f35]";

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-[#063f35] focus:ring-2 focus:ring-emerald-100";

  function resetTurnstile() {
    setTurnstileToken("");
    turnstileRef.current?.reset();
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (submittingRef.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("");
    setStatusType("idle");

    const fullName =
      formData.get("fullName")?.toString().trim() || "";

    const email =
      formData.get("email")?.toString().trim() || "";

    const enquiryType =
      formData.get("enquiryType")?.toString().trim() || "";

    const message =
      formData.get("message")?.toString().trim() || "";

    if (
      !fullName ||
      !email ||
      !enquiryType ||
      !message
    ) {
      setStatusType("error");
      setStatus("Please complete all required fields.");
      return;
    }

    if (
      !enquiryTypes.some(
        (item) => item.value === enquiryType
      )
    ) {
      setStatusType("error");
      setStatus("Please select a valid nature of enquiry.");
      return;
    }

    if (!TURNSTILE_SITE_KEY) {
      setStatusType("error");
      setStatus(
        "Security verification is temporarily unavailable."
      );
      return;
    }

    if (!turnstileToken) {
      setTurnstileError(
        "Please complete the security verification."
      );
      return;
    }

    formData.set("cf-turnstile-response", turnstileToken);

    submittingRef.current = true;
    setIsSubmitting(true);
    setTurnstileError("");
    setStatusType("loading");
    setStatus("Sending your message...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.success === true) {
        form.reset();
        setMessageText("");
        setStatusType("success");

        if (result.simulated === true) {
          setStatus(
            "Local test successful. No enquiry has been stored or emailed."
          );
        } else {
          setStatus(
            "Thank you for contacting UKDBUK. Your enquiry has been received successfully."
          );
        }

        return;
      }

      setStatusType("error");

      setStatus(
        typeof result?.message === "string"
          ? result.message
          : "We could not confirm receipt of your enquiry. Please contact us by email if the problem continues."
      );
    } catch {
      setStatusType("error");
      setStatus(
        "We could not confirm receipt of your enquiry. Please check your connection or contact us by email."
      );
    } finally {
      resetTurnstile();
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  const statusClass = {
    idle: "",
    loading: "border-slate-200 bg-slate-50 text-slate-600",
    success:
      "border-emerald-200 bg-emerald-50 text-emerald-800",
    error: "border-red-200 bg-red-50 text-red-800",
  }[statusType];

  return (
    <section id="contact-form" className="bg-[#f7faf6]">
      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-600">
            Get in Touch
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#063f35] md:text-4xl">
            Send Us a Message
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            We welcome your questions, suggestions and
            feedback. Please complete the form below and
            our community team will get in touch.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          aria-busy={isSubmitting}
          className="mt-10 max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >

          {/* Privacy notice */}
          <div className="mb-6 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm leading-6 text-slate-600">
            We use your personal information to respond to
            your enquiry. Please read our{" "}
            <Link
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#063f35] underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            {" "}to learn how we handle your information.
          </div>

          <p className="mb-6 text-sm text-slate-600">
            Fields marked * are required.
          </p>

          <fieldset
            disabled={isSubmitting}
            className="min-w-0 space-y-6"
          >

            {/* Full name */}
            <div>
              <label htmlFor="contact-name" className={labelClass}>
                Full name *
              </label>

              <input
                type="text"
                id="contact-name"
                name="fullName"
                autoComplete="name"
                required
                maxLength={100}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>

            {/* Email address */}
            <div>
              <label htmlFor="contact-email" className={labelClass}>
                Email address *
              </label>

              <input
                type="email"
                id="contact-email"
                name="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            {/* Optional phone number */}
            <div>
              <label htmlFor="contact-phone" className={labelClass}>
                Phone number{" "}
                <span className="font-normal text-slate-500">
                  (optional)
                </span>
              </label>

              <input
                type="tel"
                id="contact-phone"
                name="phone"
                autoComplete="tel"
                maxLength={30}
                placeholder="Your contact number"
                className={inputClass}
              />

              <p className="mt-2 text-sm text-slate-500">
                Include the country code for international numbers.
              </p>
            </div>

            {/* Enquiry category */}
            <div>
              <label htmlFor="contact-enquiry" className={labelClass}>
                Nature of enquiry *
              </label>

              <select
                id="contact-enquiry"
                name="enquiryType"
                defaultValue=""
                required
                className={inputClass}
              >
                <option value="" disabled>
                  Please select an option
                </option>

                {enquiryTypes.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className={labelClass}>
                Message *
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={6}
                required
                maxLength={2000}
                value={messageText}
                onChange={(event) =>
                  setMessageText(event.currentTarget.value)
                }
                aria-describedby="contact-message-help contact-message-counter"
                placeholder="How can we help you?"
                className={`${inputClass} resize-y`}
              />

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <p
                  id="contact-message-help"
                  className="text-sm text-slate-500"
                >
                  Maximum 2,000 characters
                </p>

                <p
                  id="contact-message-counter"
                  className={`text-sm font-medium ${
                    messageText.length >= 1800
                      ? "text-amber-600"
                      : "text-slate-500"
                  }`}
                >
                  {messageText.length.toLocaleString("en-GB")} / 2,000
                </p>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Please do not include passwords, financial
                details or sensitive personal information.
              </p>
            </div>
          </fieldset>

          {/* Cloudflare Turnstile */}
          <div className="mt-8 border-t border-slate-200 pt-6">
            <p className={labelClass}>
              Security verification
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              This security check helps protect our community
              from spam and automated messages.
            </p>

            {TURNSTILE_SITE_KEY ? (
              <div className="mt-4 w-full">
                <Turnstile
                  ref={turnstileRef}
                  siteKey={TURNSTILE_SITE_KEY}
                  options={{
                    action: "contact_enquiry",
                    theme: "light",
                    size: "flexible",
                    appearance: "always",
                    retry: "auto",
                    refreshExpired: "auto",
                    refreshTimeout: "auto",
                    responseField: false,
                  }}
                  onSuccess={(token) => {
                    setTurnstileToken(token);
                    setTurnstileError("");
                  }}
                  onExpire={() => {
                    setTurnstileToken("");
                    setTurnstileError(
                      "Security verification has expired. Please complete it again."
                    );
                  }}
                  onError={() => {
                    setTurnstileToken("");
                    setTurnstileError(
                      "Security verification could not be completed."
                    );
                  }}
                  onTimeout={() => {
                    setTurnstileToken("");
                    setTurnstileError(
                      "Security verification timed out. Please try again."
                    );
                  }}
                />
              </div>
            ) : (
              <p
                role="alert"
                className="mt-4 text-sm font-medium text-red-600"
              >
                Security verification is temporarily unavailable.
              </p>
            )}

            {turnstileError && (
              <div className="mt-3">
                <p
                  role="alert"
                  className="text-sm font-medium text-red-600"
                >
                  {turnstileError}
                </p>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => {
                    setTurnstileError("");
                    resetTurnstile();
                  }}
                  className="mt-2 text-sm font-semibold text-[#063f35] underline underline-offset-4 disabled:opacity-60"
                >
                  Retry security verification
                </button>
              </div>
            )}
          </div>

          {/* Submit button */}
          <div className="mt-8">
            <button
              type="submit"
              disabled={isSubmitting || !TURNSTILE_SITE_KEY}
              className="rounded-xl bg-[#063f35] px-6 py-3 font-semibold text-white transition hover:bg-[#0a5547] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send Message →"}
            </button>
          </div>

          {/* Submission status */}
          {status && (
            <div
              role={statusType === "error" ? "alert" : "status"}
              className={`mt-4 rounded-xl border px-4 py-3 text-sm font-medium leading-6 ${statusClass}`}
            >
              {status}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}