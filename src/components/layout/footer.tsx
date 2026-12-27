import Link from "next/link";
import { sourceTitle } from "@/data/source.generated";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line py-10 text-sm text-muted">
      <div className="wrap flex flex-col justify-between gap-4 sm:flex-row">
        <p className="max-w-xl">Roadmap content comes from the source document “{sourceTitle}”. Explanations, tasks and projects marked as suggested were added for this site.</p>
        <nav aria-label="Footer" className="flex gap-5">
          <Link href="/roadmap/" className="link">Roadmap</Link>
          <Link href="/dashboard/" className="link">Your progress</Link>
        </nav>
      </div>
    </footer>
  );
}
