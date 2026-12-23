import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dein Besuch | BB The Padel Club",
  description:
    "Alles Wichtige für deinen Besuch bei BB The Padel Club – Buchung, Zugang, Beleuchtung, Parken und mehr.",
};

const SECTIONS = [
  {
    id: "buchen",
    number: "01",
    title: "Online buchen",
    content: (
      <>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
          Buche deinen gewünschten Padelplatz bequem über unser{" "}
          <a
            href="https://bbthepadelclub.ebusy.de/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--gold)", textDecoration: "underline" }}
          >
            Online-Buchungssystem
          </a>
          .
        </p>
        <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--text-muted)" }}>
          Solltet ihr Fragen oder Probleme bei der Buchung haben, erreicht ihr uns unter folgender
          Telefonnummer:
        </p>
        <a
          href="tel:+4915630169060"
          className="text-base font-semibold mb-4 inline-block"
          style={{ color: "var(--gold)", fontFamily: "var(--font-playfair)" }}
        >
          01563 0169060
        </a>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
          Speichert euch diese Nummer gerne auch für spätere Fragen oder Probleme während eures
          Aufenthalts ab.
        </p>
      </>
    ),
  },
  {
    id: "zugang",
    number: "02",
    title: "Zugang zur Halle",
    content: (
      <>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
          Nach erfolgreicher Buchung erhaltet ihr euren persönlichen Buchungscode.
        </p>
        <ul className="text-sm space-y-3" style={{ color: "var(--text-muted)" }}>
          <li className="flex gap-3">
            <span style={{ color: "var(--gold)", flexShrink: 0 }}>—</span>
            <span>
              Der Zugang zur Halle ist frühestens{" "}
              <span style={{ color: "var(--text)" }}>
                15 Minuten vor Beginn eurer gebuchten Spielzeit
              </span>{" "}
              möglich.
            </span>
          </li>
          <li className="flex gap-3">
            <span style={{ color: "var(--gold)", flexShrink: 0 }}>—</span>
            Gebt hierzu euren Buchungscode am Eingabefeld der Eingangstür ein.
          </li>
          <li className="flex gap-3">
            <span style={{ color: "var(--gold)", flexShrink: 0 }}>—</span>
            Die Tür wird automatisch entriegelt.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "beleuchtung",
    number: "03",
    title: "Automatische Platzbeleuchtung",
    content: (
      <>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
          Unsere Platzbeleuchtung wird vollautomatisch über das Buchungssystem gesteuert.
        </p>
        <ul className="text-sm space-y-3 mb-4" style={{ color: "var(--text-muted)" }}>
          <li className="flex gap-3">
            <span style={{ color: "var(--gold)", flexShrink: 0 }}>—</span>
            <span>
              <span style={{ color: "var(--text)" }}>5 Minuten vor Spielbeginn:</span> Die
              Beleuchtung eures Platzes schaltet sich automatisch ein.
            </span>
          </li>
          <li className="flex gap-3">
            <span style={{ color: "var(--gold)", flexShrink: 0 }}>—</span>
            <span>
              <span style={{ color: "var(--text)" }}>5 Minuten nach Spielende:</span> Die
              Beleuchtung eures Platzes schaltet sich automatisch aus.
            </span>
          </li>
        </ul>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
          Bitte verlasst den Platz unmittelbar nach Ablauf eurer gebuchten Spielzeit, damit
          nachfolgende Spieler pünktlich starten können.
        </p>
      </>
    ),
  },
  {
    id: "parken",
    number: "04",
    title: "Parkmöglichkeiten",
    content: (
      <>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
          Neben unserem Gebäude stehen euch weitere Parkplätze auf dem Schotterparkplatz zur
          Verfügung.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
          Bitte nutzt bevorzugt diese Parkmöglichkeiten, um die Parksituation vor den umliegenden
          Wohnhäusern zu entlasten.
        </p>
        <p
          className="text-sm leading-relaxed px-4 py-3"
          style={{
            color: "var(--text)",
            borderLeft: "2px solid var(--gold)",
            background: "var(--surface-2)",
          }}
        >
          Die Zufahrt zum Schotterparkplatz muss jederzeit freigehalten werden und darf nicht als
          Parkplatz genutzt werden.
        </p>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--text-muted)" }}>
          Wir bitten euch um Rücksichtnahme auf unsere Nachbarschaft.
        </p>
      </>
    ),
  },
  {
    id: "getraenke",
    number: "05",
    title: "Getränke & Glasflaschen",
    content: (
      <>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
          Selbstverständlich dürft ihr eure eigenen Getränke mitbringen. Wir bitten euch jedoch,
          Glasflaschen möglichst zu vermeiden.
        </p>
        <p
          className="text-sm leading-relaxed px-4 py-3"
          style={{
            color: "var(--text)",
            borderLeft: "2px solid var(--gold)",
            background: "var(--surface-2)",
          }}
        >
          Auf sämtlichen Spielflächen sowie auf den Zugangswegen zu den Plätzen sind Glasflaschen
          aus Sicherheitsgründen ausdrücklich verboten.
        </p>
      </>
    ),
  },
  {
    id: "licht",
    number: "06",
    title: "Allgemeine Beleuchtung",
    content: (
      <>
        <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--text-muted)" }}>
          Bitte beachtet, dass sich die allgemeine Beleuchtung auf dem Parkplatz, vor dem Gebäude
          sowie innerhalb der Halle täglich um{" "}
          <span style={{ color: "var(--text)" }}>23:30 Uhr automatisch ausschaltet.</span>
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
          Plant euren Aufenthalt entsprechend.
        </p>
      </>
    ),
  },
  {
    id: "sauberkeit",
    number: "07",
    title: "Sauberkeit & Rücksichtnahme",
    content: (
      <>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
          Wir möchten allen Spielern ein angenehmes und hochwertiges Spielerlebnis bieten. Dazu
          benötigen wir auch eure Unterstützung.
        </p>
        <ul className="text-sm space-y-3 mb-4" style={{ color: "var(--text-muted)" }}>
          {[
            "Hinterlasst die Plätze und Räumlichkeiten sauber und ordentlich.",
            "Entsorgt euren Müll in den vorgesehenen Abfallbehältern.",
            "Behandelt unsere Anlage und Ausstattung sorgfältig.",
            "Nehmt Rücksicht auf andere Spieler und unsere Nachbarschaft.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span style={{ color: "var(--gold)", flexShrink: 0 }}>—</span>
              {item}
            </li>
          ))}
        </ul>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
          Hinterlasst unseren Club bitte so, wie ihr ihn selbst gerne vorfinden möchtet.
        </p>
      </>
    ),
  },
];

const NAV_ITEMS = [
  { href: "#buchen", label: "Buchung" },
  { href: "#zugang", label: "Zugang" },
  { href: "#beleuchtung", label: "Beleuchtung" },
  { href: "#parken", label: "Parken" },
  { href: "#getraenke", label: "Getränke" },
  { href: "#sauberkeit", label: "Sauberkeit" },
];

export default function BesuchPage() {
  return (
    <div style={{ background: "var(--black)", color: "var(--text)", minHeight: "100vh" }}>
      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "var(--gold)" }}>
            — Dein Besuch —
          </p>
          <h1
            className="text-5xl font-bold mb-2"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--text)" }}
          >
            BB The Padel Club
          </h1>
          <p
            className="text-lg mb-4 italic"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-playfair)" }}
          >
            Buchen. Ankommen. Spielen. Spaß haben.
          </p>
          <p className="max-w-xl text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Damit dein Besuch bei uns möglichst unkompliziert abläuft, haben wir hier alle
            wichtigen Informationen für dich zusammengestellt.
          </p>

          <nav className="flex flex-wrap gap-2 mt-6" aria-label="Abschnitte">
            {NAV_ITEMS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-xs px-3 py-1.5 uppercase tracking-wider transition-colors duration-200 hover:text-[var(--text)]"
                style={{
                  border: "1px solid var(--gold-dark)",
                  background: "var(--surface)",
                  color: "var(--text-muted)",
                  textDecoration: "none",
                }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Sections */}
        {SECTIONS.map(({ id, number, title, content }) => (
          <section
            key={id}
            id={id}
            className="mb-6 p-6 md:p-8"
            style={{
              background: "var(--surface)",
              borderTop: "2px solid var(--gold)",
              scrollMarginTop: "80px",
            }}
          >
            <div className="flex items-baseline gap-4 mb-4">
              <span
                className="text-3xl font-bold"
                style={{ color: "var(--gold)", fontFamily: "var(--font-playfair)", opacity: 0.4 }}
              >
                {number}
              </span>
              <h2
                className="text-xl font-bold"
                style={{ fontFamily: "var(--font-playfair)", color: "var(--text)" }}
              >
                {title}
              </h2>
            </div>
            {content}
          </section>
        ))}

        {/* Closing */}
        <div
          className="text-center py-10 px-6 mb-6"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--text-muted)" }}>
            Wir wünschen euch viel Spaß auf unseren Plätzen, spannende Matches und eine großartige
            Zeit bei uns!
          </p>
          <p
            className="text-sm font-semibold mb-6"
            style={{ color: "var(--text)", fontFamily: "var(--font-playfair)" }}
          >
            Euer BB THE PADEL CLUB
          </p>
          <p
            className="text-xs tracking-[0.3em] uppercase mb-8"
            style={{ color: "var(--gold)" }}
          >
            SEE YOU ON COURT.
          </p>
        </div>

        {/* CTA */}
        <div
          className="text-center py-10 px-6"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p
            className="text-xs tracking-[0.3em] uppercase mb-3"
            style={{ color: "var(--gold)" }}
          >
            — Bereit zum Spielen? —
          </p>
          <h2
            className="text-3xl font-bold mb-4"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--text)" }}
          >
            Jetzt buchen
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
            Sichere dir deinen Platz und komm vorbei.
          </p>
          <Link
            href="/buchen"
            className="inline-flex items-center px-6 py-3 text-sm font-semibold tracking-wider uppercase transition-colors duration-200 hover:bg-[var(--gold-light)]"
            style={{ background: "var(--gold)", color: "var(--black)", borderRadius: "2px" }}
          >
            Jetzt Buchen
          </Link>
        </div>
      </div>
    </div>
  );
}
