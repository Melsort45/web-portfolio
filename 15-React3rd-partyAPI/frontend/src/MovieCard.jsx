import { useState } from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const [isHovered, setIsHovered] = useState(false);
  const [likes, setLikes] = useState(movie.likes || 0);
  const [dislikes, setDislikes] = useState(movie.dislikes || 0);
  const navigate = useNavigate();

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

  const handleVote = async (type) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/movies/${movie.episode}/vote`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type }),
        }
      );
      const data = await res.json();
      setLikes(data.likes);
      setDislikes(data.dislikes);
    } catch (error) {
      console.error("Error registrando voto:", error);
    }
  };

  return (
    <Card
      className="h-100 shadow-sm"
      bg={isHovered ? (isGood ? "primary" : "danger") : "light"}
      text={isHovered ? "white" : "dark"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transition: "all 0.3s ease" }}
    >
      <Card.Img
        variant="top"
        src={currentImage}
        alt={movie.title}
        style={{
          height: "350px",
          objectFit: isHovered ? "contain" : "cover",
          padding: isHovered ? "25px" : "0",
        }}
      />
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <Card.Title>
            {movie.title}{" "}
            <Badge bg={isHovered ? "dark" : "secondary"}>{movie.year}</Badge>
          </Card.Title>
        </div>

        <div>
          <div className="d-flex justify-content-center gap-2 my-3">
            <Button
              variant={isHovered ? "outline-light" : "outline-success"}
              size="sm"
              onClick={() => handleVote("like")}
            >
              👍 {likes}
            </Button>
            <Button
              variant={isHovered ? "outline-light" : "outline-danger"}
              size="sm"
              onClick={() => handleVote("dislike")}
            >
              👎 {dislikes}
            </Button>
          </div>

          <Button
            variant={isHovered ? "light" : "dark"}
            className="w-100"
            onClick={() => navigate(`/movie/${movie.episode}`)}
          >
            More...
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;