import type { Metadata } from "next";
import JobTrack from "./JobTrack";

export const metadata: Metadata = {
  title: "JobTrack | Khaled Abidi",
  description: "Bilingual co-op application tracker prototype with React and optional local ASP.NET Core and PostgreSQL integration.",
  alternates: { canonical: "/jobtrack/" },
};

export default function JobTrackPage() {
  return <JobTrack />;
}
