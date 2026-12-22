import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://khaledabidi42-lgtm.github.io";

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
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Khaled Abidi | Software Developer & CO-OP Candidate",
  description:
    "Bilingual EN/FR software portfolio for Khaled Abidi, a Computer Programming student in Ottawa building verified C#/.NET, SQL, Android, and web case studies. Available for CO-OP from May to December 2027.",
  applicationName: "Khaled Abidi Portfolio",
  authors: [{ name: "Khaled Abidi" }],
  keywords: [
    "Khaled Abidi",
    "software developer",
    "CO-OP",
    "Ottawa",
    "Collège La Cité",
    "C#",
    ".NET",
    "Android",
    "Kotlin",
    "SQL",
    "SQL Server",
    "React",
    "Next.js",
    "TypeScript",
  ],
  openGraph: {
    title: "Khaled Abidi | Software Developer",
    description:
      "Bilingual C#/.NET, SQL, Android, and web case studies. Available for an Ottawa-area CO-OP from May to December 2027.",
    type: "website",
    locale: "en_CA",
    url: siteUrl,
    siteName: "Khaled Abidi Portfolio",
    images: [
      {
        url: "/social-card.png",
        width: 1200,
        height: 630,
        alt: "Khaled Abidi software developer portfolio and CO-OP availability",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Khaled Abidi | Software Developer",
    description:
      "Bilingual portfolio, Android and SQL projects, and CO-OP availability for 2027.",
    images: ["/social-card.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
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
