import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://AllFastApp.com"),
  title: {
    default: "AllFastApp | Find Your Dream Job & Build Your Career",
    template: "%s | AllFastApp",
  },
  description: "India's leading job portal connecting talented professionals with top companies. Search thousands of jobs, get career advice, and find your perfect role today.",
  keywords: [
    "jobs", "career", "job search", "employment", "job portal", 
    "career platform", "job openings", "hiring", "recruitment", "India jobs"
  ],
  authors: [{ name: "AllFastApp Team" }],
  creator: "AllFastApp",
  publisher: "AllFastApp",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://AllFastApp.com",
    siteName: "AllFastApp",
    title: "AllFastApp | Find Your Dream Job",
    description: "India's leading job portal connecting talented professionals with top companies.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AllFastApp - Find Your Dream Job",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AllFastApp | Find Your Dream Job",
    description: "India's leading job portal connecting talented professionals with top companies.",
    images: ["/twitter-image.jpg"],
    creator: "@AllFastApp",
    site: "@AllFastApp",
  },
  alternates: {
    canonical: "https://AllFastApp.com",
    languages: {
      "en-US": "https://AllFastApp.com/en",
      "hi-IN": "https://AllFastApp.com/hi",
    },
  },
  category: "jobs",
  classification: "Job Portal, Career Platform",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
};