import { useState } from "react";
import sw from "./data";
import MovieCard from "./MovieCard";
import "./App.css";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [comments, setComments] = useState({});
  const [name, setName] = useState("");
  const [commentText, setCommentText] = useState("");

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!name.trim() || !commentText.trim() || !selectedMovie) return;

    const ep = selectedMovie.episode;
    const currentComments = comments[ep] || [];

    setComments({
      ...comments,
      [ep]: [...currentComments, { name: name.trim(), comment: commentText.trim() }],
    });

    setName("");
    setCommentText("");
  };

  const selectedComments = selectedMovie ? comments[selectedMovie.episode] || [] : [];

  return (
    <div className="app-container">
      <h1>Star Wars Movies</h1>

      <div className="movies-grid">
        {sw.map((movie) => (
          <MovieCard
            key={movie.episode}
            movie={movie}
            onSelectMovie={setSelectedMovie}
          />
        ))}
      </div>

      {selectedMovie && (
        <div className="detail-section">
          <h2>
            {selectedMovie.title} — Featured Character
          </h2>
          <div className="character-info">
            <img
              src={`/images/${selectedMovie.best_character.image}`}
              alt={selectedMovie.best_character.name}
              className="character-img"
            />
            <div className="character-text">
              <h3>{selectedMovie.best_character.name}</h3>
              <p>{selectedMovie.best_character.bio}</p>
            </div>
          </div>

          <hr />

          <div className="comments-section">
            <h3>Comments</h3>
            <form onSubmit={handleAddComment} className="comment-form">
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <textarea
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                required
              />
              <button type="submit">Add Comment</button>
            </form>

            <div className="comments-list">
              {selectedComments.length === 0 ? (
                <p>No comments yet. Be the first to comment!</p>
              ) : (
                selectedComments.map((item, index) => (
                  <div key={index} className="comment-item">
                    <strong>{item.name}:</strong>
                    <p>{item.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;