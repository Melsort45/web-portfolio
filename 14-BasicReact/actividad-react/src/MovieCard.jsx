import { useState } from "react";

function MovieCard({ movie, onSelectMovie }) {
  const [isHovered, setIsHovered] = useState(false);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  const affiliation = movie.best_character.affiliation;
  const isGood = affiliation === "Jedi" || affiliation === "Rebellion";

  const logoMap = {
    Jedi: "jedi.png",
    Rebellion: "rebel.png",
    Sith: "sith.png",
    Empire: "empire.png",
  };

  const currentImage = isHovered
    ? `/images/${logoMap[affiliation]}`
    : `/images/${movie.poster}`;

  const cardClass = isHovered
    ? `movie-card ${isGood ? "card-good" : "card-evil"}`
    : "movie-card";

  return (
    <div
      className={cardClass}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={currentImage}
        alt={movie.title}
        className={`card-img ${isHovered ? "logo-img" : ""}`}
      />
      <div className="card-body">
        <h3>
          {movie.title} ({movie.year})
        </h3>

        <div className="vote-buttons">
          <button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>
          <button onClick={() => setDislikes(dislikes + 1)}>👎 {dislikes}</button>
        </div>

        <button className="more-btn" onClick={() => onSelectMovie(movie)}>
          More...
        </button>
      </div>
    </div>
  );
}

export default MovieCard;