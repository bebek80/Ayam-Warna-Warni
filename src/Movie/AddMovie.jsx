import React, { useState } from "react";

export default function AddMovie({ addMovie }) {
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

    // Kirim data film baru ke App.jsx
    addMovie(newMovie);

    alert("✅ Film baru berhasil ditambahkan!");

    // Reset form
    setNewMovie({
      title: "",
      genre: "",
      duration: "",
      synopsis: "",
      image: "",
    });
  };

  return (
    <div className="container">
      <h2>Tambah Film</h2>
      <form onSubmit={handleAdd} className="form">
        <input
          name="title"
          placeholder="Judul"
          value={newMovie.title}
          onChange={handleChange}
          required
        />
        <input
          name="genre"
          placeholder="Genre"
          value={newMovie.genre}
          onChange={handleChange}
          required
        />
        <input
          name="duration"
          placeholder="Durasi (menit)"
          value={newMovie.duration}
          onChange={handleChange}
          required
        />
        <input
          name="image"
          placeholder="Link Gambar"
          value={newMovie.image}
          onChange={handleChange}
          required
        />
        <textarea
          name="synopsis"
          placeholder="Sinopsis"
          value={newMovie.synopsis}
          onChange={handleChange}
          required
        />
        <button type="submit">Tambah</button>
      </form>
    </div>
  );
}
