import "./globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import RecaptchaProvider from "@/src/components/providers/RecaptchaProvider";
import SiteLoader from "../components/layout/SiteLoader";
import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";

const siteUrl = "https://rcls.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: "The Lex Witness 12th Annual Real Estate & Construction Legal Summit",

  description:
    "Limited Seats Left! Register Now. 12th Annual Real Estate & Construction Legal Summit, 23rd May 2026, New Delhi.",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "The Lex Witness Summit",
    title:
      "The Lex Witness 12th Annual Real Estate & Construction Legal Summit",
    description:
      "Limited Seats Left! Register Now. Join the annual Real Estate & Construction Legal Summit.",

    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "The Lex Witness Summit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "The Lex Witness 12th Annual Real Estate & Construction Legal Summit",
    description:
      "Join the Lex Witness Annual Real Estate & Construction Legal Summit.",
    images: ["/og-image.jpeg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black antialiased">
        <SiteLoader />
        <RecaptchaProvider>
          <Header />
          <main>{children}</main>
          <Toaster position="bottom-right" />
          <Footer />
        </RecaptchaProvider>
      </body>
    </html>
  );
}
