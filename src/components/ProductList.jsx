import ProductCard from "./ProductCard";
import { formatPrix } from "../utils/format";

const ProductList = ({ produits, onAjouter, favoris, basculerFavori }) => {
  if (produits.length === 0) {
    return <p className="vide">Aucun produit</p>;
  }

  return (
    <div className="cards">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          titre={produit.title}
          prix={formatPrix(produit.price)}
          image={produit.thumbnail}
          remise={produit.discountPercentage}
          stock={produit.stock}
          onAjouter={() => onAjouter(produit)}
          favori={favoris.includes(produit.id)}
          onBasculerFavori={() => basculerFavori(produit.id)}
        />
      ))}
    </div>
  );
};

export default ProductList;
