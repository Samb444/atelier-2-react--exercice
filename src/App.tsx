import { Salutation } from "./components/Salutation";
import { Etiquette } from "./components/Etiquette";
import { CarteProfil } from "./components/CarteProfil";
import { SelecteurQuantite } from "./components/SelecteurQuantite";
import { ChampPrenom } from "./components/ChampPrenom";
import { equipe } from "./equipe";

function App() {
  return (
    <main>
      <h1>Exercices React</h1>
      <section>
        <h2>1. Salutation</h2>
        <Salutation prenom="Awa" ville="Dakar" />
        <Salutation prenom="Moussa" ville="Thiès" />
      </section>
      <section>
        <h2>2. Etiquette</h2>
        <div className="actions">
          <Etiquette texte="Nouveau" />
          <Etiquette texte="Promo" couleur="crimson" />
          <Etiquette texte="Livraison gratuite" couleur="seagreen" taille={20} />
        </div>
      </section>
      <section>
        <h2>3. L’équipe de la boutique</h2>
        <div className="grille">
          {equipe.map((profil) => <CarteProfil key={profil.id} profil={profil} />)}
        </div>
      </section>
      <section>
        <h2>4. SelecteurQuantite</h2>
        <SelecteurQuantite />
      </section>
      <section>
        <h2>5. ChampPrenom</h2>
        <ChampPrenom />
      </section>
    </main>
  );
}

export default App;
