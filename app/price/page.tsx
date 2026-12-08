import type { Metadata } from "next";
import PriceClient from "./PriceClient";
import { jsonLd, OG_BASE, pageGraph } from "@/lib/seo";
import { PriceFaq, priceFaqSchema } from "@/components/PriceFaq";

const title = "Prijzen: PSA-rapport, Re-scan en site-audit | psa.fajaede.nl";
const description =
  "PSA-rapport met Trust Badge €9/jaar, Site-audit 50 pagina's €49 (10 gratis), Re-scan 250 pagina's €149, 500 pagina's met persoonlijk advies per e-mail €249. Geen btw.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/price" },
  openGraph: { ...OG_BASE, url: "/price", title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(pageGraph("/price", title, description, [priceFaqSchema])) }} />
      <PriceClient />
      <PriceFaq />
    </>
  );
}
