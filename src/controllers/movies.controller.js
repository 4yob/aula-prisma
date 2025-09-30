//import MovieModel from "../models/movie.model.js";

class MovieController {
  async findAll(req, res) {
    try {
      const movies = await MovieModel.findAll();

      return res.status(200).json(movies);
    } catch (error) {
      console.error("Error ao buscar todos os filmes", error);
      return res
        .status(500)
        .json({ message: "Error ao buscar todos os filmes", error });
    }
  }

  async create(req, res) {
    try {
      const { title, category, duration, synopsis, releaseYear } = req.body;

      // Validação básica
      if (!title || !category || !duration || !synopsis || !releaseYear) {
        return res.status(400).json({
          error: "Campos obrigatórios não preenchidos. Tente novamente.",
        });
      }

      const data = {
        title,
        category,
        duration,
        synopsis,
        releaseYear
      };

      const newMovie = await MovieModel.create(data);

      return res.status(201).json({
        message: "Filme criado com sucesso!",
        newGame,
      });
    } catch (error) {
      console.error("Erro ao criar novo filme", error);
      res.status(500).json({ error: "Erro ao criar novo filme" });
    }
  }
}

export default new MovieController();