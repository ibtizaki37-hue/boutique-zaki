const ProductCard = ({ titre, prix, image, remise, stock, onAjouter, favori, onBasculerFavori }) => {
  return (
    <article className="ProductCard">
      {remise > 10 && <span className="badge badge-promo">Promo</span>}
      {stock < 10 && <span className="badge badge-stock">Stock limité</span>}
      <img src={image} alt={titre} loading="lazy" />
      <h3>{titre}</h3>
      <p>{prix}</p>
      <p>{stock > 0 ? `${stock} en stock` : "Rupture de stock"}</p>
      <div className="product-actions">
        <button
          className={`favorite-button${favori ? " is-favorite" : ""}`}
          type="button"
          onClick={onBasculerFavori}
          aria-label={favori ? `Retirer ${titre} des favoris` : `Ajouter ${titre} aux favoris`}
          aria-pressed={favori}
        >
          {favori ? "♥" : "♡"}
        </button>
        <button type="button" onClick={onAjouter} disabled={stock <= 0}>
          Ajouter au panier
        </button>
      </div>
    </article>
  );
};

export default ProductCard
