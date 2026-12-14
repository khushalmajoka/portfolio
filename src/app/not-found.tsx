import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-4">
        <Link href="/" className="text-accent underline underline-offset-4">
          Back to the home page
        </Link>
      </p>
    </main>
  );
}
