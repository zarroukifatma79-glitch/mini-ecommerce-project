import React, { useState } from "react";
import "./AdminDashboard.css"; // On fera un CSS spécial

function AdminDashboard({ produits, setProduits }) {
  const [nouveauProduit, setNouveauProduit] = useState({
    nom: "",
    prix: "",
    image: "",
    quantite: 1,
  });

  const ajouterProduit = () => {
    setProduits([
      ...produits,
      {
        id: Date.now(),
        nom: nouveauProduit.nom,
        prix: parseFloat(nouveauProduit.prix),
        image: nouveauProduit.image,
        quantite: parseInt(nouveauProduit.quantite),
      },
    ]);
    setNouveauProduit({ nom: "", prix: "", image: "", quantite: 1 });
  };

  const supprimerProduit = (id) => {
    setProduits(produits.filter((p) => p.id !== id));
  };

  return (
    <div className="admin-page">
      <h1>Dashboard Admin</h1>
      <div className="stats">
        <p>Total produits : {produits.length}</p>
        <p>Total prix panier : {produits.reduce((a,b) => a + b.prix, 0)} €</p>
      </div>

      <div className="form-ajout">
        <input
          type="text"
          placeholder="Nom produit"
          value={nouveauProduit.nom}
          onChange={(e) => setNouveauProduit({ ...nouveauProduit, nom: e.target.value })}
        />
        <input
          type="number"
          placeholder="Prix"
          value={nouveauProduit.prix}
          onChange={(e) => setNouveauProduit({ ...nouveauProduit, prix: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={nouveauProduit.image}
          onChange={(e) => setNouveauProduit({ ...nouveauProduit, image: e.target.value })}
        />
        <button onClick={ajouterProduit}>Ajouter Produit</button>
      </div>

      <div className="tableau-produits">
        {produits.map((p) => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.nom} className="image-produit" />
            <h3>{p.nom}</h3>
            <p>{p.prix} €</p>
            <p>Quantité : {p.quantite}</p>
            <button onClick={() => supprimerProduit(p.id)}>Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
