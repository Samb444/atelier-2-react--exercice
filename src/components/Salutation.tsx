type SalutationProps = {
  prenom: string;
  ville: string;
};

export function Salutation({ prenom, ville }: SalutationProps) {
  return <p>Bonjour {prenom} de {ville} !</p>;
}
