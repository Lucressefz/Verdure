import { useState } from "react";
import { formaterPrix } from "../utils/format.js";

const LIBELLES = { facile: "Facile", intermediaire: "Intermédiaire", expert: "Expert" };

function CartePlante({ plante }) {
  const [jaime, setJaime] = useState(0);                         
  const [detailsOuverts, setDetailsOuverts] = useState(false);   

  return (
    <article className="produit">
      <div>
        <div className="produit-image" style={{ backgroundColor: plante.couleur }}></div>
        <p className="etiquette">{LIBELLES[plante.difficulte]}</p>
        {plante.prix < 15 && (<p className="etiquette etiquette-prix">Petit prix</p>)}
        <h3>{plante.nom}</h3>
        <p className="nom-latin">{plante.nomLatin}</p>
        <div className="liens-carte">
          {/* N3 */}
          <button type="button" className="lien-details" onClick={() => setJaime(jaime + 1)}>
            J’aime ({jaime})
          </button>
          {/* N4 */}
          <button
            type="button"
            className="lien-details"
            onClick={() => setDetailsOuverts(!detailsOuverts)}
          >
            {detailsOuverts ? "Masquer" : "Détails"}
          </button>
        </div>
        {/* N4 */}
        {detailsOuverts && (
          <div className="details">
            <p>Lumière : {plante.lumiere}</p>
            <p>Arrosage : {plante.arrosage}</p>
          </div>
        )}
      </div>
      <div className="produit-bas">
        <p className="prix">{formaterPrix(plante.prix)}</p>
        <button type="button" className="bouton-ajouter">Ajouter</button>
      </div>
    </article>
  );
}

export default CartePlante;