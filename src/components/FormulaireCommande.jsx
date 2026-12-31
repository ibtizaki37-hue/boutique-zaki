import { useState } from "react";

const valeursInitiales = { nom: "", adresse: "", telephone: "", paiement: "livraison" };

const FormulaireCommande = ({ onConfirmer }) => {
  const [valeurs, setValeurs] = useState(valeursInitiales);

  const modifierChamp = (event) => {
    setValeurs({ ...valeurs, [event.target.name]: event.target.value });
  };

  const confirmer = (event) => {
    event.preventDefault();
    onConfirmer(valeurs);
    setValeurs(valeursInitiales);
  };

  return (
    <form className="formulaire" onSubmit={confirmer}>
      <input name="nom" value={valeurs.nom} onChange={modifierChamp} placeholder="Nom" required />
      <input name="adresse" value={valeurs.adresse} onChange={modifierChamp} placeholder="Adresse" required />
      <input name="telephone" type="tel" value={valeurs.telephone} onChange={modifierChamp} placeholder="Téléphone" required />
      <select name="paiement" value={valeurs.paiement} onChange={modifierChamp}>
        <option value="livraison">Paiement à la livraison</option>
        <option value="carte">Carte bancaire</option>
      </select>
      <button type="submit">Confirmer la commande</button>
    </form>
  );
};

export default FormulaireCommande;
