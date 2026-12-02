import { prisma } from "@/lib/prisma";

/** Periods shown on the admin overview, in days; null = since the start. */
export const STAT_PERIODS = [
  { key: "d7", label: "7 dagen", days: 7 },
  { key: "d30", label: "30 dagen", days: 30 },
  { key: "all", label: "Totaal", days: null },
] as const;

export type PeriodKey = (typeof STAT_PERIODS)[number]["key"];
export type PeriodValues = Record<PeriodKey, number>;

export type AdminStats = {
  scans: { psa: PeriodValues; seo: PeriodValues; geo: PeriodValues };
  newUsers: PeriodValues;
  newProjects: PeriodValues;
  siteAuditsRequested: PeriodValues;
  siteAuditsPaid: PeriodValues;
  sales: PeriodValues;
  revenueCents: PeriodValues;
  /** Paid live sales of the last 30 days per product group, most revenue first. */
  products30d: { product: string; sales: number; revenueCents: number }[];
};

/** "PSA-licentie: https://x.nl" -> "PSA-licentie"; other products keep their name. */
export function productGroup(product: string): string {
  const colon = product.indexOf(":");
  return (colon >= 0 ? product.slice(0, colon) : product).trim() || "Onbekend";
}

export function sinceDate(days: number | null, now: Date): Date | undefined {
  return days === null ? undefined : new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
}

async function perPeriod(count: (since: Date | undefined) => Promise<number>, now: Date): Promise<PeriodValues> {
  const values = await Promise.all(STAT_PERIODS.map((period) => count(sinceDate(period.days, now))));
  return Object.fromEntries(STAT_PERIODS.map((period, i) => [period.key, values[i]])) as PeriodValues;
}

/**
 * Business figures from our own database: no cookies or third-party analytics needed.
 * Only live Mollie payments count as sales; test payments are left out.
 */
export async function getAdminStats(now = new Date()): Promise<AdminStats> {
  const created = (since: Date | undefined) => (since ? { createdAt: { gte: since } } : {});
  const paid = (since: Date | undefined) => (since ? { paidAt: { gte: since } } : {});
  const scanCount = (kind: string) => (since: Date | undefined) =>
    prisma.scanSnapshot.count({ where: { kind, ...created(since) } });

  const [psa, seo, geo, newUsers, newProjects, siteAuditsRequested, siteAuditsPaid, sales, revenueCents, recentSales] =
    await Promise.all([
      perPeriod(scanCount("psa"), now),
      perPeriod(scanCount("seo"), now),
      perPeriod(scanCount("geo"), now),
      perPeriod((since) => prisma.user.count({ where: created(since) }), now),
      perPeriod((since) => prisma.project.count({ where: created(since) }), now),
      perPeriod((since) => prisma.premiumOrder.count({ where: { tier: "SITE_AUDIT", ...created(since) } }), now),
      perPeriod(
        (since) => prisma.premiumOrder.count({ where: { tier: "SITE_AUDIT", paidAt: since ? { gte: since } : { not: null } } }),
        now,
      ),
      perPeriod((since) => prisma.sale.count({ where: { mode: "live", ...paid(since) } }), now),
      perPeriod(
        async (since) =>
          (await prisma.sale.aggregate({ where: { mode: "live", ...paid(since) }, _sum: { amountCents: true } }))._sum
            .amountCents ?? 0,
        now,
      ),
      prisma.sale.findMany({
        where: { mode: "live", paidAt: { gte: sinceDate(30, now) } },
        select: { product: true, amountCents: true },
      }),
    ]);

  const groups = new Map<string, { sales: number; revenueCents: number }>();
  for (const sale of recentSales) {
    const key = productGroup(sale.product);
    const group = groups.get(key) ?? { sales: 0, revenueCents: 0 };
    group.sales += 1;
    group.revenueCents += sale.amountCents;
    groups.set(key, group);
  }
  const products30d = [...groups.entries()]
    .map(([product, group]) => ({ product, ...group }))
    .sort((a, b) => b.revenueCents - a.revenueCents || b.sales - a.sales);

  return {
    scans: { psa, seo, geo },
    newUsers,
    newProjects,
    siteAuditsRequested,
    siteAuditsPaid,
    sales,
    revenueCents,
    products30d,
  };
}

export function formatEuro(cents: number): string {
  return new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(cents / 100);
}

/** Share as a whole percentage, or "–" when there is nothing to divide by. */
export function percentage(part: number, whole: number): string {
  return whole > 0 ? `${Math.round((part / whole) * 100)}%` : "–";
}
