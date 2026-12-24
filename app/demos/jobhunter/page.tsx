import type { Metadata } from "next";
import { JobHunterDemo } from "@/components/JobHunterDemo";

export const metadata: Metadata = {
  title: "JobHunter | Demo de Irina D'Andrea",
  description: "Demo web de JobHunter, una app en Python para seguir postulaciones laborales.",
  alternates: { canonical: "/demos/jobhunter" },
};

export default function Page() {
  return <JobHunterDemo />;
}
