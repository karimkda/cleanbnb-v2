"use client";

import { useState } from "react";

interface Logement {
  id: number;
  nom: string;
  secteur: string;
  typologie: string;
  surface: number;
  couchages: number;
  heuresMenage: number;
  kmAllerRetour: number;
  loyerBrutMensuel: number;
}

const LOGEMENTS_INITIAUX: Logement[] = [
  {
    id: 1,
    nom: "Appartement Front de Mer",
    secteur: "Le Touquet-Paris-Plage (62)",
    typologie: "T2",
    surface: 42,
    couchages: 4,
    heuresMenage: 2.5,
    kmAllerRetour: 14,
    loyerBrutMensuel: 2150,
  },
  {
    id: 2,
    nom: "Maison de Ville Remparts",
    secteur: "Boulogne-sur-Mer (62)",
    typologie: "T3",
    surface: 68,
    couchages: 6,
    heuresMenage: 3.5,
    kmAllerRetour: 22,
    loyerBrutMensuel: 2480,
  },
  {
    id: 3,
    nom: "Villa des Dunes",
    secteur: "Hardelot-Plage (62)",
    typologie: "T4",
    surface: 92,
    couchages: 8,
    heuresMenage: 4.5,
    kmAllerRetour: 18,
    loyerBrutMensuel: 3200,
  },
  {
    id: 4,
    nom: "Studio Vieux-Lille",
    secteur: "Lille (59)",
    typologie: "Studio",
    surface: 28,
    couchages: 2,
    heuresMenage: 1.5,
    kmAllerRetour: 10,
    loyerBrutMensuel: 1520,
  },
];

export default function LogementsPage() {
  const [logements, setLogements] = useState<Logement[]>(LOGEMENTS_INITIAUX);
  const [nom, setNom] = useState("");
  const [secteur, setSecteur] = useState("");
  const [typologie, setTypologie] = useState("T2");
  const [surface, setSurface] = useState(45);
  const [couchages, setCouchages] = useState(4);
  const [heuresMenage, setHeuresMenage] = useState(2.5);
  const [kmAllerRetour, setKmAllerRetour] = useState(15);
  const [loyerBrutMensuel, setLoyerBrutMensuel] = useState(1900);

  const totalLoyers = logements.reduce((acc, b) => acc + b.loyerBrutMensuel, 0);
  const commissionEstimee = totalLoyers * 0.2;

  const ajouterLogement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom.trim() || !secteur.trim()) return;
    setLogements([
      ...logements,
      {
        id: Date.now(),
        nom: nom.trim(),
        secteur: secteur.trim(),
        typologie,
        surface,
        couchages,
        heuresMenage,
        kmAllerRetour,
        loyerBrutMensuel,
      },
    ]);
    setNom("");
    setSecteur("");
  };

  const supprimerLogement = (id: number) => {
    setLogements(logements.filter((l) => l.id !== id));
  };

  const formatEur = (val: number) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#E6DFD3] bg-white p-6">
        <p className="text-xs font-medium uppercase text-[#B89B6A]">
          Module 2 · Parc Logements (Objectif 20 à 30 biens)
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-[#2B2218]">
          Gestion du parc de logements
        </h1>
        <p className="mt-2 text-sm text-[#5C5042]">
          Ajoutez ou retirez vos biens pour suivre le volume de loyers gérés et la commission brute à 20 %.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-[#FAF7F2] p-4">
            <p className="text-xs text-[#5C5042]">Biens actifs</p>
            <p className="mt-1 font-serif text-xl font-semibold text-[#2B2218]">
              {logements.length} logements
            </p>
          </div>
          <div className="rounded-lg bg-[#FAF7F2] p-4">
            <p className="text-xs text-[#5C5042]">Loyers bruts mensuels</p>
            <p className="mt-1 font-serif text-xl font-semibold text-[#2B2218]">
              {formatEur(totalLoyers)}
            </p>
          </div>
          <div className="rounded-lg bg-[#2B2218] p-4 text-[#FAF7F2]">
            <p className="text-xs text-[#C5A875]">Commission conciergerie (20 %)</p>
            <p className="mt-1 font-serif text-xl font-semibold">
              {formatEur(commissionEstimee)} / mois
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E6DFD3] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E6DFD3] bg-[#FAF7F2] text-xs uppercase text-[#5C5042]">
            <tr>
              <th className="px-5 py-3">Logement &amp; Secteur</th>
              <th className="px-5 py-3">Config.</th>
              <th className="px-5 py-3">Ménage</th>
              <th className="px-5 py-3">Trajet</th>
              <th className="px-5 py-3">Loyer brut</th>
              <th className="px-5 py-3">Com. 20 %</th>
              <th className="px-5 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6DFD3]">
            {logements.map((bien) => (
              <tr key={bien.id}>
                <td className="px-5 py-4">
                  <p className="font-medium text-[#2B2218]">{bien.nom}</p>
                  <p className="text-xs text-[#5C5042]">{bien.secteur}</p>
                </td>
                <td className="px-5 py-4 text-[#5C5042]">
                  {bien.typologie} · {bien.surface} m² · {bien.couchages} pers.
                </td>
                <td className="px-5 py-4 text-[#5C5042]">{bien.heuresMenage} h</td>
                <td className="px-5 py-4 text-[#5C5042]">{bien.kmAllerRetour} km</td>
                <td className="px-5 py-4 font-medium text-[#2B2218]">
                  {formatEur(bien.loyerBrutMensuel)}
                </td>
                <td className="px-5 py-4 font-semibold text-[#B89B6A]">
                  {formatEur(bien.loyerBrutMensuel * 0.2)}
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => supprimerLogement(bien.id)}
                    className="text-xs font-medium text-red-700 hover:underline"
                  >
                    Retirer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form
        onSubmit={ajouterLogement}
        className="rounded-xl border border-[#E6DFD3] bg-white p-6"
      >
        <h2 className="font-serif text-lg font-semibold text-[#2B2218]">
          Ajouter un logement au parc
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            placeholder="Nom du bien (ex: Loft Port)"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          />
          <input
            type="text"
            placeholder="Ville / Dpt (ex: Calais 62)"
            value={secteur}
            onChange={(e) => setSecteur(e.target.value)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          />
          <select
            value={typologie}
            onChange={(e) => setTypologie(e.target.value)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          >
            <option value="Studio">Studio</option>
            <option value="T2">T2</option>
            <option value="T3">T3</option>
            <option value="T4+">T4+</option>
            <option value="Maison">Maison</option>
          </select>
          <input
            type="number"
            placeholder="Surface m²"
            value={surface}
            onChange={(e) => setSurface(Number(e.target.value) || 0)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          />
          <input
            type="number"
            placeholder="Couchages"
            value={couchages}
            onChange={(e) => setCouchages(Number(e.target.value) || 0)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          />
          <input
            type="number"
            step={0.5}
            placeholder="Heures ménage"
            value={heuresMenage}
            onChange={(e) => setHeuresMenage(Number(e.target.value) || 0)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          />
          <input
            type="number"
            placeholder="Distance A/R (km)"
            value={kmAllerRetour}
            onChange={(e) => setKmAllerRetour(Number(e.target.value) || 0)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          />
          <input
            type="number"
            step={50}
            placeholder="Loyer brut / mois (€)"
            value={loyerBrutMensuel}
            onChange={(e) => setLoyerBrutMensuel(Number(e.target.value) || 0)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          />
        </div>
        <button
          type="submit"
          className="mt-4 rounded-md bg-[#2B2218] px-4 py-2 text-sm font-medium text-[#FAF7F2] transition hover:bg-[#3E3224]"
        >
          Ajouter ce bien
        </button>
      </form>
    </div>
  );
}
