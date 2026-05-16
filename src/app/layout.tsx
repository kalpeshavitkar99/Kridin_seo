import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kridinify: AI-Powered Websites & Marketing for Gen Z Brands",
    template: "%s | Kridinify",
  },
  description:
    "We build AI-powered websites that evolve with trends. Get full-stack MVP development, digital marketing, and the TrendSync AI engine to keep your brand viral-ready. Built for Gen Z startups & creators in India.",
  keywords: [
    "AI website development",
    "Gen Z marketing agency",
    "MVP development Mumbai",
    "digital marketing Maharashtra",
    "web design for startups",
    "TrendSync Engine",
    "AI web platform",
    "social-first websites",
    "Kridinify",
    "website development India",
  ],
  authors: [{ name: "Kridinify Tech", url: "https://kridinifytech.in" }],
  openGraph: {
    title: "Kridinify: AI-Powered Websites for Gen Z Brands",
    description:
      "We build AI-powered websites that evolve with trends. Get full-stack MVP development, digital marketing, and the TrendSync AI engine.",
    url: "https://kridinifytech.in",
    siteName: "Kridinify",
    images: "/cp_background.png", // Use an image from your site for social sharing
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kridinify: AI-Powered Websites for Gen Z Brands",
    description:
      "We build AI-powered websites that evolve with trends. Get full-stack MVP development, digital marketing, and the TrendSync AI engine.",
    creator: "@officialkridin",
    images: "/cp_background.png",
  },
  metadataBase: new URL('https://kridinifytech.in'),
  alternates: {
    canonical: './',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="antialiased bg-black text-gray-100 min-h-screen flex flex-col">
        <AuthProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}