import type { Metadata } from "next";
import CvPage from "@/components/CvPage";

export const metadata: Metadata = {
  title: "Bilingual CV | Khaled Abidi",
  description:
    "English and French CV for Khaled Abidi, a Computer Programming student and Ottawa-area software developer available for CO-OP from May to December 2027.",
};

export default function Page() {
  return <CvPage />;
}
