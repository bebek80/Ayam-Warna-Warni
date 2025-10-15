import React, { useState } from "react";
import MovieList from "./MovieList";

export default function Home({ movies }) {
  const [filter, setFilter] = useState("All");

  const filteredMovies =
    filter === "All" ? movies : movies.filter((m) => m.genre === filter);

  return (
    <div className="container">
      <h2>Daftar Film</h2>

      <div className="filter">
        <label>Filter Genre: </label>
        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="All">Semua</option>
          <option value="Action">Action</option>
          <option value="Horror">Horror</option>
          <option value="Comedy">Comedy</option>
          <option value="Drama">Drama</option>
        </select>
      </div>

      <MovieList movies={filteredMovies} />
    </div>
  );
}
