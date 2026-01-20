import "../styles.css";
import React, { useState, useEffect } from "react";
import MovieCard from "./MovieCard";
import { calRating } from "./MovieCard";

export default function MoviesGrid() {
  const [movies, setMovies] = useState([]);
  const [titleSearch, setSearch] = useState("");
  const [genre, setGenre] = useState("All Genre");
  const [rating, setRating] = useState("All");

  useEffect(() => {
    fetch("movies.json")
      .then((response) => response.json())
      .then((data) => setMovies(data));
  }, []);

  const handleTitleChange = (e) => {
    setSearch(e.target.value);
  };

  const handleGenreChange = (e) => {
    setGenre(e.target.value);
  };

  const handleRatingChange = (e) => {
    setRating(e.target.value);
  };

  const matchGenre = (genre, movie) => {
    return (
      genre === "All Genre" || movie.genre.toLowerCase() === genre.toLowerCase()
    );
  };

  const matchRating = (rating, movie) => {
    return rating === "All" || rating === calRating(movie.rating);
  };

  const matchSearchTerm = (searchTerm, movie) => {
    return movie.title.toLowerCase().startsWith(searchTerm.toLowerCase());
  };

  const filterSearchMovies = movies.filter((movie) => {
    return (
      matchSearchTerm(titleSearch, movie) &&
      matchGenre(genre, movie) &&
      matchRating(rating, movie)
    );
  });

  return (
    <div>
      <input
        type="text"
        className="search-input"
        placeholder="you can Search.."
        value={titleSearch}
        onChange={handleTitleChange}
      />
      <div className="filter-bar">
        <div className="filter-slot">
          <label>Genre</label>
          <select
            className="filter-dropdown"
            value={genre}
            onChange={handleGenreChange}
          >
            <option>All Genre</option>
            <option>fantasy</option>
            <option>horror</option>
            <option>action</option>
            <option>drama</option>
          </select>
        </div>
        <div className="filter-slot">
          <label>Ratings</label>
          <select
            className="filter-dropdown"
            value={rating}
            onChange={handleRatingChange}
          >
            <option>All</option>
            <option>rating-good</option>
            <option>rating-bad</option>
            <option>rating-ok</option>
          </select>
        </div>
      </div>
      <div className="movies-grid">
        {filterSearchMovies.map((movie) => (
          <MovieCard movie={movie} key={movie.id}></MovieCard>
        ))}
      </div>
    </div>
  );
}
