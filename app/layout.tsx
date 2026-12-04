import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UKDBUK | Uttarakhandi Didi Bhula in UK",
  description:
    "Connecting the Uttarakhandi community across the United Kingdom, celebrating our culture, heritage, traditions and community spirit.",
  applicationName: "UKDBUK",
  openGraph: {
    title: "UKDBUK | Uttarakhandi Didi Bhula in UK",
    description:
      "Connecting communities, celebrating Uttarakhandi culture and preserving our heritage across the United Kingdom.",
    siteName: "UKDBUK",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}