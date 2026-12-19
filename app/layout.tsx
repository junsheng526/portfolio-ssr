import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.junshengdev.com"),
  title: "Jun Sheng · Frontend Engineer",
  description:
    "Jun Sheng is a Frontend Engineer specializing in scalable web and mobile applications, micro-frontends, clean architecture, and fluid UX using Vue.js, React, and TypeScript.",
  keywords: [
    "Jun Sheng",
    "Frontend Engineer",
    "Frontend Developer",
    "Micro-Frontends",
    "Vue.js Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "Kuala Lumpur",
  ],
  authors: [{ name: "Jun Sheng" }],
  creator: "Jun Sheng",
  openGraph: {
    title: "Jun Sheng · Frontend Engineer",
    description:
      "Frontend Engineer specializing in scalable web and mobile applications, micro-frontends, and clean architecture.",
    url: "https://www.junshengdev.com/",
    siteName: "Jun Sheng",
    images: [
      {
        url: "/images/hero-image.png",
        width: 1200,
        height: 630,
        alt: "Jun Sheng — Frontend Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jun Sheng · Frontend Engineer",
    description:
      "Frontend Engineer focusing on clean architecture, maintainable code, and great user experience.",
    images: ["/images/hero-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "PKi6uptErITQMi-7ukLOFBZk_keBDUIl2XqPSOvZBTk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#0A0A0C] text-[#F4F4F5] font-sans antialiased selection:bg-[#38BDF8]/25 selection:text-[#F4F4F5]">
        {children}
      </body>
    </html>
  );
}
