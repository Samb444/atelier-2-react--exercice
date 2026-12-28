type EtiquetteProps = {
  texte: string;
  couleur?: string;
  taille?: number;
};

export function Etiquette({
  texte,
  couleur = "#7b6fe8",
  taille = 14,
}: EtiquetteProps) {
  return (
    <span className="etiquette" style={{ backgroundColor: couleur, fontSize: taille }}>
      {texte}
    </span>
  );
}
