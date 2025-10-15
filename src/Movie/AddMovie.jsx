import React, { useState } from "react";
import moviesData from "./MovieData";

export default function AddMovie() {
  const [movies, setMovies] = useState(moviesData);
  const [newMovie, setNewMovie] = useState({
    title: "",
    genre: "",
    duration: "",
    synopsis: "",
    image: "",
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setMovies([...movies, newMovie]);
    alert("Film baru berhasil ditambahkan (lokal)!");
    setNewMovie({ title: "", genre: "", duration: "", synopsis: "", image: "" });
  };

  return (
    <div className="container">
      <h2>Tambah Film</h2>
      <form onSubmit={handleAdd} className="form">
        <input name="title" placeholder="Judul" value={newMovie.title} onChange={handleChange} required />
        <input name="genre" placeholder="Genre" value={newMovie.genre} onChange={handleChange} required />
        <input name="duration" placeholder="Durasi" value={newMovie.duration} onChange={handleChange} required />
        <input name="image" placeholder="Link Gambar" value={newMovie.image} onChange={handleChange} required />
        <textarea name="synopsis" placeholder="Sinopsis" value={newMovie.synopsis} onChange={handleChange} required />
        <button type="submit">Tambah</button>
      </form>
    </div>
  );
}
