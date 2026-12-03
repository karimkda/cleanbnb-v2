import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-[#2B2218] p-8 text-[#FAF7F2]">
        <p className="text-xs uppercase tracking-widest text-[#C5A875]">
          Côte d&apos;Opale &amp; Hauts-de-France (59 · 62 · 80 · 60 · 02)
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold">
          Tableau de bord <span className="italic text-[#C5A875]">CleanBNB Intelligence</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#E6DFD3]">
          Pilotage privé de la conciergerie : veille juridique et fiscale, parc de logements (20 à 30 biens) et simulation de rentabilité opérationnelle.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/veille" className="rounded-xl border border-[#E6DFD3] bg-white p-6 transition hover:border-[#B89B6A]">
          <p className="text-xs font-medium uppercase text-[#B89B6A]">Module 1</p>
          <h2 className="mt-1 font-serif text-lg font-semibold">Veille réglementaire</h2>
          <p className="mt-2 text-sm text-[#5C5042]">
            Loi Le Meur, fiscalité LMNP, taxe de séjour, plateformes et alertes critiques.
          </p>
        </Link>

        <Link href="/logements" className="rounded-xl border border-[#E6DFD3] bg-white p-6 transition hover:border-[#B89B6A]">
          <p className="text-xs font-medium uppercase text-[#B89B6A]">Module 2</p>
          <h2 className="mt-1 font-serif text-lg font-semibold">Parc Logements</h2>
          <p className="mt-2 text-sm text-[#5C5042]">
            Fiches biens, surfaces, lits, temps de ménage, distance km et loyers bruts.
          </p>
        </Link>

        <Link href="/simulateur" className="rounded-xl border border-[#E6DFD3] bg-white p-6 transition hover:border-[#B89B6A]">
          <p className="text-xs font-medium uppercase text-[#B89B6A]">Module 3</p>
          <h2 className="mt-1 font-serif text-lg font-semibold">Simulateur</h2>
          <p className="mt-2 text-sm text-[#5C5042]">
            Commission 20 %, ménage, blanchisserie, km et comparaison dirigeant / salarié / sous-traitant.
          </p>
        </Link>

        <Link href="/parametres" className="rounded-xl border border-[#E6DFD3] bg-white p-6 transition hover:border-[#B89B6A]">
          <p className="text-xs font-medium uppercase text-[#B89B6A]">Configuration</p>
          <h2 className="mt-1 font-serif text-lg font-semibold">Paramètres</h2>
          <p className="mt-2 text-sm text-[#5C5042]">
            Tarifs horaires, coût km, linge au kilo, régime TVA et sources de veille.
          </p>
        </Link>
      </section>
    </div>
  );
}
