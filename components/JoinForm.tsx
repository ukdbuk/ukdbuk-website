"use client";

import { useRef, useState } from "react";
import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import Link from "next/link";
import {
  Turnstile,
  type TurnstileInstance,
} from "@marsidev/react-turnstile";

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

export default function JoinForm() {
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<
    "idle" | "loading" | "success" | "warning" | "error"
  >("idle");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [messageText, setMessageText] = useState("");

  // Turnstile security verification
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState("");
  const turnstileRef = useRef<TurnstileInstance>(null);

  const labelClass =
    "block text-sm font-semibold text-[#063f35]";

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-[#063f35] focus:ring-2 focus:ring-emerald-100";

  // Validate required UK and international phone numbers
  function validatePhone(value: string): boolean {
    const phone = value.trim();

    if (!phone) {
      setPhoneError("Please enter your phone number.");
      return false;
    }

    const parsedPhone = parsePhoneNumberFromString(phone, {
      defaultCountry: "GB",
      extract: false,
    });

    if (!parsedPhone || !parsedPhone.isValid()) {
      setPhoneError(
        "Please enter a valid phone number, including the country code for international numbers."
      );
      return false;
    }

    setPhoneError("");
    return true;
  }

  // Reset security verification for a fresh token
  function resetTurnstile() {
    setTurnstileToken("");
    turnstileRef.current?.reset();
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

        // Confirm adult membership eligibility
    if (formData.get("ageConfirmed") !== "yes") {
      setStatusType("error");
      setStatus(
        "Please confirm that you are aged 18 or over."
      );

      const ageInput = form.elements.namedItem("ageConfirmed");

      if (ageInput instanceof HTMLInputElement) {
        ageInput.focus();
      }

      return;
    }

    // Validate phone number before sending the request
    const phone = formData.get("phone")?.toString() || "";

    if (!validatePhone(phone)) {
      setStatusType("idle");
      setStatus("");

      const phoneInput = form.elements.namedItem("phone");

      if (phoneInput instanceof HTMLInputElement) {
        phoneInput.focus();
      }

      return;
    }

    // Ensure Turnstile is configured
    if (!TURNSTILE_SITE_KEY) {
      setStatusType("error");
      setStatus(
        "Security verification is temporarily unavailable. Please try again later."
      );
      return;
    }

    // Require a valid security token before submission
    if (!turnstileToken) {
      setTurnstileError(
        "Please complete the security verification before submitting."
      );

      setStatusType("idle");
      setStatus("");

      return;
    }

    // Include the security token in the request
    formData.set("cf-turnstile-response", turnstileToken);

    setTurnstileError("");
    setIsSubmitting(true);
    setStatusType("loading");
    setStatus("Sending...");

    try {
      const response = await fetch("/api/join", {
        method: "POST",
        body: formData,
      });

      const result = await response.json().catch(() => null);

      // Successful registration
      if (response.ok && result?.success === true) {
        form.reset();
        setPhoneError("");
        setMessageText("");
        setTurnstileError("");

        setStatusType("success");
        setStatus(
          "Thank you! Your request has been sent successfully."
        );

        return;
      }

      // Duplicate registration
      if (
        response.status === 409 ||
        result?.code === "DUPLICATE_EMAIL"
      ) {
        setStatusType("warning");

        setStatus(
          result?.message ||
            "Unable to complete this registration. Please contact UKDB if you have already applied."
        );

        return;
      }

      // Server-side phone validation error
      if (result?.code === "INVALID_PHONE") {
        setPhoneError(
          result?.message ||
            "Please enter a valid phone number."
        );

        setStatusType("idle");
        setStatus("");

        const phoneInput = form.elements.namedItem("phone");

        if (phoneInput instanceof HTMLInputElement) {
          phoneInput.focus();
        }

        return;
      }

      // Turnstile security verification errors
      if (
        result?.code === "TURNSTILE_REQUIRED" ||
        result?.code === "TURNSTILE_FAILED" ||
        result?.code === "TURNSTILE_UNAVAILABLE"
      ) {
        setStatusType("error");

        setStatus(
          result?.message ||
            "Security verification failed. Please try again."
        );

        return;
      }

      // Other validation or server errors
      setStatusType("error");

      setStatus(
        typeof result?.message === "string"
          ? result.message
          : "Something went wrong. Please try again."
      );
    } catch {
      setStatusType("error");

      setStatus(
        "Something went wrong. Please check your connection and try again."
      );
    } finally {
      // Turnstile tokens are single-use.
      // Obtain a fresh token after every submission attempt.
      resetTurnstile();
      setIsSubmitting(false);
    }
  }

  const statusClass = {
    idle: "",
    loading:
      "border-slate-200 bg-slate-50 text-slate-600",
    success:
      "border-emerald-200 bg-emerald-50 text-emerald-800",
    warning:
      "border-amber-200 bg-amber-50 text-amber-800",
    error:
      "border-red-200 bg-red-50 text-red-800",
  }[statusType];

  return (
    <section className="bg-[#f7faf6]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-600">
            Get Involved
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#063f35] md:text-4xl">
            Join the UKDBUK community
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Interested in becoming part of UKDBUK? Share your details
            with us and our community team will get in touch.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          aria-busy={isSubmitting}
          className="mt-10 max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
        >
         {/* Membership privacy notice */}
<div className="mb-6 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm leading-6 text-slate-600">
  We use your personal information to process your
  membership request and contact you about your membership.
  Please read our{" "}
  <Link
    href="/privacy"
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-[#063f35] underline underline-offset-4"
  >
    Privacy Policy
  </Link>
  {" "}to learn how we handle and protect your information.
</div>

          <p className="mb-6 text-sm text-slate-600">
            Fields marked * are required.
          </p>

          {/* Full name */}
          <div>
            <label htmlFor="fullName" className={labelClass}>
              Full name *
            </label>

            <input
              type="text"
              id="fullName"
              name="fullName"
              required
              maxLength={100}
              placeholder="Your full name"
              className={inputClass}
            />
          </div>

          {/* Gender */}
          <div className="mt-6">
            <label htmlFor="gender" className={labelClass}>
              Gender *
            </label>
            <select
              id="gender"
              name="gender"
              defaultValue=""
              required
              className={`${inputClass} bg-white`}
            >
              <option value="" disabled>Please select an option</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          {/* Email address */}
          <div className="mt-6">
            <label htmlFor="email" className={labelClass}>
              Email address *
            </label>

            <input
              type="email"
              id="email"
              name="email"
              required
              maxLength={254}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          {/* UK town or city */}
          <div className="mt-6">
            <label htmlFor="location" className={labelClass}>
              Town or city *
            </label>

            <input
              type="text"
              id="location"
              name="location"
              required
              maxLength={100}
              placeholder="e.g. Reading, London, Manchester"
              className={inputClass}
            />
          </div>

          {/* Phone number */}
          <div className="mt-6">
            <label htmlFor="phone" className={labelClass}>
              Phone number *
            </label>

            <input
              type="tel"
              id="phone"
              name="phone"
              required
              autoComplete="tel"
              maxLength={40}
              placeholder="e.g. 07123 456789"
              onBlur={(event) =>
                validatePhone(event.currentTarget.value)
              }
              onChange={(event) => {
                if (phoneError) {
                  validatePhone(event.currentTarget.value);
                }
              }}
              aria-invalid={Boolean(phoneError)}
              aria-describedby={
                phoneError
                  ? "phone-help phone-error"
                  : "phone-help"
              }
              className={
                phoneError
                  ? "mt-2 w-full rounded-xl border border-red-500 bg-red-50 px-4 py-3 text-slate-900 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                  : inputClass
              }
            />

            <p
              id="phone-help"
              className="mt-2 text-sm text-slate-500"
            >
              UK numbers can be entered normally. For international
              numbers, include the country code, e.g. +91.
            </p>

            {phoneError && (
              <p
                id="phone-error"
                role="alert"
                className="mt-2 text-sm font-medium text-red-600"
              >
                {phoneError}
              </p>
            )}
          </div>

          {/* Occupation */}
          <div className="mt-6">
            <label htmlFor="occupation" className={labelClass}>
              Occupation *
            </label>

            <input
              type="text"
              id="occupation"
              name="occupation"
              required
              maxLength={100}
              placeholder="e.g. Teacher, Engineer, Student, Retired"
              className={inputClass}
            />
            <p className="mt-2 text-sm text-slate-500">
              You may enter “Prefer not to say”.
            </p>
          </div>

                    {/* Connection to Uttarakhand */}
          <div className="mt-6">
            <label
              htmlFor="uttarakhandOrigin"
              className={labelClass}
            >
              Your connection to Uttarakhand *
            </label>

            <input
              type="text"
              id="uttarakhandOrigin"
              name="uttarakhandOrigin"
              required
              maxLength={150}
              placeholder="e.g. Almora, Dehradun, cultural interest"
              className={inputClass}
            />

            <p className="mt-2 text-sm text-slate-500">
              You can enter your hometown, district, family
              connection or cultural interest. Please avoid
              sharing sensitive personal information. You may enter
              “Prefer not to say”.
            </p>
          </div>

          {/* Area of interest */}
          <div className="mt-6">
            <label htmlFor="interest" className={labelClass}>
              How would you like to get involved? *
            </label>

            <select
              id="interest"
              name="interest"
              defaultValue=""
              required
              className={`${inputClass} bg-white`}
            >
              <option value="" disabled>
                Please select an option
              </option>

              <option value="community">
                Join the community
              </option>

              <option value="events">
                Attend events
              </option>

              <option value="volunteer">
                Volunteer with UKDBUK
              </option>

              <option value="culture">
                Support cultural activities
              </option>

              <option value="other">Other</option>
            </select>
          </div>

          {/* Message */}
          <div className="mt-6">
            <label htmlFor="message" className={labelClass}>
              Message{" "}
              <span className="font-normal text-slate-500">
                (optional)
              </span>
            </label>

            <textarea
              id="message"
              name="message"
              rows={4}
              maxLength={2000}
              value={messageText}
              onChange={(event) =>
                setMessageText(event.currentTarget.value)
              }
              aria-describedby="message-help message-counter"
              placeholder="Tell us a little about yourself or how you would like to get involved..."
              className={`${inputClass} resize-none`}
            />

            {/* Live message character counter */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p
                id="message-help"
                className="text-sm text-slate-500"
              >
                Maximum 2,000 characters
              </p>

              <p
                id="message-counter"
                className={`text-sm font-medium ${
                  messageText.length >= 1800
                    ? "text-amber-600"
                    : "text-slate-500"
                }`}
              >
                {messageText.length.toLocaleString("en-GB")} / 2,000
              </p>
            </div>
          </div>

          {/* Cloudflare Turnstile security verification */}
          <div className="mt-8 border-t border-slate-200 pt-6">
            <p className={labelClass}>
              Security verification
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              This security check helps protect our community
              from spam and automated registrations.
            </p>

            {TURNSTILE_SITE_KEY ? (
              <div className="mt-4 w-full">
                <Turnstile
                  ref={turnstileRef}
                  siteKey={TURNSTILE_SITE_KEY}
                  options={{
  action: "membership_join",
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
                      "Security verification could not be completed. Please try again."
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
                Please try again later.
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

                    {/* Adult membership eligibility */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <label
              htmlFor="ageConfirmed"
              className="flex cursor-pointer items-start gap-3"
            >
              <input
                type="checkbox"
                id="ageConfirmed"
                name="ageConfirmed"
                value="yes"
                required
                aria-describedby="age-confirmation-help"
                className="mt-1 h-5 w-5 shrink-0 accent-[#063f35]"
              />

              <span className="text-sm font-semibold text-[#063f35]">
                I confirm that I am aged 18 or over.
              </span>
            </label>

            <p
              id="age-confirmation-help"
              className="mt-2 pl-8 text-sm text-slate-500"
            >
              You must be aged 18 or over to register
              for UKDBUK membership.
            </p>
          </div>

          {/* Submit button */}
          <div className="mt-8">
            <button
              type="submit"
              disabled={
                isSubmitting || !TURNSTILE_SITE_KEY
              }
              className="rounded-xl bg-[#063f35] px-6 py-3 font-semibold text-white transition hover:bg-[#0a5547] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Join UKDBUK →"}
            </button>
          </div>

          {/* Submission status */}
          {status && (
            <div
              role={
                statusType === "error" ||
                statusType === "warning"
                  ? "alert"
                  : "status"
              }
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
