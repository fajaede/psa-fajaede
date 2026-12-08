// Pricing FAQ on /price. The same questions and answers build the FAQPage JSON-LD (priceFaqSchema),
// so the structured data always matches what visitors see.
import type { CSSProperties } from "react";
import { SITE_URL } from "@/lib/seo";

export const PRICE_FAQ: { q: string; a: string }[] = [
  {
    q: "Is de scan gratis?",
    a: "Ja. De scan van je website op privacy, beveiliging, technische SEO, GEO en AI-vindbaarheid is gratis, en je ziet meteen hoe je site scoort ten opzichte van vergelijkbare .nl- en .be-sites.",
  },
  {
    q: "Wat krijg ik bij de gratis site-audit?",
    a: "De site-audit controleert tot 50 pagina's van je website. Gratis zie je alle soorten problemen met hun aantallen en de details van de eerste 10 pagina's. Voor €49 open je hetzelfde rapport volledig, met CSV-export en 1 keer gratis opnieuw controleren binnen 30 dagen.",
  },
  {
    q: "Wat is het verschil tussen Site-audit, Re-scan en Re-scan + adviezen?",
    a: "De Site-audit (€49) controleert 50 pagina's. De Re-scan (€149) controleert tot 250 pagina's, met 3 keer opnieuw controleren binnen 30 dagen en een nieuwe SEO/GEO-scan. Re-scan + adviezen (€249) gaat tot 500 pagina's en voegt persoonlijk advies per e-mail toe over wat je eerst aanpakt.",
  },
  {
    q: "Wat is het PSA-rapport met Trust Badge?",
    a: "Met de PSA-licentie (€9 per jaar) wordt de Trust Badge van je gescande website \"geverifieerd\". De licentie geldt per website, voor één jaar na betaling, en wordt niet automatisch verlengd.",
  },
  {
    q: "Zijn de prijzen inclusief btw?",
    a: "Het zijn eindprijzen. Fajaede valt onder de vrijstellingsregeling voor kleine ondernemingen en rekent geen btw; je factuur krijg je per e-mail.",
  },
  {
    q: "Hoe betaal ik?",
    a: "Veilig via onze betaaldienstverlener Mollie. Wij ontvangen zelf geen kaart- of bankgegevens.",
  },
];

export const priceFaqSchema = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/price#faq`,
  mainEntity: PRICE_FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

const s: Record<string, CSSProperties> = {
  section: { background: "#050505", color: "#f5f5f5", padding: "8px 16px 64px", display: "flex", justifyContent: "center" },
  inner: { width: "100%", maxWidth: 900 },
  title: { fontSize: 24, fontWeight: 700, margin: "0 0 16px" },
  item: { borderTop: "1px solid rgba(255,255,255,0.12)", padding: "14px 4px" },
  summary: { cursor: "pointer", fontWeight: 600, color: "#f5f5f5" },
  answer: { margin: "8px 0 0", fontSize: 14, lineHeight: 1.6, color: "#ccc" },
};

export function PriceFaq() {
  return (
    <section aria-labelledby="price-faq-title" style={s.section}>
      <div style={s.inner}>
        <h2 id="price-faq-title" style={s.title}>Veelgestelde vragen</h2>
        {PRICE_FAQ.map(({ q, a }) => (
          <details key={q} style={s.item}>
            <summary style={s.summary}>{q}</summary>
            <p style={s.answer}>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
