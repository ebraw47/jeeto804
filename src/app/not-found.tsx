import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="section-eyebrow">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold md:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-gray-300">
        The page you requested is not part of the JEETO804 APK guide. Return home or
        download the app.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded-xl border border-accent/30 bg-secondary px-5 py-3 font-semibold text-accent"
        >
          Back to home
        </Link>
        <DownloadButton />
      </div>
    </div>
  );
}
