const BarreRecherche = ({ valeur, onChanger }) => (
  <label className="search-bar">
    <span>Rechercher un produit</span>
    <input
      type="search"
      value={valeur}
      onChange={(event) => onChanger(event.target.value)}
      placeholder="Ex. Red"
    />
  </label>
);

export default BarreRecherche;
