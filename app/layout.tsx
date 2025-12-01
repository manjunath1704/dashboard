import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dashboard - Next.js Admin Panel",
    template: "%s | Dashboard",
  },
  description:
    "Modern, high-performance admin dashboard built with Next.js 16, TypeScript, TailwindCSS, and ShadCN UI. Features role-based authentication, real-time metrics, virtualized tables, and dark mode.",
  keywords: [
    "Next.js",
    "Dashboard",
    "Admin Panel",
    "TypeScript",
    "TailwindCSS",
    "ShadCN UI",
    "React",
    "Authentication",
    "Real-time",
    "WebSocket",
    "Dark Mode",
  ],
  authors: [{ name: "Your Name" }],
  creator: "Your Name",
  publisher: "Your Company",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-dashboard.vercel.app",
    title: "Dashboard - Next.js Admin Panel",
    description:
      "Modern admin dashboard with authentication, real-time metrics, and advanced data tables.",
    siteName: "Dashboard",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dashboard Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dashboard - Next.js Admin Panel",
    description:
      "Modern admin dashboard with authentication, real-time metrics, and advanced data tables.",
    images: ["/og-image.png"],
    creator: "@yourusername",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
