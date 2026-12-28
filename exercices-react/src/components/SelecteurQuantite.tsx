import { useState } from "react";

export function SelecteurQuantite() {
  const [quantite, setQuantite] = useState(1);
  return (
    <div>
      <p>Quantité : {quantite}</p>
      <div className="actions">
        <button type="button" disabled={quantite === 1}
          onClick={() => setQuantite((q) => Math.max(1, q - 1))}>−</button>
        <button type="button" disabled={quantite === 10}
          onClick={() => setQuantite((q) => Math.min(10, q + 1))}>+</button>
        <button type="button" onClick={() => setQuantite(1)}>Réinitialiser</button>
      </div>
      {quantite === 10 && <p>Maximum : 10 articles par commande.</p>}
    </div>
  );
}
