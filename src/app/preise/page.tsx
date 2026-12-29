export const metadata = {
  title: "Preise | BB The Padel Club",
};

const SPIELZEITEN = [
  {
    saison: "Winter",
    zeitraum: "Oktober – April",
    hauptzeit: "14 – 23 Uhr",
    nebenzeit: "08 – 14 Uhr",
  },
  {
    saison: "Sommer",
    zeitraum: "Mai – September",
    hauptzeit: "14 – 23 Uhr",
    nebenzeit: "08 – 14 Uhr",
  },
];

const COURTPREISE = [
  {
    angebot: "Doppelcourt",
    winterHZ: "36 €",
    winterNZ: "32 €",
    sommerHZ: "34 €",
    sommerNZ: "30 €",
  },
  {
    angebot: "Single Court",
    winterHZ: "24 €",
    winterNZ: "20 €",
    sommerHZ: "22 €",
    sommerNZ: "18 €",
  },
  {
    angebot: "Senior / Junior / Football Padel",
    winterHZ: "20 €",
    winterNZ: "16 €",
    sommerHZ: "18 €",
    sommerNZ: "14 €",
  },
  {
    angebot: "Padel Ping Pong",
    winterHZ: "24 €",
    winterNZ: "20 €",
    sommerHZ: "22 €",
    sommerNZ: "18 €",
  },
];

const thStyle: React.CSSProperties = {
  color: "var(--gold)",
};

const tdMutedStyle: React.CSSProperties = {
  color: "var(--text-muted)",
};

const tdTextStyle: React.CSSProperties = {
  color: "var(--text)",
};

const tdPriceStyle: React.CSSProperties = {
  color: "var(--gold)",
  fontWeight: 600,
};

export default function PreisePage() {
  return (
    <div className="min-h-screen py-20 px-6" style={{ background: "var(--black)" }}>
      <div className="max-w-4xl mx-auto">

        {/* Page header */}
        <div className="mb-14">
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)" }}>
            — Courtmiete —
          </p>
          <h1
            className="text-5xl font-bold"
            style={{ color: "var(--text)", fontFamily: "var(--font-playfair)" }}
          >
            Preise
          </h1>
        </div>

        {/* ── Tabelle 1: Spielzeiten & Saisons ───────────────────────────── */}
        <div
          className="p-8 mb-8"
          style={{ background: "var(--surface)", borderTop: "2px solid var(--gold)" }}
        >
          <h2
            className="text-xl font-bold mb-6"
            style={{ color: "var(--text)", fontFamily: "var(--font-playfair)" }}
          >
            Spielzeiten &amp; Saisons
          </h2>

          {/* Desktop */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  {["Saison", "Zeitraum", "Hauptzeit", "Nebenzeit"].map((h) => (
                    <th
                      key={h}
                      className="pb-3 text-left font-semibold tracking-wider text-xs uppercase"
                      style={thStyle}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SPIELZEITEN.map((row, i) => (
                  <tr
                    key={row.saison}
                    style={{
                      borderBottom: i < SPIELZEITEN.length - 1 ? "1px solid var(--border)" : "none",
                    }}
                  >
                    <td className="py-4 font-semibold" style={tdTextStyle}>{row.saison}</td>
                    <td className="py-4" style={tdMutedStyle}>{row.zeitraum}</td>
                    <td className="py-4" style={tdTextStyle}>{row.hauptzeit}</td>
                    <td className="py-4" style={tdMutedStyle}>{row.nebenzeit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col gap-4">
            {SPIELZEITEN.map((row) => (
              <div
                key={row.saison}
                className="p-4"
                style={{ background: "var(--black)", border: "1px solid var(--border)" }}
              >
                <p className="font-semibold mb-1" style={tdTextStyle}>{row.saison}</p>
                <p className="text-xs mb-3" style={tdMutedStyle}>{row.zeitraum}</p>
                <div className="flex justify-between text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-1" style={tdMutedStyle}>Hauptzeit</p>
                    <p className="font-medium" style={tdTextStyle}>{row.hauptzeit}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-wider mb-1" style={tdMutedStyle}>Nebenzeit</p>
                    <p className="font-medium" style={tdMutedStyle}>{row.nebenzeit}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Tabelle 2: Courtpreise pro 60 Minuten ───────────────────────── */}
        <div
          className="p-8 mb-8"
          style={{ background: "var(--surface)", borderTop: "2px solid var(--gold)" }}
        >
          <h2
            className="text-xl font-bold mb-2"
            style={{ color: "var(--text)", fontFamily: "var(--font-playfair)" }}
          >
            Courtpreise pro 60 Minuten
          </h2>
          <p className="text-sm mb-8" style={tdMutedStyle}>
            Die Preise gelten für den gesamten Court.
          </p>

          {/* Desktop */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <th
                    className="pb-3 text-left font-semibold tracking-wider text-xs uppercase"
                    style={thStyle}
                  >
                    Court / Angebot
                  </th>
                  {["Winter HZ", "Winter NZ", "Sommer HZ", "Sommer NZ"].map((h) => (
                    <th
                      key={h}
                      className="pb-3 text-center font-semibold tracking-wider text-xs uppercase"
                      style={thStyle}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COURTPREISE.map((row, i) => (
                  <tr
                    key={row.angebot}
                    style={{
                      borderBottom: i < COURTPREISE.length - 1 ? "1px solid var(--border)" : "none",
                    }}
                  >
                    <td className="py-4 font-medium" style={tdTextStyle}>{row.angebot}</td>
                    <td className="py-4 text-center font-semibold" style={tdPriceStyle}>{row.winterHZ}</td>
                    <td className="py-4 text-center" style={tdMutedStyle}>{row.winterNZ}</td>
                    <td className="py-4 text-center font-semibold" style={tdPriceStyle}>{row.sommerHZ}</td>
                    <td className="py-4 text-center" style={tdMutedStyle}>{row.sommerNZ}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col gap-4">
            {COURTPREISE.map((row) => (
              <div
                key={row.angebot}
                className="p-4"
                style={{ background: "var(--black)", border: "1px solid var(--border)" }}
              >
                <p className="font-semibold mb-4" style={tdTextStyle}>{row.angebot}</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-1" style={tdMutedStyle}>Winter HZ</p>
                    <p className="font-semibold" style={tdPriceStyle}>{row.winterHZ}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-1" style={tdMutedStyle}>Winter NZ</p>
                    <p style={tdMutedStyle}>{row.winterNZ}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-1" style={tdMutedStyle}>Sommer HZ</p>
                    <p className="font-semibold" style={tdPriceStyle}>{row.sommerHZ}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-1" style={tdMutedStyle}>Sommer NZ</p>
                    <p style={tdMutedStyle}>{row.sommerNZ}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer notes */}
        <p className="text-xs text-center mb-2" style={tdMutedStyle}>
          HZ = Hauptzeit · NZ = Nebenzeit
        </p>
        <p className="text-xs text-center" style={tdMutedStyle}>
          Alle Preise inkl. MwSt. · Buchung über unser Online-Buchungssystem.
        </p>

      </div>
    </div>
  );
}
