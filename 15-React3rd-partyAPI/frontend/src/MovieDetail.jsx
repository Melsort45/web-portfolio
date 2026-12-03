import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  ListGroup,
  Spinner,
  Badge,
} from "react-bootstrap";

function MovieDetail() {
  const { episode } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetailAndComments = async () => {
      try {
        const [movieRes, commentsRes] = await Promise.all([
          fetch(`http://localhost:5000/api/movies/${episode}`),
          fetch(`http://localhost:5000/api/movies/${episode}/comments`),
        ]);
        const movieData = await movieRes.json();
        const commentsData = await commentsRes.json();
        setMovie(movieData);
        setComments(commentsData);
      } catch (error) {
        console.error("Error cargando detalle:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetailAndComments();
  }, [episode]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!name.trim() || !commentText.trim()) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/movies/${episode}/comments`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            comment: commentText.trim(),
          }),
        }
      );
      const savedComment = await res.json();
      setComments([...comments, savedComment]);
      setName("");
      setCommentText("");
    } catch (error) {
      console.error("Error guardando comentario:", error);
    }
  };

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container className="text-center my-5">
        <h3>Movie not found</h3>
        <Button onClick={() => navigate("/")}>Back to Movies</Button>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <Button variant="secondary" className="mb-4" onClick={() => navigate("/")}>
        ← Back to All Movies
      </Button>

      <Card className="shadow-sm mb-4">
        <Card.Header as="h4">
          {movie.title} ({movie.year}) — Featured Character
        </Card.Header>
        <Card.Body>
          <Row className="align-items-center">
            <Col md={4} className="text-center mb-3 mb-md-0">
              <img
                src={`/images/${movie.best_character.image}`}
                alt={movie.best_character.name}
                className="img-fluid rounded"
                style={{ maxHeight: "320px", objectFit: "cover" }}
              />
            </Col>
            <Col md={8}>
              <h3>
                {movie.best_character.name}{" "}
                <Badge bg="info" text="dark">
                  {movie.best_character.affiliation}
                </Badge>
              </h3>
              <p className="mt-3" style={{ lineHeight: "1.7" }}>
                {movie.best_character.bio}
              </p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Card className="shadow-sm">
        <Card.Header as="h5">Comments (Saved in MongoDB)</Card.Header>
        <Card.Body>
          <Form onSubmit={handleAddComment} className="mb-4">
            <Form.Group className="mb-3">
              <Form.Label>Your Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Write your thoughts about this movie..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Post Comment
            </Button>
          </Form>

          <ListGroup variant="flush">
            {comments.length === 0 ? (
              <ListGroup.Item className="text-muted">
                No comments yet. Be the first to post!
              </ListGroup.Item>
            ) : (
              comments.map((c) => (
                <ListGroup.Item key={c._id}>
                  <strong>{c.name}</strong>
                  <p className="mb-0 mt-1">{c.comment}</p>
                </ListGroup.Item>
              ))
            )}
          </ListGroup>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default MovieDetail;