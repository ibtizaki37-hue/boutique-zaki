import { useState } from "react";

const valeursInitiales = { nom: "", email: "", message: "" };

const FormulaireContact = () => {
  const [valeurs, setValeurs] = useState(valeursInitiales);
  const [envoye, setEnvoye] = useState(false);

  const modifierChamp = (event) => {
    setValeurs({ ...valeurs, [event.target.name]: event.target.value });
    setEnvoye(false);
  };

  const envoyer = (event) => {
    event.preventDefault();
    setValeurs(valeursInitiales);
    setEnvoye(true);
  };

  return (
    <form className="formulaire" onSubmit={envoyer}>
      <input name="nom" value={valeurs.nom} onChange={modifierChamp} placeholder="Nom" required />
      <input name="email" type="email" value={valeurs.email} onChange={modifierChamp} placeholder="E-mail" required />
      <textarea name="message" value={valeurs.message} onChange={modifierChamp} placeholder="Message" required />
      <button type="submit">Envoyer</button>
      {envoye && <p className="form-success" role="status">Merci, votre message est envoyé</p>}
    </form>
  );
};

export default FormulaireContact;
