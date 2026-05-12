import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/app/ClientLayout";
import InstallPrompt from "@/app/components/InstallPrompt"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.AllFastApp.in"),

  title: {
    default: "AllFastApp - Find Jobs & Hire Talent",
    template: "%s | AllFastApp",
  },

  description:
    "AllFastApp is a career growth platform where job seekers find jobs and employers hire top talent across India.",

  keywords: [
    "jobs in india",
    "hire employees",
    "job portal",
    "career growth",
    "AllFastApp",
    "latest jobs",
    "private jobs",
  ],

  authors: [{ name: "AllFastApp Team", url: "https://www.AllFastApp.in" }],
  creator: "AllFastApp",
  publisher: "AllFastApp",

  // 👇 PWA Manifest Link
  manifest: "/manifest.json",

  // 👇 Icons for PWA
  icons: {
    icon: [
      { url: "/icons/icon-72x72.png", sizes: "72x72", type: "image/png" },
      { url: "/icons/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/icon-128x128.png", sizes: "128x128", type: "image/png" },
      { url: "/icons/icon-144x144.png", sizes: "144x144", type: "image/png" },
      { url: "/icons/icon-152x152.png", sizes: "152x152", type: "image/png" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-384x384.png", sizes: "384x384", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-152x152.png", sizes: "152x152", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },

  // 👇 Apple Web App Support
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "AllFastApp",
  },

  openGraph: {
    title: "AllFastApp - Find Jobs & Hire Talent",
    description:
      "Discover top job opportunities and hire the best talent with AllFastApp.",
    url: "https://www.AllFastApp.in",
    siteName: "AllFastApp",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AllFastApp Career Platform",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "AllFastApp - Career Growth Platform",
    description:
      "Find jobs, hire talent and grow your career with AllFastApp.",
    images: ["/og-image.jpg"],
    creator: "@AllFastApp",
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://www.AllFastApp.in",
  },

  // 👇 Social Profiles (Important for Google Knowledge Panel)
  other: {
    "facebook:page": "https://www.facebook.com/AllFastApp",
    "instagram:profile": "https://www.instagram.com/AllFastApp",
    "linkedin:profile": "https://www.linkedin.com/company/AllFastApp",
    "twitter:profile": "https://twitter.com/AllFastApp",
    "youtube:channel": "https://www.youtube.com/@AllFastApp",
  },
};

// 👇 Viewport Configuration for PWA (Separate export in Next.js 14+)
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#2563EB",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        {/* PWA Meta Tags */}
        <meta name="application-name" content="AllFastApp" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="AllFastApp" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#2563EB" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        
        {/* PWA Theme Colors */}
        <meta name="theme-color" content="#2563EB" />
        <meta name="msapplication-navbutton-color" content="#2563EB" />
        
        {/* Apple Touch Icon */}
        <link rel="apple-touch-icon" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-192x192.png" />
        
        {/* Shortcut Icon */}
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        
        {/* PWA Manifest Link (redundant but safe) */}
        <link rel="manifest" href="/manifest.json" />
        
        {/* PWA Service Worker Registration Fallback */}
        <link rel="service-worker" href="/sw.js" />
        
        {/* PWA Splash Screen Images for iOS */}
        <link 
          rel="apple-touch-startup-image" 
          href="/icons/splash/launch-640x1136.png" 
          media="(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2)"
        />
        <link 
          rel="apple-touch-startup-image" 
          href="/icons/splash/launch-750x1334.png" 
          media="(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2)"
        />
        <link 
          rel="apple-touch-startup-image" 
          href="/icons/splash/launch-1242x2208.png" 
          media="(device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3)"
        />
        <link 
          rel="apple-touch-startup-image" 
          href="/icons/splash/launch-1125x2436.png" 
          media="(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3)"
        />
        <link 
          rel="apple-touch-startup-image" 
          href="/icons/splash/launch-1170x2532.png" 
          media="(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3)"
        />
        
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="bg-gray-100 flex flex-col min-h-screen">
        <ClientLayout>
          {children}
          <InstallPrompt />
        </ClientLayout>
      </body>
    </html>
  );
}