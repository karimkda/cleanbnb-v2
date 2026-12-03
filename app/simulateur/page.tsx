"use client";

import { useState } from "react";

type ModeExecution = "dirigeant" | "salarie" | "sous_traitant";

export default function SimulateurPage() {
  const [nbLogements, setNbLogements] = useState(20);
  const [rotationsParMois, setRotationsParMois] = useState(8);
  const [revenuMoyenRotation, setRevenuMoyenRotation] = useState(240);
  const [tauxCommission, setTauxCommission] = useState(20);

  const [heuresMenageRotation, setHeuresMenageRotation] = useState(2.5);
  const [kmAllerRetour, setKmAllerRetour] = useState(18);
  const [coutKm, setCoutKm] = useState(0.55);
  const [kgLingeRotation, setKgLingeRotation] = useState(6);
  const [tarifBlanchisserieKg, setTarifBlanchisserieKg] = useState(3.2);

  const [mode, setMode] = useState<ModeExecution>("sous_traitant");
  const [coutHoraireSalarieCharge, setCoutHoraireSalarieCharge] = useState(22);
  const [tarifPrestataireHeure, setTarifPrestataireHeure] = useState(26);
  const [coutHoraireDirigeant, setCoutHoraireDirigeant] = useState(35);

  const totalRotations = nbLogements * rotationsParMois;
  const revenusLocatifsBruts = totalRotations * revenuMoyenRotation;
  const commissionConciergerie = revenusLocatifsBruts * (tauxCommission / 100);

  const totalHeuresMenage = totalRotations * heuresMenageRotation;
  const coutBlanchisserie = totalRotations * kgLingeRotation * tarifBlanchisserieKg;
  const coutDeplacements = totalRotations * kmAllerRetour * coutKm;

  const tauxHoraireActif =
    mode === "salarie"
      ? coutHoraireSalarieCharge
      : mode === "sous_traitant"
        ? tarifPrestataireHeure
        : coutHoraireDirigeant;

  const coutMainOeuvreMenage = totalHeuresMenage * tauxHoraireActif;
  const chargesOperationnelles =
    coutMainOeuvreMenage + coutBlanchisserie + coutDeplacements;
  const margeNetteEstimee = commissionConciergerie - chargesOperationnelles;
  const margePourcent =
    commissionConciergerie > 0
      ? (margeNetteEstimee / commissionConciergerie) * 100
      : 0;

  const formatEur = (montant: number) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(montant);

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-[#E6DFD3] bg-white p-6">
        <p className="text-xs font-medium uppercase text-[#B89B6A]">
          Module 3 · Rentabilité Opérationnelle
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-[#2B2218]">
          Simulateur de rentabilité conciergerie
        </h1>
        <p className="mt-2 text-sm text-[#5C5042]">
          Ajustez le parc, les rotations, les frais de linge et de déplacements ainsi que le mode d&apos;exécution du ménage pour visualiser la marge mensuelle estimée.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 rounded-xl border border-[#E6DFD3] bg-white p-6 lg:col-span-2">
          <h2 className="font-serif text-lg font-semibold text-[#2B2218]">
            Hypothèses d&apos;activité &amp; coûts directs
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-[#2B2218]">Nombre de logements</span>
              <input
                type="number"
                min={1}
                max={100}
                value={nbLogements}
                onChange={(e) => setNbLogements(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-[#2B2218]"
              />
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#2B2218]">Rotations / logement / mois</span>
              <input
                type="number"
                min={1}
                max={30}
                value={rotationsParMois}
                onChange={(e) => setRotationsParMois(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-[#2B2218]"
              />
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#2B2218]">Revenu brut moyen / rotation (€)</span>
              <input
                type="number"
                min={50}
                step={10}
                value={revenuMoyenRotation}
                onChange={(e) => setRevenuMoyenRotation(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-[#2B2218]"
              />
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#2B2218]">Commission conciergerie (%)</span>
              <input
                type="number"
                min={5}
                max={40}
                step={1}
                value={tauxCommission}
                onChange={(e) => setTauxCommission(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-[#2B2218]"
              />
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#2B2218]">Heures ménage / rotation</span>
              <input
                type="number"
                min={0.5}
                max={12}
                step={0.5}
                value={heuresMenageRotation}
                onChange={(e) => setHeuresMenageRotation(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-[#2B2218]"
              />
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#2B2218]">Distance A/R / rotation (km)</span>
              <input
                type="number"
                min={0}
                max={200}
                value={kmAllerRetour}
                onChange={(e) => setKmAllerRetour(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-[#2B2218]"
              />
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#2B2218]">Linge / rotation (kg) &amp; tarif (€/kg)</span>
              <div className="mt-1 grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={kgLingeRotation}
                  onChange={(e) => setKgLingeRotation(Number(e.target.value) || 0)}
                  className="w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-[#2B2218]"
                />
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={tarifBlanchisserieKg}
                  onChange={(e) => setTarifBlanchisserieKg(Number(e.target.value) || 0)}
                  className="w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-[#2B2218]"
                />
              </div>
            </label>

            <label className="block text-sm">
              <span className="font-medium text-[#2B2218]">Coût kilométrique (€/km)</span>
              <input
                type="number"
                min={0}
                step={0.05}
                value={coutKm}
                onChange={(e) => setCoutKm(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-[#2B2218]"
              />
            </label>
          </div>

          <div className="border-t border-[#E6DFD3] pt-5">
            <p className="text-sm font-medium text-[#2B2218]">
              Modèle d&apos;exécution du ménage
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { id: "sous_traitant", label: "Sous-traitant / indépendant" },
                { id: "salarie", label: "Salarié (coût chargé)" },
                { id: "dirigeant", label: "Dirigeant en direct" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id as ModeExecution)}
                  className={`rounded-md px-3.5 py-2 text-sm font-medium transition ${
                    mode === item.id
                      ? "bg-[#2B2218] text-[#FAF7F2]"
                      : "border border-[#D8CFC0] bg-[#FAF7F2] text-[#2B2218]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <label className="block text-xs">
                <span className="text-[#5C5042]">Tarif prestataire (€/h)</span>
                <input
                  type="number"
                  value={tarifPrestataireHeure}
                  onChange={(e) => setTarifPrestataireHeure(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-1.5 text-sm text-[#2B2218]"
                />
              </label>
              <label className="block text-xs">
                <span className="text-[#5C5042]">Coût salarié chargé (€/h)</span>
                <input
                  type="number"
                  value={coutHoraireSalarieCharge}
                  onChange={(e) => setCoutHoraireSalarieCharge(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-1.5 text-sm text-[#2B2218]"
                />
              </label>
              <label className="block text-xs">
                <span className="text-[#5C5042]">Valorisation dirigeant (€/h)</span>
                <input
                  type="number"
                  value={coutHoraireDirigeant}
                  onChange={(e) => setCoutHoraireDirigeant(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-1.5 text-sm text-[#2B2218]"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-[#E6DFD3] bg-white p-6">
          <h2 className="font-serif text-lg font-semibold text-[#2B2218]">
            Synthèse mensuelle
          </h2>

          <div className="rounded-lg bg-[#FAF7F2] p-4">
            <p className="text-xs text-[#5C5042]">Rotations mensuelles totales</p>
            <p className="mt-1 font-serif text-xl font-semibold text-[#2B2218]">
              {totalRotations} rotations ({totalHeuresMenage.toFixed(0)} h ménage)
            </p>
          </div>

          <div className="space-y-2 border-y border-[#E6DFD3] py-4 text-sm">
            <div className="flex justify-between">
              <span className="text-[#5C5042]">Revenus locatifs bruts</span>
              <span className="font-medium">{formatEur(revenusLocatifsBruts)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C5042]">Commission ({tauxCommission}%)</span>
              <span className="font-semibold text-[#2B2218]">
                {formatEur(commissionConciergerie)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C5042]">Main-d&apos;œuvre ménage</span>
              <span>-{formatEur(coutMainOeuvreMenage)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C5042]">Blanchisserie</span>
              <span>-{formatEur(coutBlanchisserie)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C5042]">Déplacements ({coutKm} €/km)</span>
              <span>-{formatEur(coutDeplacements)}</span>
            </div>
          </div>

          <div className="rounded-xl bg-[#2B2218] p-4 text-[#FAF7F2]">
            <p className="text-xs uppercase tracking-wider text-[#C5A875]">
              Marge opérationnelle estimée
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold">
              {formatEur(margeNetteEstimee)}
            </p>
            <p className="mt-1 text-xs text-[#E6DFD3]">
              Soit {margePourcent.toFixed(1)} % de la commission brute
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
