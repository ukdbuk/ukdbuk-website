
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#063f35] text-white">
      <div className="mx-auto max-w-7xl px-6 py-5 text-center">
        <div className="mb-3">
          <Link
            href="/privacy"
            className="text-sm text-white/80 underline underline-offset-4 transition hover:text-white"
          >
            Privacy Policy
          </Link>
        </div>

        <p className="text-sm text-white/80">
          Developed and managed by:{" "}
          <span className="font-medium text-white">
            Pandit Laxmi Kant Joshi
          </span>
        </p>
      </div>
    </footer>
  );
}
