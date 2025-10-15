import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Movie/Home";
import AddMovie from "./Movie/AddMovie";
import movieData from "./Movie/MovieData";
import "./App.css";

export default function App() {
  const [movies, setMovies] = useState(movieData);

  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  return (
    <Router>
      <header className="navbar">
        <h1 className="logo">🐥 MovieZone</h1>
        <nav>
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/add" className="nav-link">Add Movie</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home movies={movies} />} />
          <Route path="/add" element={<AddMovie addMovie={addMovie} />} />
        </Routes>
      </main>
    </Router>
  );
}
