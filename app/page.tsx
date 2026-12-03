const pointsVeille = [
  {
    theme: "Réglementation & Loi Le Meur",
    impact: "Élevé",
    resume:
      "Vérification des règles locales de changement d'usage, autorisations municipales et plafonds de nuitées selon les communes des Hauts-de-France.",
  },
  {
    theme: "Fiscalité LMNP & Micro-BIC",
    impact: "Élevé",
    resume:
      "Surveillance des abattements, réintégration des amortissements et impacts sur les propriétaires bailleurs accompagnés.",
  },
  {
    theme: "Taxe de séjour & Plateformes",
    impact: "Moyen",
    resume:
      "Suivi des tarifs communaux (Côte d'Opale, métropoles, stations balnéaires) et de la collecte automatique par Airbnb, Booking et Abritel.",
  },
];

export default function VeillePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#E6DFD3] bg-white p-6">
        <p className="text-xs font-medium uppercase text-[#B89B6A]">
          Module 1 · Hauts-de-France
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-[#2B2218]">
          Veille réglementaire, fiscale &amp; touristique
        </h1>
        <p className="mt-2 text-sm text-[#5C5042]">
          Points de contrôle prioritaires pour la conciergerie et les propriétaires sur les départements 59, 62, 80, 60 et 02.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {pointsVeille.map((item) => (
          <div
            key={item.theme}
            className="rounded-xl border border-[#E6DFD3] bg-white p-6"
          >
            <span className="rounded-full bg-[#F5F2EC] px-2.5 py-0.5 text-xs font-medium text-[#B89B6A]">
              Impact : {item.impact}
            </span>
            <h2 className="mt-3 font-serif text-lg font-semibold text-[#2B2218]">
              {item.theme}
            </h2>
            <p className="mt-2 text-sm text-[#5C5042]">{item.resume}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
