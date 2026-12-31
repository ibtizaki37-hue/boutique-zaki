const CategoryFilter = ({ categories, categorieChoisie, onChoisir }) => (
  <div className="category-filter" aria-label="Filtrer par catégorie">
    {["tous", ...categories].map((categorie) => (
      <button
        type="button"
        key={categorie}
        className={categorieChoisie === categorie ? "active" : ""}
        aria-pressed={categorieChoisie === categorie}
        onClick={() => onChoisir(categorie)}
      >
        {categorie === "tous" ? "Tous" : categorie}
      </button>
    ))}
  </div>
);

export default CategoryFilter;
