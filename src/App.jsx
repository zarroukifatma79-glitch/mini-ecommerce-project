import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Panier from "./Panier";
import Login from "./Login";

function App() {
  const [role, setRole] = useState(""); // admin / user / ""
  const [panier, setPanier] = useState({});

  const produits = [
    { id: 1, nom: "T-shirt bébé", prix: 25, image: "https://assets.theplace.com/image/upload/t_pdp_img_m,f_auto,q_auto/v1/ecom/assets/products/tcp/3046070/3046070_3247.png" },
    { id: 2, nom: "Logo minimaliste", prix: 15, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTshr9NUx0eoCFw0dHhzd3RWe9QTeKF8PzVaQ&s" },
    { id: 3, nom: "Carte Postale Design", prix: 20, image: "https://www.tuniprint.pro/wp-content/uploads/2022/06/impression_conception_carte_postale_personnalisee_a5_dl_tunisie.jpg" }
  ];

  const totalArticles = Object.values(panier).reduce((a,b) => a+b, 0);

  return (
    <div>
      {role && (
        <nav>
          <Link to="/" style={{ fontSize: "22px" }}>🛍️ Boutique</Link>
          <Link to="/panier" style={{ fontSize: "20px" }}>
            🛒 Panier (<span id="compteur">{totalArticles}</span>)
          </Link>
          <span style={{ marginLeft: "20px" }}>
            {role === "admin" ? "Admin" : "User"}
          </span>
        </nav>
      )}

      <Routes>
        {!role && <Route path="*" element={<Login setRole={setRole} />} />}
        {role && (
          <>
            <Route path="/" element={<Home panier={panier} setPanier={setPanier} produits={produits} />} />
            <Route path="/panier" element={<Panier panier={panier} setPanier={setPanier} produits={produits} />} />
          </>
        )}
      </Routes>
    </div>
  );
}

export default App;
