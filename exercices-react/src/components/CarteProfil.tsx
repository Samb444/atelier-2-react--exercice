import type { Profil, Role } from "../equipe";
import { Avatar } from "./Avatar";
import { ListeCompetences } from "./ListeCompetences";

function libelleRole(role: Role): string {
  switch (role) {
    case "gerant": return "Gérant(e)";
    case "vendeur": return "Vendeur(se)";
    case "livreur": return "Livreur(se)";
  }
}

export function CarteProfil({ profil }: { profil: Profil }) {
  return (
    <article className="profil">
      <Avatar prenom={profil.prenom} nom={profil.nom} photo={profil.photo} />
      <h3>{profil.prenom} {profil.nom}</h3>
      <p>{libelleRole(profil.role)} · {profil.ville}</p>
      <ListeCompetences competences={profil.competences} />
    </article>
  );
}
