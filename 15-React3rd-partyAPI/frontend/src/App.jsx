import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container, Row, Col, Navbar, Spinner } from "react-bootstrap";
import MovieCard from "./MovieCard";
import MovieDetail from "./MovieDetail";

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/movies")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error cargando películas desde el backend:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" />
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <Row xs={1} sm={2} md={3} className="g-4">
        {movies.map((movie) => (
          <Col key={movie.episode}>
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand href="/">Star Wars Saga — Full Stack</Navbar.Brand>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:episode" element={<MovieDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;