import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28">
      <h1 className="display h1">This page is not on the roadmap.</h1>
      <p className="lead mt-4">Check the address, or go back to the six steps.</p>
      <Link href="/roadmap/" className="btn btn-primary mt-8">Open the roadmap</Link>
    </div>
  );
}
