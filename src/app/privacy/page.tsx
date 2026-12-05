import type { Metadata } from "next";
import { BRAND, SITE_DOMAIN, SITE_URL } from "@/content/home";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for the independent ${BRAND} APK guide at ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: {
    title: `Privacy Policy | ${BRAND}`,
    description: `Privacy policy for the independent ${BRAND} APK guide at ${SITE_DOMAIN}.`,
    url: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Privacy Policy</h1>
      <p className="mt-4 text-gray-300">
        This website ({SITE_DOMAIN}) provides informational guidance about the {BRAND}{" "}
        Android APK. We do not operate the game servers and do not collect account
        passwords through this guide.
      </p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-gray-300 md:text-base">
        <section>
          <h2 className="font-display text-xl font-semibold text-accent">Information</h2>
          <p className="mt-2">
            Standard server logs or analytics (if enabled) may record anonymous
            technical data such as browser type, pages visited and approximate region.
            Do not submit personal credentials on this site.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl font-semibold text-accent">
            Third-party download
          </h2>
          <p className="mt-2">
            The Download APK button opens a configured referral destination outside this
            domain. That destination has its own privacy practices.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl font-semibold text-accent">Contact</h2>
          <p className="mt-2">
            For questions about this guide, use the contact options published on{" "}
            {SITE_DOMAIN}.
          </p>
        </section>
      </div>
    </div>
  );
}
