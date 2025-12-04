function Panier({ panier, setPanier, produits }) {

  const augmenter = (id) => setPanier({ ...panier, [id]: panier[id] + 1 });

  const diminuer = (id) => {
    if (panier[id] > 1) {
      setPanier({ ...panier, [id]: panier[id] - 1 });
    } else {
      const newPanier = { ...panier };
      delete newPanier[id];
      setPanier(newPanier);
    }
  };

  const viderPanier = () => setPanier({});

  const totalPrix = Object.entries(panier).reduce((total, [id, qty]) => {
    const p = produits.find(prod => prod.id === parseInt(id));
    return total + p.prix * qty;
  }, 0);

  return (
    <div style={{ padding: "30px" }}>
      <h1>🛒 Votre Panier</h1>

      {Object.keys(panier).length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <div>
          <div className="produits">
            {Object.entries(panier).map(([id, qty]) => {
              const p = produits.find(prod => prod.id === parseInt(id));
              return (
                <div key={p.id} className="card">
                  <img src={p.image} alt={p.nom} className="image-produit" />
                  <h3>{p.nom}</h3>
                  <p>{p.prix} €</p>
                  <p>Quantité: {qty}</p>
                  <div>
                    <button onClick={() => diminuer(p.id)}>-</button>
                    <button onClick={() => augmenter(p.id)}>+</button>
                  </div>
                  <button onClick={() => {
                    const newPanier = { ...panier };
                    delete newPanier[p.id];
                    setPanier(newPanier);
                  }} style={{ background: "#e63f87", marginTop: "5px" }}>
                    Supprimer
                  </button>
                </div>
              )
            })}
          </div>

          <h2>Total: {totalPrix} €</h2>
          <button onClick={viderPanier} style={{ marginTop: "20px" }}>Vider le panier</button>
        </div>
      )}
    </div>
  );
}

export default Panier;
