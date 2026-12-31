function Header({ nombreArticles = 0 }) {
  return (
    <header className="Header" id="accueil">
      <h1>Ma Boutique</h1>
      <nav aria-label="Navigation principale">
        <ul>
          <li><a href="#accueil">Accueil</a></li>
          <li><a href="#produits">Produits</a></li>
          <li><a href="#panier">Panier ({nombreArticles})</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
