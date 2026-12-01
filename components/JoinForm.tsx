
"use client";

import { useState } from "react";

export default function JoinForm() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const labelClass =
    "block text-sm font-semibold text-[#063f35]";

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-[#063f35] focus:ring-2 focus:ring-emerald-100";

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setStatus("Sending...");

    try {
      const response = await fetch("/api/join", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        form.reset();
        setStatus(
          "Thank you! Your request has been sent successfully."
        );
      } else {
        setStatus("Something went wrong. Please try again.");
      }
    } catch {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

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
          className="mt-10 max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          {/* Full name */}
          <div>
            <label htmlFor="fullName" className={labelClass}>
              Full name
            </label>

            <input
              type="text"
              id="fullName"
              name="fullName"
              required
              placeholder="Your full name"
              className={inputClass}
            />
          </div>

          {/* Email address */}
          <div className="mt-6">
            <label htmlFor="email" className={labelClass}>
              Email address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          {/* UK town or city */}
          <div className="mt-6">
            <label htmlFor="location" className={labelClass}>
              Town or city
            </label>

            <input
              type="text"
              id="location"
              name="location"
              required
              placeholder="e.g. Reading, London, Manchester"
              className={inputClass}
            />
          </div>

          {/* Phone number */}
          <div className="mt-6">
            <label htmlFor="phone" className={labelClass}>
              Phone number{" "}
              <span className="font-normal text-slate-500">
                (optional)
              </span>
            </label>

            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="e.g. 07123 456789"
              className={inputClass}
            />
          </div>

          {/* Occupation */}
          <div className="mt-6">
            <label htmlFor="occupation" className={labelClass}>
              Occupation{" "}
              <span className="font-normal text-slate-500">
                (optional)
              </span>
            </label>

            <input
              type="text"
              id="occupation"
              name="occupation"
              placeholder="e.g. Teacher, Engineer, Student, Retired"
              className={inputClass}
            />
          </div>

          {/* Uttarakhand origin */}
          <div className="mt-6">
            <label
              htmlFor="uttarakhandOrigin"
              className={labelClass}
            >
              Where in Uttarakhand are you from?{" "}
              <span className="font-normal text-slate-500">
                (optional)
              </span>
            </label>

            <input
              type="text"
              id="uttarakhandOrigin"
              name="uttarakhandOrigin"
              placeholder="e.g. Almora, Pithoragarh, Dehradun"
              className={inputClass}
            />

            <p className="mt-2 text-sm text-slate-500">
              You can enter your village, town or district of origin.
            </p>
          </div>

          {/* Area of interest */}
          <div className="mt-6">
            <label htmlFor="interest" className={labelClass}>
              How would you like to get involved?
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
              placeholder="Tell us a little about yourself or how you would like to get involved..."
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Submit button */}
          <div className="mt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-[#063f35] px-6 py-3 font-semibold text-white transition hover:bg-[#0a5547] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Join UKDBUK →"}
            </button>
          </div>

          {/* Submission status */}
          {status && (
            <p
              role="status"
              className="mt-4 font-medium text-[#063f35]"
            >
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
