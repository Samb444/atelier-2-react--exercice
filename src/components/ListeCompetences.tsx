type ListeCompetencesProps = {
  competences: string[];
};

export function ListeCompetences({ competences }: ListeCompetencesProps) {
  if (competences.length === 0) {
    return <p>Aucune compétence renseignée</p>;
  }
  return (
    <ul>
      {competences.map((competence, index) => (
        <li key={`${competence}-${index}`}>{competence}</li>
      ))}
    </ul>
  );
}
