import { useState } from "react";

export function ChampPrenom() {
  const [prenom, setPrenom] = useState("");
  return (
    <div>
      <label htmlFor="prenom">Votre prénom</label>
      <input id="prenom" value={prenom}
        onChange={(evenement) => setPrenom(evenement.target.value)} />
      <p>{prenom ? `Bonjour ${prenom} !` : "Tapez votre prénom..."}</p>
      <p>Nombre de caractères : {prenom.length}</p>
      <button type="button" onClick={() => setPrenom("")}>Effacer</button>
    </div>
  );
}
