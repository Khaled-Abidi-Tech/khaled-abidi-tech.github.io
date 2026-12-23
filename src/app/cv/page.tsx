import type { Metadata } from "next";
import CvPage from "@/components/CvPage";

export const metadata: Metadata = {
  title: "CV | Khaled Abidi",
  description:
    "Bilingual printable and ATS-friendly CV of Khaled Abidi, Computer Programming student available May–December 2027 for software development CO-OP.",
  alternates: { canonical: "/cv/" },
  openGraph: {
    title: "CV | Khaled Abidi",
    description: "Download the English or French CV of Khaled Abidi, a software development CO-OP candidate in Ottawa.",
    type: "website",
    url: "/cv/",
    siteName: "Khaled Abidi Portfolio",
    locale: "en_CA",
    alternateLocale: ["fr_CA"],
    images: [{ url: "/social-preview.jpg", width: 1200, height: 630, alt: "Khaled Abidi — Software development CO-OP portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CV | Khaled Abidi",
    description: "English and French CVs, including ATS-friendly PDFs.",
    images: ["/social-preview.jpg"],
  },
};

export default function Page() {
  return <CvPage />;
}
