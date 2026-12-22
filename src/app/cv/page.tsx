import type { Metadata } from "next";
import CvPage from "@/components/CvPage";

export const metadata: Metadata = {
  title: "CV | Khaled Abidi",
  description:
    "Printable CV of Khaled Abidi, Computer Programming student available for CO-OP in 2027.",
};

export default function Page() {
  return <CvPage />;
}
