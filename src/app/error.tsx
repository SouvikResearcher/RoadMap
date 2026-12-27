"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap py-28">
      <h1 className="display h2">This page failed to load.</h1>
      <p className="lead mt-4">Your saved progress is not affected. Try loading the page again.</p>
      <button onClick={reset} className="btn btn-primary mt-8">Try again</button>
    </div>
  );
}
