import type { Metadata } from "next";
import { Library } from "@/components/resources/library";

export const metadata: Metadata = { title: "Resources", description: "Courses, documentation and books recommended by the AI engineering roadmap." };

export default function ResourcesPage() {
  return (
    <div className="wrap py-14">
      <h1 className="display h1">Resource library</h1>
      <p className="lead mb-10 mt-4">Every resource in the original roadmap, with its stated cost and duration. Technology and type labels were added to support filtering.</p>
      <Library />
    </div>
  );
}
