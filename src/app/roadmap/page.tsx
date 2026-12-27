import type { Metadata } from "next";
import { RoadmapView } from "@/components/roadmap/roadmap-view";
import { totalWeeks } from "@/data/roadmap";

export const metadata: Metadata = { title: "Roadmap", description: "Six connected steps from Python and Git to deploying and monitoring AI systems." };

export default function RoadmapPage() {
  return (
    <div className="wrap py-14">
      <h1 className="display h1">The six-step roadmap</h1>
      <p className="lead mb-12 mt-4">Each step builds on the one before. Plan for {totalWeeks[0]} to {totalWeeks[1]} weeks in total.</p>
      <RoadmapView />
    </div>
  );
}
