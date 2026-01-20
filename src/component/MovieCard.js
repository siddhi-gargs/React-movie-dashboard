import "../styles.css";
import React from "react";

const ratings = [
  { cond: (x) => x > 7, value: "rating-good" },
  { cond: (x) => x < 7 && x > 3, value: "rating-ok" },
];

export const calRating = (rating) => {
  const ratingObj = ratings.find((fun) => fun.cond(rating));
  return ratingObj ? ratingObj.value : "rating-bad";
};

export default function MovieCard({ movie }) {
  return (
    <div key={movie.id} className="movie-card">
      <img src={`images/${movie.image}`} alt={movie.title} />
      <div className="movie-card-info">
        <h2 className="movie-card-title">{movie.title}</h2>
        <p className="movie-card-genre">{movie.genre}</p>
        <p className={`movie-card-rating ${calRating(movie.rating)}`}>
          Rating: {movie.rating}
        </p>
      </div>
    </div>
  );
}
