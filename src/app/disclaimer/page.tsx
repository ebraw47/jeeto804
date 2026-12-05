import type { Metadata } from "next";
import { BRAND, SITE_DOMAIN, SITE_URL } from "@/content/home";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Disclaimer for the independent ${BRAND} APK download guide at ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/disclaimer` },
  openGraph: {
    title: `Disclaimer | ${BRAND}`,
    description: `Disclaimer for the independent ${BRAND} APK download guide at ${SITE_DOMAIN}.`,
    url: `${SITE_URL}/disclaimer`,
  },
};

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Disclaimer</h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-gray-300 md:text-base">
        <p>
          {SITE_DOMAIN} is an independent informational landing page for the {BRAND}{" "}
          Android APK. It is not the game publisher unless explicitly stated elsewhere.
        </p>
        <p>
          Screenshots shown here are taken from the {BRAND} application interface for
          reference. Features, offers and payment options can change inside the live
          app without notice on this guide.
        </p>
        <p>
          Real-money style apps involve financial risk. Only install software you trust,
          protect your login details, and follow laws that apply to you. This guide is
          for adults (18+).
        </p>
      </div>
    </div>
  );
}
