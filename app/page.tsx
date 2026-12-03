import Link from "next/link";

const kpis = [
  {
    label: "Parc ciblé",
    value: "24 logements",
    detail: "Côte d'Opale & Hauts-de-France (59·62·80·60·02)",
  },
  {
    label: "Commission type",
    value: "20,0 %",
    detail: "Sur revenus locatifs bruts hors frais directs",
  },
  {
    label: "Alertes veille",
    value: "3 points clés",
    detail: "Loi Le Meur, LMNP & taxe de séjour locale",
  },
  {
    label: "Statut déploiement",
    value: "V2 en ligne",
    detail: "Architecture Next.js & charte Clean BnB Service",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-[#2B2218] p-8 text-[#FAF7F2]">
        <p className="text-xs font-medium uppercase tracking-widest text-[#C5A875]">
          Côte d&apos;Opale &amp; Hauts-de-France (59 · 62 · 80 · 60 · 02)
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold">
          Tableau de bord <span className="italic text-[#C5A875]">CleanBNB Intelligence</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#E6DFD3]">
          Pilotage privé de la conciergerie : suivi réglementaire et fiscal, gestion du parc de logements et simulation de rentabilité opérationnelle.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/simulateur"
            className="rounded-md bg-[#B89B6A] px-4 py-2 text-sm font-semibold text-[#2B2218] transition hover:bg-[#C5A875]"
          >
            Ouvrir le simulateur de rentabilité
          </Link>
          <Link
            href="/logements"
            className="rounded-md border border-[#5C5042] px-4 py-2 text-sm font-medium text-[#FAF7F2] transition hover:bg-[#3A2E22]"
          >
            Voir les logements
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-[#E6DFD3] bg-white p-5"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-[#5C5042]">
              {kpi.label}
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold text-[#2B2218]">
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-[#5C5042]">{kpi.detail}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/veille"
          className="rounded-xl border border-[#E6DFD3] bg-white p-6 transition hover:border-[#B89B6A]"
        >
          <p className="text-xs font-medium uppercase text-[#B89B6A]">Onglet 1</p>
          <h2 className="mt-1 font-serif text-lg font-semibold">Veille réglementaire</h2>
          <p className="mt-2 text-sm text-[#5C5042]">
            Loi Le Meur, fiscalité LMNP, taxe de séjour, URSSAF et plateformes.
          </p>
        </Link>

        <Link
          href="/logements"
          className="rounded-xl border border-[#E6DFD3] bg-white p-6 transition hover:border-[#B89B6A]"
        >
          <p className="text-xs font-medium uppercase text-[#B89B6A]">Onglet 2</p>
          <h2 className="mt-1 font-serif text-lg font-semibold">Parc Logements</h2>
          <p className="mt-2 text-sm text-[#5C5042]">
            Typologie, surface m², lits, temps de ménage, km et loyers bruts.
          </p>
        </Link>

        <Link
          href="/simulateur"
          className="rounded-xl border border-[#E6DFD3] bg-white p-6 transition hover:border-[#B89B6A]"
        >
          <p className="text-xs font-medium uppercase text-[#B89B6A]">Onglet 3</p>
          <h2 className="mt-1 font-serif text-lg font-semibold">Simulateur</h2>
          <p className="mt-2 text-sm text-[#5C5042]">
            Commission 20 %, ménage, blanchisserie, km et modèles de main-d&apos;œuvre.
          </p>
        </Link>

        <Link
          href="/parametres"
          className="rounded-xl border border-[#E6DFD3] bg-white p-6 transition hover:border-[#B89B6A]"
        >
          <p className="text-xs font-medium uppercase text-[#B89B6A]">Onglet 4</p>
          <h2 className="mt-1 font-serif text-lg font-semibold">Paramètres</h2>
          <p className="mt-2 text-sm text-[#5C5042]">
            Tarifs horaires, coût km, linge au kilo et régime de TVA.
          </p>
        </Link>
      </section>
    </div>
  );
}
