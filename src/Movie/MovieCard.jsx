import React from "react";

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <div className="movie-card-inner">
        <div className="movie-card-front">
          <img src={movie.image} alt={movie.title} />
          <h3>{movie.title}</h3>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Durasi:</strong> {movie.duration} menit</p>
        </div>

        <div className="movie-card-back">
          <p>{movie.synopsis}</p>
        </div>
      </div>
    </div>
  );
}
