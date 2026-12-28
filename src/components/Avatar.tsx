type AvatarProps = {
  prenom: string;
  nom: string;
  photo?: string;
};

export function Avatar({ prenom, nom, photo }: AvatarProps) {
  if (photo) {
    return <img className="avatar" src={photo} alt={`Photo de ${prenom} ${nom}`} />;
  }
  return <span className="avatar initiales">{prenom[0]}{nom[0]}</span>;
}
