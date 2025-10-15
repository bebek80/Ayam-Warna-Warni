import React from "react";
import { useState } from "react";
import Home from "./Movie/Home";
import AddMovie from "./Movie/AddMovie";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <header>
        <h1>🐥 Movie App</h1>
        <nav>
          <a href="#" onClick={() => setPage("home")}>Home</a>
          <a href="#" onClick={() => setPage("add")}>Add Movie</a>
        </nav>
      </header>

      <div className="container">
        {page === "home" && <Home />}
        {page === "add" && <AddMovie />}
      </div>
    </>
  );
}

export default App;
