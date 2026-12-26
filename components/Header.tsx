
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Our Team", href: "/team" },
  { name: "Events", href: "/events" },
  { name: "Festival Calendar", href: "/festivals" },
  { name: "Gallery", href: "/gallery" },
  { name: "Discover Uttarakhand", href: "/uttarakhand" },
  { name: "Community", href: "/community" },
  { name: "Donate", href: "/donate" },
  { name: "Contact Us", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname?.startsWith(`${href}/`)
    );
  }

  return (
    <header className="bg-[#063f35] text-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6">

        {/* Logo and brand */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/ukdb-logo.png"
            alt="UKDBUK Logo"
            width={90}
            height={90}
            className="h-14 w-14 object-contain sm:h-20 sm:w-20"
            priority
          />

          <div>
            <p className="text-2xl font-bold tracking-tight sm:text-3xl">
              UKDBUK
            </p>

            <p className="text-xs text-emerald-100 sm:text-sm">
              Uttarakhandi Didi Bhula in UK
            </p>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-3 text-sm font-medium min-[1400px]:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname === item.href ? "page" : undefined
              }
              className={`relative whitespace-nowrap py-2 transition-colors ${
                isActive(item.href)
                  ? "font-semibold text-orange-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-orange-400"
                  : "text-white hover:text-orange-400"
              }`}
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/join"
            aria-current={
              pathname === "/join" ? "page" : undefined
            }
            className={`whitespace-nowrap rounded-full bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-500 ${
              isActive("/join")
                ? "ring-2 ring-orange-300 ring-offset-2 ring-offset-[#063f35]"
                : ""
            }`}
          >
            Join Us
          </Link>
        </nav>

        {/* Mobile and tablet navigation */}
        <details
          key={pathname}
          className="group relative shrink-0 min-[1400px]:hidden"
        >
          <summary
            aria-label="Toggle navigation menu"
            className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-emerald-600 px-3 py-2 transition hover:bg-emerald-800 [&::-webkit-details-marker]:hidden"
          >
            <span className="text-sm font-medium">
              Menu
            </span>

            {/* Menu icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-6 w-6 group-open:hidden"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>

            {/* Close icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="hidden h-6 w-6 group-open:block"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </summary>

          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-full z-50 mt-3 max-h-[calc(100dvh-7rem)] w-64 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-emerald-700 bg-[#063f35] p-3 shadow-xl"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  pathname === item.href ? "page" : undefined
                }
                className={`block rounded-lg border-l-2 px-4 py-3 text-sm transition ${
                  isActive(item.href)
                    ? "border-orange-400 bg-emerald-800 font-semibold text-orange-300"
                    : "border-transparent font-medium text-white hover:bg-emerald-800 hover:text-orange-300"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/join"
              aria-current={
                pathname === "/join" ? "page" : undefined
              }
              className={`mt-3 block rounded-full bg-orange-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-orange-500 ${
                isActive("/join")
                  ? "ring-2 ring-orange-300 ring-offset-2 ring-offset-[#063f35]"
                  : ""
              }`}
            >
              Join Us
            </Link>
          </nav>
        </details>

      </div>
    </header>
  );
}
