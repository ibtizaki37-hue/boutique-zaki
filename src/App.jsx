import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import Panier from "./components/Panier";
import CategoryFilter from "./components/CategoryFilter";
import produits, { categories } from "./data/produits";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorieChoisie, setCategorieChoisie] = useState("tous");

  const ajouterAuPanier = (produit) => {
    setPanier((panierActuel) =>
      panierActuel.some((article) => article.id === produit.id)
        ? panierActuel
        : [...panierActuel, produit],
    );
  };

  const supprimerDuPanier = (id) => {
    setPanier((panierActuel) => panierActuel.filter((article) => article.id !== id));
  };

  const basculerFavori = (id) => {
    setFavoris((favorisActuels) =>
      favorisActuels.includes(id)
        ? favorisActuels.filter((favoriId) => favoriId !== id)
        : [...favorisActuels, id],
    );
  };

  const produitsFiltres = categorieChoisie === "tous"
    ? produits
    : produits.filter((produit) => produit.category === categorieChoisie);

  return (
    <div className="App">
      <Header nombreArticles={panier.length} />
      <main>
        <Section titre="Catégories" id="categories">
          <CategoryFilter
            categories={categories}
            categorieChoisie={categorieChoisie}
            onChoisir={setCategorieChoisie}
          />
        </Section>
        <Section titre="Nos produits" id="produits">
          <ProductList
            produits={produitsFiltres}
            onAjouter={ajouterAuPanier}
            favoris={favoris}
            basculerFavori={basculerFavori}
          />
        </Section>
        <Section titre="Mon panier" id="panier">
          <Panier articles={panier} onSupprimer={supprimerDuPanier} />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
