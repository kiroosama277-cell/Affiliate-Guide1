import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Cairo, Inter, Geist } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const siteUrl = "https://affiliate-guide-pos3.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Affiliate Guide — Everything explained visually",
    template: "%s | Affiliate Guide",
  },
  description:
    "A premium interactive guide for affiliates. Every process explained through beautiful animated scenes — no docs, no chatbots, just visual storytelling.",
  keywords: ["Affiliate", "Guide", "Interactive", "Animation", "Visual", "1xPartners"],
  authors: [{ name: "Affiliate Guide" }],
  creator: "Affiliate Guide",
  publisher: "Affiliate Guide",
  applicationName: "Affiliate Guide",
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  // Favicon — new 1xPartners logo
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Affiliate Guide",
    description: "Everything explained visually.",
    type: "website",
    url: siteUrl,
    siteName: "Affiliate Guide",
    locale: "ar_AR",
    alternateLocale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Affiliate Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Affiliate Guide",
    description: "Everything explained visually.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#08080A" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Security: Content Security Policy meta tag as additional layer */}
        {/* Primary CSP is set via next.config.ts headers */}
      </head>
      <body
        className={`${geist.variable} ${inter.variable} ${cairo.variable} antialiased bg-background text-foreground font-sans overflow-x-hidden`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
