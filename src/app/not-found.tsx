import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-slate-600 dark:text-slate-400">That page could not be found.</p>
      <Link href="/" className="font-medium text-indigo-600 hover:underline">
        Go back home
      </Link>
    </main>
  );
}