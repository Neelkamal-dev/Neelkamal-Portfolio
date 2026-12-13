import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfb" },
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Neel Kamal — Full-Stack Software Engineer & AI Systems Developer",
  description:
    "Personal developer portfolio of Neel Kamal. Building resilient full-stack web architectures, real-time collaboration platforms, and production-ready agentic AI systems.",
  keywords: [
    "Neel Kamal",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Engineer",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "Gemini API",
    "FastAPI",
    "LangGraph",
    "Redis",
    "Socket.IO",
  ],
  authors: [{ name: "Neel Kamal" }],
  creator: "Neel Kamal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/Neelkamal-dev",
    title: "Neel Kamal — Full-Stack Software Engineer & AI Systems Developer",
    description:
      "Building resilient full-stack web architectures, real-time collaboration platforms, and production-ready agentic AI systems.",
    siteName: "Neel Kamal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neel Kamal — Full-Stack Software Engineer & AI Systems Developer",
    description:
      "Building resilient full-stack web architectures, real-time collaboration platforms, and production-ready agentic AI systems.",
    creator: "@Neelkamal_dev",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
