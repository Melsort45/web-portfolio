const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB Atlas
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB Atlas"))
  .catch((err) => console.error("❌ Error conectando a MongoDB:", err));

// Esquema para guardar comentarios en MongoDB
const commentSchema = new mongoose.Schema({
  episode: { type: String, required: true },
  name: { type: String, required: true },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});
const Comment = mongoose.model("Comment", commentSchema);

// Esquema para guardar likes y dislikes en MongoDB
const voteSchema = new mongoose.Schema({
  episode: { type: String, required: true, unique: true },
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },
});
const Vote = mongoose.model("Vote", voteSchema);

// Datos de las películas servidos desde el Backend
const movies = [
  {
    episode: "1",
    title: "The phantom menace",
    year: 1999,
    poster: "SW1-The_phantom_menace.jpg",
    best_character: {
      name: "Qui-Gon Jinn",
      affiliation: "Jedi",
      image: "Qui-Gon_Jinn.png",
      bio: "Qui-Gon Jinn, a Force-sensitive human male, was a venerable if maverick Jedi Master who lived during the last years of the Republic Era. He was a wise and well-respected member of the Jedi Order, and was offered a seat on the Jedi Council, but chose to reject and follow his own path. Adhering to a philosophy centered around the Living Force, Jinn strove to follow the will of the Force even when his actions conflicted with the wishes of the High Council. After encountering Anakin Skywalker, Jinn brought him to the Jedi Temple on Coruscant, convinced he had found the Chosen One. His dying wish was for Skywalker to become a Jedi and ultimately restore balance to the Force.",
    },
  },
  {
    episode: "2",
    title: "Attack of the clones",
    year: 2002,
    poster: "SW2-Attack_of_the_Clones.jpg",
    best_character: {
      name: "Obi-wan Kenobi",
      affiliation: "Jedi",
      image: "Obi-wan_Kenobi.jpg",
      bio: "Obi-Wan Kenobi was a legendary Force-sensitive human male Jedi Master who served on the Jedi High Council during the final years of the Republic Era. As a Jedi General, Kenobi served in the Grand Army of the Republic that fought against the Separatist Droid Army during the Clone Wars. Kenobi, however, was forced into exile as a result of the Great Jedi Purge. As a mentor, Kenobi was responsible for training two members of the Skywalker family, Anakin and Luke Skywalker, both of whom served in turn as his Padawan in the ways of the Force.",
    },
  },
  {
    episode: "3",
    title: "Revenge of the Sith",
    year: 2005,
    poster: "SW3-Revenge_of_the_sith.jpg",
    best_character: {
      name: "Anakin Skywalker",
      affiliation: "Sith",
      image: "Anakin_Skywalker.png",
      bio: "Anakin Skywalker was a legendary Force-sensitive human male who was a Jedi Knight of the Galactic Republic and the prophesied Chosen One of the Jedi Order, destined to bring balance to the Force. Also known as 'Ani' during his childhood, Skywalker earned the moniker 'Hero With No Fear' from his accomplishments in the Clone Wars. His alter ego, Darth Vader, the Dark Lord of the Sith, was created when Skywalker turned to the dark side of the Force, pledging his allegiance to the Sith Lord Darth Sidious at the end of the Republic Era.",
    },
  },
  {
    episode: "4",
    title: "A new hope",
    year: 1977,
    poster: "SW4-A_new_hope.jpg",
    best_character: {
      name: "Leia Organa",
      affiliation: "Rebellion",
      image: "Leia_Organa.jpeg",
      bio: "Leia Skywalker Organa Solo was a Force-sensitive human Alderaanian female politician, Jedi, and military leader who served in the Alliance to Restore the Republic during the Imperial Era and the New Republic and Resistance in the subsequent New Republic Era. Shortly after birth, she was adopted into the House of Organa—the Alderaanian royal family—and was raised as Princess Leia Organa of Alderaan, a planet in the Core Worlds known for its dedication to pacifism. The princess was raised as the daughter of Senator Bail Prestor Organa and his wife, Queen Breha Organa, making her the heir to the Alderaanian monarchy. Instilled with the values of her adopted homeworld, Organa devoted her life to the restoration of democracy by opposing authoritarian regimes, such as the Galactic Empire and the First Order.",
    },
  },
  {
    episode: "5",
    title: "The empire strikes back",
    year: 1980,
    poster: "SW5-The_empire_strikes_back.jpg",
    best_character: {
      name: "Darth Vader",
      affiliation: "Empire",
      image: "Darth_Vader.jpeg",
      bio: "Once the heroic Jedi Knight named Anakin Skywalker, Darth Vader was seduced by the dark side of the Force. Forever scarred by his defeat on Mustafar, Vader was transformed into a cybernetically-enhanced Sith Lord. At the dawn of the Empire, Vader led the Empire's eradication of the Jedi Order and the search for survivors. He remained in service of the Emperor -- the evil Darth Sidious -- for decades, enforcing his Master's will and seeking to crush the Rebel Alliance and other detractors. But there was still good in him…",
    },
  },
  {
    episode: "6",
    title: "The return of the Jedi",
    year: 1983,
    poster: "SW6-The_return_of_the_jedi.jpg",
    best_character: {
      name: "Luke Skywalker",
      affiliation: "Jedi",
      image: "Luke_Skywalker.jpeg",
      bio: "Luke Skywalker, a Force-sensitive human male, was a legendary Jedi Master who fought in the Galactic Civil War during the reign of the Galactic Empire. Along with his companions, Princess Leia Organa and General Han Solo, Skywalker served as a revolutionary on the side of the Alliance to Restore the Republic—an organization committed to the downfall of the Galactic Empire and the restoration of democracy. Following the war, Skywalker became a living legend, and was remembered as one of the greatest Jedi in galactic history.",
    },
  },
];

// RUTAS DE LA API

// 1. Obtener todas las películas junto con sus votos
app.get("/api/movies", async (req, res) => {
  try {
    const votes = await Vote.find();
    const moviesWithVotes = movies.map((m) => {
      const found = votes.find((v) => v.episode === m.episode);
      return {
        ...m,
        likes: found ? found.likes : 0,
        dislikes: found ? found.dislikes : 0,
      };
    });
    res.json(moviesWithVotes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Obtener una película específica por episodio
app.get("/api/movies/:episode", async (req, res) => {
  const movie = movies.find((m) => m.episode === req.params.episode);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  res.json(movie);
});

// 3. Registrar un like o dislike en MongoDB
app.post("/api/movies/:episode/vote", async (req, res) => {
  const { type } = req.body; // "like" o "dislike"
  const incField = type === "like" ? { likes: 1 } : { dislikes: 1 };

  try {
    const updated = await Vote.findOneAndUpdate(
      { episode: req.params.episode },
      { $inc: incField },
      { new: true, upsert: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Obtener los comentarios guardados en MongoDB de una película
app.get("/api/movies/:episode/comments", async (req, res) => {
  try {
    const comments = await Comment.find({ episode: req.params.episode }).sort({
      createdAt: 1,
    });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Guardar un nuevo comentario en MongoDB
app.post("/api/movies/:episode/comments", async (req, res) => {
  const { name, comment } = req.body;
  if (!name || !comment) {
    return res.status(400).json({ error: "Name and comment are required" });
  }

  try {
    const newComment = new Comment({
      episode: req.params.episode,
      name,
      comment,
    });
    await newComment.save();
    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Servidor Backend corriendo en puerto ${PORT}`);
});