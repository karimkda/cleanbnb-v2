"use client";

import { useState } from "react";

type CategorieVeille = "Toutes" | "Réglementation" | "Fiscalité" | "Tourisme & Plateformes";

interface SourceOfficielle {
  nom: string;
  organisme: string;
  perimetre: string;
  url: string;
}

interface ArticleVeille {
  id: number;
  categorie: Exclude<CategorieVeille, "Toutes">;
  impact: "Critique" | "Élevé" | "Moyen";
  zone: string;
  titre: string;
  resume: string;
  actionConciergerie: string;
  sourceNom: string;
  sourceUrl: string;
}

const SOURCES_OFFICIELLES: SourceOfficielle[] = [
  {
    nom: "Légifrance",
    organisme: "Secrétariat général du Gouvernement",
    perimetre: "Loi Le Meur (2024-1039), Code du tourisme (art. L.324-1-1) & CGI (art. 50-0)",
    url: "https://www.legifrance.gouv.fr",
  },
  {
    nom: "BOFiP-Impôts",
    organisme: "Direction Générale des Finances Publiques (DGFiP)",
    perimetre: "Doctrine LMNP / LMP, Micro-BIC, amortissements & régime TVA conciergerie",
    url: "https://bofip.impots.gouv.fr",
  },
  {
    nom: "Service-Public Pro",
    organisme: "DILA · Administration française",
    perimetre: "Déclaration en mairie, classement meublé, loi Hoguet & seuils URSSAF",
    url: "https://entreprendre.service-public.fr",
  },
  {
    nom: "Taxe de séjour · DGFiP",
    organisme: "Portail national des délibérations",
    perimetre: "Barèmes communaux et intercommunaux (59 · 62 · 80 · 60 · 02) & collecte plateformes",
    url: "https://taxesejour.impots.gouv.fr",
  },
];

const ARTICLES_INITIAUX: ArticleVeille[] = [
  {
    id: 1,
    categorie: "Réglementation",
    impact: "Critique",
    zone: "Côte d'Opale & Littoral (62 · 80)",
    titre: "Loi Le Meur : numéro d'enregistrement et quotas locaux",
    resume:
      "Généralisation de l'enregistrement en mairie avec justificatifs, abaissement possible du plafond de résidence principale à 90 jours par délibération et pouvoirs accrus des communes.",
    actionConciergerie:
      "Vérifier systématiquement le numéro d'enregistrement avant la mise en ligne de chaque annonce.",
    sourceNom: "Légifrance · Code du tourisme",
    sourceUrl: "https://www.legifrance.gouv.fr",
  },
  {
    id: 2,
    categorie: "Fiscalité",
    impact: "Élevé",
    zone: "National · Propriétaires bailleurs",
    titre: "Abattements Micro-BIC et réintégration des amortissements LMNP",
    resume:
      "Plafonds et abattements réduits pour les meublés non classés (30 %) contre 50 % pour les meublés classés. Réintégration des amortissements dans le calcul de la plus-value à la revente.",
    actionConciergerie:
      "Proposer aux propriétaires le classement meublé de tourisme pour préserver leur abattement fiscal.",
    sourceNom: "BOFiP-Impôts · DGFiP",
    sourceUrl: "https://bofip.impots.gouv.fr",
  },
  {
    id: 3,
    categorie: "Tourisme & Plateformes",
    impact: "Moyen",
    zone: "Hauts-de-France (59 · 62 · 80 · 60 · 02)",
    titre: "Barèmes de taxe de séjour et collecte automatique",
    resume:
      "Actualisation des taux proportionnels (1 % à 5 % selon classement) et taxes additionnelles départementales/régionales sur Airbnb, Booking et Abritel.",
    actionConciergerie:
      "Contrôler le paramétrage du classement sur chaque plateforme pour éviter tout écart de collecte.",
    sourceNom: "Portail Taxe de séjour · DGFiP",
    sourceUrl: "https://taxesejour.impots.gouv.fr",
  },
  {
    id: 4,
    categorie: "Réglementation",
    impact: "Élevé",
    zone: "Métropole Européenne de Lille (59)",
    titre: "Compensation, changement d'usage et périmètre loi Hoguet",
    resume:
      "Encadrement strict de la transformation de logements en meublés touristiques sur Lille et distinction juridique entre mandat de gestion locative et prestations d'intendance.",
    actionConciergerie:
      "Auditer le règlement de copropriété, l'autorisation municipale et le périmètre contractuel du mandat.",
    sourceNom: "Service-Public Pro",
    sourceUrl: "https://entreprendre.service-public.fr",
  },
];

export default function VeillePage() {
  const [articles, setArticles] = useState<ArticleVeille[]>(ARTICLES_INITIAUX);
  const [categorieActive, setCategorieActive] = useState<CategorieVeille>("Toutes");
  const [recherche, setRecherche] = useState("");
  const [nouveauTitre, setNouveauTitre] = useState("");
  const [nouveauResume, setNouveauResume] = useState("");
  const [nouvelleCategorie, setNouvelleCategorie] =
    useState<Exclude<CategorieVeille, "Toutes">>("Réglementation");

  const articlesFiltres = articles.filter((art) => {
    const matchCat =
      categorieActive === "Toutes" || art.categorie === categorieActive;
    const texte = `${art.titre} ${art.resume} ${art.zone}`.toLowerCase();
    const matchRecherche = texte.includes(recherche.toLowerCase());
    return matchCat && matchRecherche;
  });

  const ajouterNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nouveauTitre.trim() || !nouveauResume.trim()) return;
    setArticles([
      {
        id: Date.now(),
        categorie: nouvelleCategorie,
        impact: "Élevé",
        zone: "Hauts-de-France",
        titre: nouveauTitre.trim(),
        resume: nouveauResume.trim(),
        actionConciergerie: "À intégrer dans la checklist d'audit propriétaire.",
        sourceNom: "Note interne · Veille locale",
        sourceUrl: "https://www.legifrance.gouv.fr",
      },
      ...articles,
    ]);
    setNouveauTitre("");
    setNouveauResume("");
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#E6DFD3] bg-white p-6">
        <p className="text-xs font-medium uppercase text-[#B89B6A]">
          Module 1 · Hauts-de-France (59 · 62 · 80 · 60 · 02)
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-[#2B2218]">
          Veille réglementaire, fiscale &amp; touristique
        </h1>
        <p className="mt-2 text-sm text-[#5C5042]">
          Filtrez les alertes juridiques, fiscales et locales ou consultez directement les 4 sources officielles de référence.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(["Toutes", "Réglementation", "Fiscalité", "Tourisme & Plateformes"] as CategorieVeille[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategorieActive(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    categorieActive === cat
                      ? "bg-[#2B2218] text-[#FAF7F2]"
                      : "border border-[#E6DFD3] bg-[#FAF7F2] text-[#2B2218] hover:border-[#B89B6A]"
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <input
            type="text"
            placeholder="Rechercher (ex: Le Touquet, LMNP, Lille...)"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-1.5 text-sm text-[#2B2218] sm:w-72"
          />
        </div>
      </div>

      <section className="rounded-xl border border-[#E6DFD3] bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase text-[#B89B6A]">
              Référentiel vérifié
            </p>
            <h2 className="mt-0.5 font-serif text-lg font-semibold text-[#2B2218]">
              Sources juridiques &amp; fiscales officielles
            </h2>
          </div>
          <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#5C5042]">
            4 sources actives
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SOURCES_OFFICIELLES.map((source) => (
            <a
              key={source.nom}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] p-4 transition hover:border-[#B89B6A]"
            >
              <div>
                <p className="font-serif text-base font-semibold text-[#2B2218] group-hover:text-[#B89B6A]">
                  {source.nom} ↗
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#B89B6A]">
                  {source.organisme}
                </p>
                <p className="mt-2 text-xs text-[#5C5042]">{source.perimetre}</p>
              </div>
              <p className="mt-3 text-[11px] font-medium text-[#2B2218] underline">
                Consulter le portail
              </p>
            </a>
          ))}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {articlesFiltres.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-[#E6DFD3] bg-white p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#F5F2EC] px-2.5 py-0.5 text-xs font-medium text-[#B89B6A]">
                  {item.categorie}
                </span>
                <span className="text-xs font-semibold text-[#2B2218]">
                  Impact : {item.impact}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#5C5042]">{item.zone}</p>
              <h2 className="mt-1 font-serif text-lg font-semibold text-[#2B2218]">
                {item.titre}
              </h2>
              <p className="mt-2 text-sm text-[#5C5042]">{item.resume}</p>
            </div>

            <div className="mt-4 space-y-2">
              <div className="rounded-lg bg-[#FAF7F2] p-3 text-xs text-[#2B2218]">
                <strong>Action Clean BnB :</strong> {item.actionConciergerie}
              </div>
              <div className="flex justify-end">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#B89B6A] hover:underline"
                >
                  Source : {item.sourceNom} ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={ajouterNote}
        className="rounded-xl border border-[#E6DFD3] bg-white p-6"
      >
        <h2 className="font-serif text-lg font-semibold text-[#2B2218]">
          Ajouter une note de veille locale
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Titre (ex: Arrêté mairie Wimereux)"
            value={nouveauTitre}
            onChange={(e) => setNouveauTitre(e.target.value)}
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          />
          <select
            value={nouvelleCategorie}
            onChange={(e) =>
              setNouvelleCategorie(
                e.target.value as Exclude<CategorieVeille, "Toutes">
              )
            }
            className="rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
          >
            <option value="Réglementation">Réglementation</option>
            <option value="Fiscalité">Fiscalité</option>
            <option value="Tourisme & Plateformes">Tourisme &amp; Plateformes</option>
          </select>
          <button
            type="submit"
            className="rounded-md bg-[#2B2218] px-4 py-2 text-sm font-medium text-[#FAF7F2] transition hover:bg-[#3E3224]"
          >
            Enregistrer la note
          </button>
        </div>
        <textarea
          rows={2}
          placeholder="Détail de la règle ou point de vigilance..."
          value={nouveauResume}
          onChange={(e) => setNouveauResume(e.target.value)}
          className="mt-3 w-full rounded-md border border-[#D8CFC0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2B2218]"
        />
      </form>
    </div>
  );
}
