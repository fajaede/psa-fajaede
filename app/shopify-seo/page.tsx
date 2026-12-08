import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Section, legalStyles as s } from "@/components/LegalPage";
import { FreeAuditForm } from "@/components/FreeAuditForm";
import { jsonLd, OG_BASE, pageGraph, SITE_URL } from "@/lib/seo";

const title = "SEO-scan voor Shopify-winkels | psa.fajaede.nl";
const description =
  "Controleer je Shopify-winkel van buitenaf op SEO, kapotte links, dubbele titels, privacy en beveiliging. Zonder app, zonder toegang tot je Shopify-beheer. Gratis site-audit tot 50 pagina's.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/shopify-seo" },
  openGraph: { ...OG_BASE, url: "/shopify-seo", title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

// The same questions build the visible FAQ and the FAQPage JSON-LD.
const FAQ: { q: string; a: string }[] = [
  {
    q: "Moet ik een Shopify-app installeren?",
    a: "Nee. De scan en de site-audit bekijken je winkel van buitenaf, zoals Google dat doet. Je hoeft niets te installeren en we krijgen geen toegang tot je Shopify-beheer. We passen ook niets aan in je winkel: je krijgt een rapport met wat jij of je bouwer kan verbeteren.",
  },
  {
    q: "Werkt het als mijn .nl-domein doorstuurt naar een ander domein?",
    a: "Ja. De site-audit volgt de doorverwijzing, bijvoorbeeld via Shopify Markets naar een ander domein of een landenpad als /nl/, en controleert de winkel op het eindadres. De snelle gratis scan blijft om veiligheidsredenen op het domein dat je invult: scan daar meteen het eindadres, zoals jouwwinkel.com/nl/.",
  },
  {
    q: "Waarom is mijn GEO-score laag?",
    a: "De GEO-score kijkt naar lokale signalen: bedrijfsadres, telefoonnummer, kaart en LocalBusiness-gegevens. Een webwinkel zonder fysieke winkel heeft die vaak niet, en dan is een lage score geen fout. Heb je wel een winkel of afhaalpunt, zet die gegevens dan op je site.",
  },
  {
    q: "De scan kan mijn winkel niet ophalen. Hoe kan dat?",
    a: "Sommige winkels blokkeren bots via Cloudflare of een andere botbescherming. Op de pagina over onze bots lees je hoe je FajaedeScan herkent en toelaat.",
  },
];

const faqSchema = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/shopify-seo#faq`,
  mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function ShopifySeoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(pageGraph("/shopify-seo", title, description, [faqSchema])) }} />
      <LegalPage title="SEO-scan voor Shopify-winkels" updated="4 december 2026">
        <Section title="Je winkel bekijken zoals Google hem ziet">
          <p style={s.p}>
            Heb je een Shopify-winkel? Met psa.fajaede.nl controleer je je winkel van buitenaf op SEO, privacy en
            beveiliging. Je hoeft geen app te installeren en geeft geen toegang tot je Shopify-beheer.
          </p>
        </Section>

        <Section title="Wat we controleren">
          <ul style={s.ul}>
            <li>
              <strong>Per pagina:</strong> titel, meta-beschrijving, koppen, alt-teksten bij afbeeldingen, canonical en
              structured data. Productpagina&apos;s zonder eigen meta-beschrijving vallen zo meteen op.
            </li>
            <li>
              <strong>Site-audit:</strong> kapotte links, doorverwijzingen, dubbele titels en teksten, dunne
              pagina&apos;s, indexering, sitemap en laadtijd. Gratis tot 50 pagina&apos;s.
            </li>
            <li>
              <strong>Privacy en beveiliging:</strong> cookies en trackers die al laden vóór toestemming,
              beveiligingsheaders en HTTPS.
            </li>
          </ul>
        </Section>

        <Section title="Goed om te weten bij Shopify">
          <ul style={s.ul}>
            <li>Shopify maakt zelf een robots.txt en een sitemap; die vinden we automatisch.</li>
            <li>Stuurt je domein door naar een ander domein, dan volgt de site-audit die doorverwijzing. Bij de gratis scan vul je meteen het eindadres in.</li>
            <li>
              Een lage GEO-score is bij een webwinkel zonder fysieke winkel normaal: die score gaat over lokale
              vindbaarheid, zoals adres en kaart.
            </li>
            <li>
              Dit is geen Shopify-app en we wijzigen niets in je winkel. Onze WordPress-plugin FajaedeSEO AI+ werkt
              niet in Shopify.
            </li>
          </ul>
        </Section>

        <Section title="Prijzen">
          <p style={s.p}>
            De scan is gratis. De gratis site-audit controleert tot 50 pagina&apos;s en laat de eerste 10 volledig
            zien. Het volledige rapport kost €49; een Re-scan tot 250 pagina&apos;s €149, en tot 500 pagina&apos;s met
            persoonlijk advies per e-mail €249. Eindprijzen, geen btw. Zie <Link href="/price" style={s.link}>alle prijzen</Link>.
          </p>
        </Section>

        <FreeAuditForm title="Gratis site-audit van je Shopify-winkel" />

        <Section title="Veelgestelde vragen">
          {FAQ.map(({ q, a }) => (
            <div key={q}>
              <h3 style={{ fontSize: 17, margin: "16px 0 6px" }}>{q}</h3>
              <p style={s.p}>
                {a}
                {q.startsWith("De scan kan") && (
                  <> <Link href="/bot" style={s.link}>Lees meer over onze bots.</Link></>
                )}
              </p>
            </div>
          ))}
        </Section>
      </LegalPage>
    </>
  );
}
