import React from "react";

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

const MITGLIEDSCHAFTEN = [
  {
    tier: "Silber",
    subtitle: "Basic",
    preis: "19,00 €",
    rabatt: "2,00 € Rabatt",
    beschreibung: "auf den persönlichen Anteil (pro Buchung)",
    color: "#A8A8A8",
    featured: false,
  },
  {
    tier: "Gold",
    subtitle: "Favorit",
    preis: "29,00 €",
    rabatt: "4,00 € Rabatt",
    beschreibung: "auf den persönlichen Anteil (pro Buchung)",
    color: "#C4973A",
    featured: true,
  },
  {
    tier: "Platin",
    subtitle: "All You Can Play",
    preis: "129,00 €",
    rabatt: "100 % Rabatt",
    beschreibung: "auf den persönlichen Anteil (Flatrate – unbegrenzt spielen)",
    color: "#A8BCCA",
    featured: false,
  },
];

const thStyle: React.CSSProperties = { color: "var(--gold)" };
const tdMutedStyle: React.CSSProperties = { color: "var(--text-muted)" };
const tdTextStyle: React.CSSProperties = { color: "var(--text)" };
const tdPriceStyle: React.CSSProperties = { color: "var(--gold)", fontWeight: 600 };

export default function PreisePage() {
  return (
    <div className="min-h-screen py-20 px-6" style={{ background: "var(--black)" }}>
      <div className="max-w-4xl mx-auto">

        {/* ════════════════════════════════════════════════════════════════════
            MITGLIEDSCHAFTEN
        ════════════════════════════════════════════════════════════════════ */}
        <div className="mb-4">
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)" }}>
            — Ab Januar 2027 —
          </p>
          <h2
            className="text-4xl font-bold mb-2"
            style={{ color: "var(--text)", fontFamily: "var(--font-playfair)" }}
          >
            Mitgliedschaften
          </h2>
          <p className="text-sm" style={tdMutedStyle}>
            Mindestlaufzeit 12 Monate · Aufnahmegebühr 29,00 € (einmalig) · Anmeldung per DM möglich
          </p>
        </div>

        <h3
          className="text-xl font-semibold mb-6 mt-10"
          style={{ color: "var(--text)", fontFamily: "var(--font-playfair)" }}
        >
          Deine Vorteile im Club
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {MITGLIEDSCHAFTEN.map((m) => (
            <div
              key={m.tier}
              className="relative flex flex-col p-6"
              style={{
                background: `${m.color}14`,
                border: `2px solid ${m.color}`,
                boxShadow: `0 0 32px ${m.color}22`,
              }}
            >
              {/* Tier name */}
              <p
                className="text-sm tracking-[0.3em] uppercase font-bold mb-1"
                style={{ color: m.color }}
              >
                {m.tier}
              </p>
              <p className="text-sm mb-6" style={{ color: "var(--text-muted)", opacity: 0.85 }}>{m.subtitle}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold" style={{ color: m.color, fontFamily: "var(--font-playfair)" }}>
                  {m.preis}
                </span>
                <span className="text-sm ml-1" style={tdMutedStyle}>/ Monat</span>
              </div>

              {/* Divider */}
              <div className="mb-5" style={{ height: "1px", background: `${m.color}44` }} />

              {/* Benefit */}
              <div className="flex gap-3 items-start">
                <span className="mt-0.5 text-sm font-bold flex-shrink-0" style={{ color: m.color }}>✓</span>
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold" style={{ color: "var(--text)" }}>{m.rabatt}</span>
                  <br />
                  <span style={tdMutedStyle}>{m.beschreibung}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Common benefits */}
        <div
          className="p-6 mb-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          {[
            "Exklusive Mitgliedervorteile",
            "Attraktive Rabatte",
            "Teil der Club-Community",
            "Zugang zu Club-Events & Turnieren",
          ].map((b) => (
            <div key={b}>
              <p style={{ color: "var(--gold)" }} className="mb-1">✦</p>
              <p style={tdMutedStyle}>{b}</p>
            </div>
          ))}
        </div>

        {/* ── Tabelle 1: Spielzeiten & Saisons ───────────────────────────── */}
        <div className="mb-14 mt-16">
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)" }}>
            — Courtmiete —
          </p>
          <h1
            className="text-4xl font-bold"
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

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  {["Saison", "Zeitraum", "Hauptzeit", "Nebenzeit"].map((h) => (
                    <th key={h} className="pb-3 text-left font-semibold tracking-wider text-xs uppercase" style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SPIELZEITEN.map((row, i) => (
                  <tr key={row.saison} style={{ borderBottom: i < SPIELZEITEN.length - 1 ? "1px solid var(--border)" : "none" }}>
                    <td className="py-4 font-semibold" style={tdTextStyle}>{row.saison}</td>
                    <td className="py-4" style={tdMutedStyle}>{row.zeitraum}</td>
                    <td className="py-4" style={tdTextStyle}>{row.hauptzeit}</td>
                    <td className="py-4" style={tdMutedStyle}>{row.nebenzeit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden flex flex-col gap-4">
            {SPIELZEITEN.map((row) => (
              <div key={row.saison} className="p-4" style={{ background: "var(--black)", border: "1px solid var(--border)" }}>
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
          <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text)", fontFamily: "var(--font-playfair)" }}>
            Courtpreise pro 60 Minuten
          </h2>
          <p className="text-sm mb-8" style={tdMutedStyle}>
            Die Preise gelten für den gesamten Court.
          </p>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <th className="pb-3 text-left font-semibold tracking-wider text-xs uppercase" style={thStyle}>
                    Court / Angebot
                  </th>
                  {["Winter HZ", "Winter NZ", "Sommer HZ", "Sommer NZ"].map((h) => (
                    <th key={h} className="pb-3 text-center font-semibold tracking-wider text-xs uppercase" style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COURTPREISE.map((row, i) => (
                  <tr key={row.angebot} style={{ borderBottom: i < COURTPREISE.length - 1 ? "1px solid var(--border)" : "none" }}>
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

          <div className="md:hidden flex flex-col gap-4">
            {COURTPREISE.map((row) => (
              <div key={row.angebot} className="p-4" style={{ background: "var(--black)", border: "1px solid var(--border)" }}>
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
