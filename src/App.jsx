import A from "./A";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">
                Liste des utilisateurs
            </h1>

            <A />
        </div>
    );
}

export default App;

/*
import "bootstrap/dist/css/bootstrap.min.css";
import Card from "./components/Card";
import hero from "./assets/icone1.png";

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">
        Exercice Cards
      </h1>

      <div className="d-flex flex-wrap gap-3 justify-content-center">
        <Card
          nom="Masseur"
          prenom="Adil"
          image={hero}
          email="-"
          phone="-"
        />

        <Card
          nom="Bennouna"
          prenom="Youssef"
          image={hero}
          email="-"
          phone="-"
        />

        <Card
          nom="noob"
          prenom="Akram"
          image={hero}
          email="-"
          phone="-"
        />

        <Card
          nom="gattouz"
          prenom="Yassine"
          image={hero}
          email="-"
          phone="-"
        />
      </div>
    </div>
  );
}

export default App;

*/


/*
import "bootstrap/dist/css/bootstrap.min.css";
import Auth from "./components/Auth";

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">
        Exercice Formulaire
      </h1>

      <Auth />
    </div>
  );
}

export default App;
*/


/*
import { useState, useEffect } from "react";

function App() {
  const [compteur, setCompteur] = useState(0);

  function handleClick() {
    setCompteur(compteur + 1);
  }

  useEffect(() => {
    document.title = `Vous avez cliqué ${compteur} fois`;
  }, [compteur]);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Exercice useEffect</h1>

      <p>Compteur : {compteur}</p>

      <button onClick={handleClick}>
        Cliquer : {compteur}
      </button>
    </div>
  );
}

export default App;

*/

/*
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/views/Home";
import User from "./components/model/User";
import Navbar from "./components/views/Navbar";

export default function App() {
    return (
        <Router>
            <Navbar/>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/user/:id" element={<User />} />
            </Routes>
        </Router>
    );
}
*/

