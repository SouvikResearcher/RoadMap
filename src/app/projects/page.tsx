import type { Metadata } from "next";
import { ProjectList } from "@/components/projects/project-list";

export const metadata: Metadata = { title: "Projects", description: "Practical projects for each stage of the AI engineering roadmap." };

export default function ProjectsPage() {
  return (
    <div className="wrap py-14">
      <h1 className="display h1">Project library</h1>
      <p className="lead mb-10 mt-4">Build something at every step. Original and suggested projects are listed separately.</p>
      <ProjectList />
    </div>
  );
}
