import { formaterPrix } from "../utils/format.js";

function Panier({ lignes, onRetirer, onVider }) {
  let total = 0;
  lignes.forEach((plante) => {
    total = total + plante.prix;
  });

  return (
    <aside className="panier" id="panier">
      <h2>Mon panier ({lignes.length})</h2>

      {lignes.length === 0 && <p className="panier-vide">Votre panier est vide.</p>}

      <ul className="panier-lignes">
        {lignes.map((plante, index) => (
          <li className="panier-ligne" key={index}>
            <span>{plante.nom} · {formaterPrix(plante.prix)}</span>
            <button type="button" className="panier-retirer" onClick={() => onRetirer(index)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>

      <p className="panier-total">Total : {formaterPrix(total)}</p>
      <button type="button" className="bouton" onClick={onVider}>Vider le panier</button>
    </aside>
  );
}

export default Panier;