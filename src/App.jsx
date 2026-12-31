import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import Panier from "./components/Panier";
import CategoryFilter from "./components/CategoryFilter";
import BarreRecherche from "./components/BarreRecherche";
import FormulaireContact from "./components/FormulaireContact";
import FormulaireCommande from "./components/FormulaireCommande";
import produits, { categories } from "./data/produits";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorieChoisie, setCategorieChoisie] = useState("tous");
  const [recherche, setRecherche] = useState("");
  const [confirmationCommande, setConfirmationCommande] = useState("");

  const ajouterAuPanier = (produit) => {
    setConfirmationCommande("");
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

  const produitsFiltres = produits.filter((produit) => {
    const correspondCategorie = categorieChoisie === "tous" || produit.category === categorieChoisie;
    const correspondRecherche = produit.title.toLowerCase().includes(recherche.trim().toLowerCase());
    return correspondCategorie && correspondRecherche;
  });

  const confirmerCommande = ({ nom }) => {
    setPanier([]);
    setConfirmationCommande(`Merci ${nom}, votre commande est enregistrée`);
  };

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
          <BarreRecherche valeur={recherche} onChanger={setRecherche} />
          <ProductList
            produits={produitsFiltres}
            onAjouter={ajouterAuPanier}
            favoris={favoris}
            basculerFavori={basculerFavori}
          />
        </Section>
        <Section titre="Mon panier" id="panier">
          <Panier articles={panier} onSupprimer={supprimerDuPanier} />
          {confirmationCommande && <p className="order-success" role="status">{confirmationCommande}</p>}
          {panier.length > 0 && <FormulaireCommande onConfirmer={confirmerCommande} />}
        </Section>
        <Section titre="Contactez-nous" id="contact">
          <FormulaireContact />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
