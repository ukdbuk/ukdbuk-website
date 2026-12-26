import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | UKDBUK",
  description: "How UKDBUK uses and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-4 text-4xl font-bold">
        Privacy Policy
      </h1>

      <p className="mb-8 text-gray-600">
        Uttarakhandi Didi Bhula in UK (UKDBUK)
      </p>

      <div className="space-y-6 leading-relaxed">

        <p className="mb-6 text-sm text-gray-500">
          Effective from 1 January 2027
        </p>

        <p>
          UKDBUK is a voluntary community organisation.
          We respect your privacy and are committed to
          protecting your personal information.
        </p>

        <section>
          <h2 className="mb-2 text-xl font-semibold">
            Information we collect
          </h2>

          <p>
            When you register, we collect your name, gender
            selection, email address, telephone number,
            town or city, occupation, connection to
            Uttarakhand and community interests.
            These registration fields are required.
            Providing an additional message is optional.
          </p>

          <p className="mt-2">
            You may select &quot;Prefer not to say&quot;
            if you do not wish to disclose your gender.
            You may also enter &quot;Prefer not to say&quot;
            for your occupation or connection to Uttarakhand.
          </p>

          <p className="mt-2">
            When you use our Contact Us form, we collect
            your name, email address, nature of enquiry
            and message. Providing your telephone number
            is optional. We also record the submission
            date and the status of your enquiry.
          </p>

          <p className="mt-2">
            Technical information, including IP addresses,
            may be processed for website security.
          </p>

          <p className="mt-2">
            Please do not include passwords, financial
            details or sensitive personal information
            in your registration details or enquiries.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">
            Membership eligibility
          </h2>

          <p>
            Membership registration is restricted to
            individuals aged 18 or over and living in UK. Applicants must
            confirm their eligibility when registering.
            We do not request dates of birth or identity
            documents as part of membership registration.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">
            How we use your information
          </h2>

          <p>
            We use your information to process membership
            requests, maintain membership records, communicate
            about your membership, plan community activities,
            identify volunteering opportunities, respond to
            enquiries and prevent website abuse.
          </p>

          <p className="mt-2">
            Email addresses and telephone numbers are used
            for membership-related communication.
            Information about occupation, connection to
            Uttarakhand and community interests helps us
            understand our community and identify suitable
            activities and volunteering opportunities.
          </p>

          <p className="mt-2">
            Gender information helps us understand the
            composition of our community and plan inclusive
            community activities. Your gender selection
            does not determine your membership eligibility.
          </p>

          <p className="mt-2">
            Information submitted through our Contact Us
            form is used to respond to your enquiry,
            manage related correspondence and take
            appropriate follow-up action.
            Submitting an enquiry does not automatically
            register you as a member.
          </p>

          <p className="mt-2">
            We do not send marketing or promotional emails.
          </p>

          <p className="mt-2">
            Our proposed lawful basis is legitimate interests
            in administering our community organisation,
            responding to enquiries and protecting our
            website, subject to assessment before launch.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">
            Data storage and security
          </h2>

          <p>
            Membership records and contact enquiries are
            intended to be accessible only to authorised
            committee members.
            We use Google services for membership records,
            contact enquiry records and email notifications,
            and Cloudflare for website hosting and security,
            including Turnstile.
          </p>

          <p className="mt-2">
            Contact enquiries are stored separately from
            membership registrations in Google Sheets.
            Email notifications containing enquiry details
            are sent to our community email account.
          </p>

          <p className="mt-2">
            These providers may process information outside
            the UK. Applicable international transfer
            safeguards are being reviewed before launch.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">
            How long we keep your information
          </h2>

          <p>
            We aim to retain personal information only for as
            long as necessary for membership administration,
            enquiry management and applicable legal obligations.
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>Active members:</strong> for the duration
              of their membership.
            </li>

            <li>
              <strong>Former members:</strong> for up to
              12 months after their membership ends.
            </li>

            <li>
              <strong>
                Unsuccessful or withdrawn applications:
              </strong>
              {" "}for up to 6 months after the application
              is closed.
            </li>

            <li>
              <strong>Contact enquiries:</strong> for up to
              6 months after the enquiry is resolved or
              closed, including associated email correspondence.
            </li>

            <li>
              <strong>Development and test records:</strong>
              {" "}deleted when testing is completed.
            </li>
          </ul>

          <p className="mt-2">
            Personal information will be securely deleted or
            anonymised when it is no longer required, unless
            there is a justified legal or administrative reason
            to retain it for longer.
          </p>

          <p className="mt-2">
            These retention arrangements are subject to
            committee approval before launch.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">
            Your rights
          </h2>

          <p>
            Depending on the circumstances, you have the
            right to access, correct, delete or restrict
            the processing of your personal information.
          </p>

          <p className="mt-3 font-semibold">
            Right to object
          </p>

          <p>
            You have the right to object to processing
            based on legitimate interests on grounds
            relating to your particular situation.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">
            Contact us
          </h2>

          <p>
            For privacy enquiries or to exercise your rights,
            please contact{" "}
            <a
              href="mailto:ukdbuk@gmail.com"
              className="underline"
            >
              ukdbuk@gmail.com
            </a>.
          </p>

          <p className="mt-2">
            You also have the right to complain to the
            Information Commissioner&apos;s Office at{" "}
            <a
              href="https://ico.org.uk/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              www.ico.org.uk
            </a>.
          </p>
        </section>

        <div className="border-t pt-6">
          <Link href="/" className="font-medium underline">
            Return to homepage
          </Link>
        </div>

      </div>
    </main>
  );
}