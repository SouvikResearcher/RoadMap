import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/dashboard";

export const metadata: Metadata = { title: "Dashboard", description: "Your roadmap completion, next topic and recent learning activity." };

export default function DashboardPage() {
  return (
    <div className="wrap py-14">
      <h1 className="display h1 mb-10">Your learning dashboard</h1>
      <Dashboard />
    </div>
  );
}
