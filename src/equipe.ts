// Données d'exemple. Remplacer ce fichier par celui du cours si disponible.
export type Role = "gerant" | "vendeur" | "livreur";

export type Profil = {
  id: number;
  prenom: string;
  nom: string;
  role: Role;
  ville: string;
  photo?: string;
  competences: string[];
};

export const equipe: Profil[] = [
  { id: 1, prenom: "Awa", nom: "Diop", role: "gerant", ville: "Dakar", competences: ["Gestion", "Organisation"] },
  { id: 2, prenom: "Moussa", nom: "Fall", role: "vendeur", ville: "Thiès", competences: ["Vente", "Conseil"] },
  { id: 3, prenom: "Fatou", nom: "Ba", role: "livreur", ville: "Dakar", competences: ["Livraison"] },
  { id: 4, prenom: "Ibrahima", nom: "Sow", role: "vendeur", ville: "Saint-Louis", competences: [] },
];
