import Link from "next/link";
import { BRAND, DOWNLOAD_URL, FACEBOOK_URL, SITE_DOMAIN } from "@/content/home";

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-accent/20 bg-[#08301C] px-4 pb-8 pt-10 text-white md:px-8">
      <div className="container mx-auto grid gap-8 md:grid-cols-3">
        <div>
          <h2 className="font-display text-xl font-bold text-accent">{BRAND}</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            Dedicated Android landing page for the JEETO804 game APK — screenshots,
            login and registration guidance, and a trusted download path.
          </p>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="JEETO804 on Facebook"
            className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1877F2] text-white transition hover:brightness-110"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 fill-current"
            >
              <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.4V9.84c0-2.37 1.4-3.68 3.55-3.68 1.03 0 2.1.18 2.1.18v2.32h-1.18c-1.17 0-1.53.73-1.53 1.48v1.78h2.61l-.42 2.91h-2.19V22c4.78-.75 8.44-4.91 8.44-9.93z" />
            </svg>
          </a>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-accent">On This Page</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <a href="/#about" className="hover:text-accent">
                About JEETO804
              </a>
            </li>
            <li>
              <a href="/#download" className="hover:text-accent">
                APK Download
              </a>
            </li>
            <li>
              <a href="/#install" className="hover:text-accent">
                How to Install
              </a>
            </li>
            <li>
              <a href="/#faq" className="hover:text-accent">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-accent">Legal</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <Link href="/privacy" className="hover:text-accent">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className="hover:text-accent">
                Disclaimer
              </Link>
            </li>
            <li>
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                Download JEETO804 APK
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-400">
        <p>
          © {new Date().getFullYear()} {SITE_DOMAIN}. Independent JEETO804 download
          guide. Play responsibly. 18+ only.
        </p>
      </div>
    </footer>
  );
}
