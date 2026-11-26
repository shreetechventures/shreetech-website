import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";

import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Footer from "@/components/footer";
import OrganizationSchema from "@/components/seo/OrganizationSchema";

import { seo } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { ogImage } from "@/lib/seo";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563EB",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: seo.defaultTitle,
    template: seo.titleTemplate,
  },

  description: seo.description,
  keywords: seo.keywords,
  applicationName: siteConfig.shortName,

  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,

  alternates: {
    canonical: siteConfig.url,
  },

  // Stops phones from turning random numbers into links; real ones are marked up.
  formatDetection: { telephone: false, email: false, address: false },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: seo.defaultTitle,
    description: seo.description,
    images: [ogImage],
  },

  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.description,
    images: [ogImage.url],
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <OrganizationSchema />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <AnnouncementBar />
        <Navbar />

        <main id="main-content">{children}</main>

        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
