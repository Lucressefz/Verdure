// Presque tout le site est écrit dans ce seul composant.
// Hero et Footer sont déjà extraits : servez-vous-en comme modèles.
// Partie 1 du TP : extraire CartePlante et Header.

import { useState } from "react";
import { plantes } from "./data/plantes.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import CartePlante from "./components/CartePlante.jsx";
import Conseil from "./components/Conseil.jsx";
import Footer from "./components/Footer.jsx";
import Bandeau from "./components/Bandeau.jsx";


const CONSEILS = [
  { id: 1, titre: "Arroser moins", texte: "La plupart des plantes meurent d’un excès d’eau, touchez la terre avant d’arroser." },
  { id: 2, titre: "Tourner le pot", texte: "Un quart de tour chaque semaine pour une pousse bien droite." },
  { id: 3, titre: "Dépoussiérer", texte: "Un chiffon humide sur les feuilles, elles captent mieux la lumière." },
];





function App() {
  const [sombre, setSombre] = useState(false);
  const [afficherBandeau, setAfficherBandeau] = useState(true);
  const [difficulte, setDifficulte] = useState("toutes");
  const [recherche, setRecherche] = useState("");

  const plantesFiltrees = plantes.filter((plante) => {
  const correspondDifficulte =
    difficulte === "toutes" || plante.difficulte === difficulte;

  const texte = recherche.toLowerCase();

  const correspondRecherche =
    plante.nom.toLowerCase().includes(texte) ||
    plante.nomLatin.toLowerCase().includes(texte);

  return correspondDifficulte && correspondRecherche;
});


  function basculerTheme() {
    setSombre(!sombre);
  }

  return (
    <div className={sombre ? "site sombre" : "site"}>
      <Header sombre={sombre} onBasculerTheme={basculerTheme} />

    {afficherBandeau && (<Bandeau message="Livraison offerte dès 40 € d’achat" onFermer={() => setAfficherBandeau(false)}/>)}

      <Hero />

      <div className="boutique-page" id="boutique">
        <section className="boutique">
          <div className="boutique-entete">
            <h2>Toutes nos plantes</h2>
            <p className="nb-plantes">{plantesFiltrees.length} plante{plantesFiltrees.length > 1 ? "s" : ""}</p>
          </div>


          <div className="outils">
            <input type="search" placeholder="Rechercher une plante…"
             value={recherche}
             onChange={(e) => setRecherche(e.target.value)}/>
            <select
              value={difficulte}
              onChange={(e) => setDifficulte(e.target.value)}>
              <option value="toutes">Toutes les difficultés</option>
              <option value="facile">Facile</option>
              <option value="intermediaire">Intermédiaire</option>
              <option value="expert">Expert</option>
            </select>
          </div>


          <div className="produits">
            {plantesFiltrees.map((plante) => (
              <CartePlante key={plante.id} plante={plante} />
            ))}
          </div>       


        </section>

        <aside className="panier" id="panier">
          <h2>Mon panier (0)</h2>
          <p className="panier-vide">Votre panier est vide.</p>
          <p className="panier-total">Total : 0,00 €</p>
          <button type="button" className="bouton">Vider le panier</button>
        </aside>
      </div>

      <section className="conseils">
        {CONSEILS.map((conseil) => (
          <Conseil key={conseil.id} titre={conseil.titre} texte={conseil.texte} />
        ))}
      </section>

      <Footer />
    </div>
  );
}

export default App;