
function Bandeau({ message, onFermer }) {
  return (
    <div className="bandeau">
      <p>{message}</p>
      <button type="button" onClick={onFermer}>Fermer</button>
    </div>
  );
}

export default Bandeau;
