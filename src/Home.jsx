function Home({ panier, setPanier, produits }) {

  const ajouterProduit = (id) => {
    const compteur = document.getElementById("compteur");
    compteur.classList.add("pulse3d");

    setPanier({
      ...panier,
      [id]: panier[id] ? panier[id] + 1 : 1
    });

    setTimeout(() => compteur.classList.remove("pulse3d"), 400);
  };

  return (
    <div className="produits">
      {produits.map((p) => (
        <div key={p.id} className="card">
          <img src={p.image} alt={p.nom} className="image-produit" />
          <h2>{p.nom}</h2>
          <p style={{ fontSize: "20px", color: "#444" }}>{p.prix} €</p>
          <button onClick={() => ajouterProduit(p.id)}>Ajouter au panier</button>
        </div>
      ))}
    </div>
  );
}

export default Home;
