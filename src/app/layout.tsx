import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://khaled-abidi-tech.github.io";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Khaled Abidi | Software Developer & CO-OP Candidate",
  description:
    "Bilingual portfolio of Khaled Abidi, a Computer Programming student at Collège La Cité in Ottawa, available for CO-OP from May to December 2027.",
  applicationName: "Khaled Abidi Portfolio",
  authors: [{ name: "Khaled Abidi" }],
  keywords: [
    "Khaled Abidi",
    "software developer",
    "CO-OP",
    "Ottawa",
    "Collège La Cité",
    "C#",
    "Android",
    "Kotlin",
    "SQL",
  ],
  openGraph: {
    title: "Khaled Abidi | Software Developer",
    description:
      "Computer Programming student in Ottawa, available for CO-OP from May to December 2027.",
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: "Khaled Abidi Portfolio",
    alternateLocale: ["fr_CA"],
    images: [{ url: "/social-preview.jpg", width: 1200, height: 630, alt: "Khaled Abidi — Software development CO-OP portfolio, May–December 2027" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/social-preview.jpg"],
    title: "Khaled Abidi | Software Developer",
    description:
      "Bilingual portfolio, Android and SQL projects, and CO-OP availability for 2027.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
