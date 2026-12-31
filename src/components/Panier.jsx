import { formatPrix } from "../utils/format";

const Panier = ({ articles, onSupprimer }) => {
  if (articles.length === 0) {
    return <p className="cart-empty">Votre panier est vide</p>;
  }

  const total = articles.reduce((somme, produit) => somme + produit.price, 0);

  return (
    <div className="cart-list">
      {articles.map((produit) => (
        <div className="cart-row" key={produit.id}>
          <span>{produit.title}</span>
          <span>{formatPrix(produit.price)}</span>
          <button type="button" onClick={() => onSupprimer(produit.id)}>
            Supprimer
          </button>
        </div>
      ))}
      <p className="cart-total">Total : {formatPrix(total)}</p>
    </div>
  );
};

export default Panier;
