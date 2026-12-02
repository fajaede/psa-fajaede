import { STAT_PERIODS, formatEuro, percentage, type AdminStats, type PeriodValues } from "@/lib/admin-stats";

const card = { background: "#111", borderRadius: 16, border: "1px solid #333", padding: 20 } as const;
const th = { padding: "10px 16px", color: "#888", fontWeight: 600, textAlign: "right" } as const;
const td = { padding: "10px 16px", textAlign: "right", fontVariantNumeric: "tabular-nums" } as const;
const labelCell = { padding: "10px 16px", color: "#ccc", textAlign: "left" } as const;

function Tile({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div style={card}>
      <div style={{ color: "#888", fontSize: 13 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 900, marginTop: 6 }}>{value}</div>
      <div style={{ color: "#666", fontSize: 12, marginTop: 4 }}>{sub}</div>
    </div>
  );
}

function Row({ label, values, format = String }: { label: string; values: PeriodValues; format?: (n: number) => string }) {
  return (
    <tr style={{ borderTop: "1px solid #222" }}>
      <td style={labelCell}>{label}</td>
      {STAT_PERIODS.map((period) => (
        <td key={period.key} style={td}>{format(values[period.key])}</td>
      ))}
    </tr>
  );
}

export function AdminOverview({ stats }: { stats: AdminStats }) {
  const { scans } = stats;
  const totalScans = Object.fromEntries(
    STAT_PERIODS.map((p) => [p.key, scans.psa[p.key] + scans.seo[p.key] + scans.geo[p.key]]),
  ) as PeriodValues;

  return (
    <section style={{ marginBottom: 40 }}>
      <h2 style={{ fontSize: 20, margin: "0 0 16px" }}>Overzicht</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 16 }}>
        <Tile label="Omzet, laatste 30 dagen" value={formatEuro(stats.revenueCents.d30)} sub={`${stats.sales.d30} betalingen · totaal ${formatEuro(stats.revenueCents.all)}`} />
        <Tile label="Scans, laatste 30 dagen" value={String(totalScans.d30)} sub={`${totalScans.d7} in de laatste 7 dagen`} />
        <Tile label="Site-audits, laatste 30 dagen" value={String(stats.siteAuditsRequested.d30)} sub={`${stats.siteAuditsPaid.d30} betaald (${percentage(stats.siteAuditsPaid.d30, stats.siteAuditsRequested.d30)})`} />
        <Tile label="Nieuwe accounts, laatste 30 dagen" value={String(stats.newUsers.d30)} sub={`${stats.newProjects.d30} sites gevolgd`} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 16 }}>
        <div style={{ ...card, padding: 0, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, textAlign: "left" }}>Activiteit</th>
                {STAT_PERIODS.map((period) => (
                  <th key={period.key} style={th}>{period.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Row label="PSA-scans" values={scans.psa} />
              <Row label="SEO-scans" values={scans.seo} />
              <Row label="GEO-scans" values={scans.geo} />
              <Row label="Site-audits aangevraagd" values={stats.siteAuditsRequested} />
              <Row label="Site-audits betaald" values={stats.siteAuditsPaid} />
              <Row label="Nieuwe accounts" values={stats.newUsers} />
              <Row label="Betalingen" values={stats.sales} />
              <Row label="Omzet (incl. btw)" values={stats.revenueCents} format={formatEuro} />
            </tbody>
          </table>
        </div>

        <div style={{ ...card, padding: 0, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, textAlign: "left" }}>Product, laatste 30 dagen</th>
                <th style={th}>Verkocht</th>
                <th style={th}>Omzet</th>
              </tr>
            </thead>
            <tbody>
              {stats.products30d.length === 0 ? (
                <tr style={{ borderTop: "1px solid #222" }}>
                  <td colSpan={3} style={{ ...labelCell, color: "#555", textAlign: "center" }}>Geen betalingen in de laatste 30 dagen.</td>
                </tr>
              ) : (
                stats.products30d.map((row) => (
                  <tr key={row.product} style={{ borderTop: "1px solid #222" }}>
                    <td style={labelCell}>{row.product}</td>
                    <td style={td}>{row.sales}</td>
                    <td style={td}>{formatEuro(row.revenueCents)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p style={{ color: "#666", fontSize: 12, margin: "12px 0 0" }}>
        Uit de eigen database, zonder cookies of Google Analytics. Alleen echte (live) Mollie-betalingen tellen mee; je
        eigen testscans tellen wel mee bij de scans.
      </p>
    </section>
  );
}
