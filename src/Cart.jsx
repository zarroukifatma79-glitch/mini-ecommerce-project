function Cart({ cart }) {
  return (
    <div className="cart-container">
      <h1>🛒 Votre Panier</h1>

      {cart.length === 0 ? (
        <p>Le panier est vide.</p>
      ) : (
        cart.map((item, index) => (
          <div className="cart-item" key={index}>
            <img src={item.image} alt={item.nom} />
            <div>
              <h3>{item.nom}</h3>
              <p>{item.prix} €</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;
