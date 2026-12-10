const Movie = require('../models/Movie');

async function getMovies(req, res) {
  try {
    const filter = {};
    if (req.query.search) {
      const search = new RegExp(req.query.search, 'i');
        filter.$or = [ 
          { title: search },
          { description: search },
          { genre: search }
        ];
    }

    const movies = await Movie.find(filter);
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
}

async function getMovie(req, res) {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found.' });
    res.json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
}

async function createMovie(req, res) {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
}

async function updateMovie(req, res) {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body);
    if (!movie) return res.status(404).json({ message: 'Movie not found.' });
    res.json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
}

async function deleteMovie(req, res) {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found.' });
    res.json({ message: 'Movie deleted successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
}

module.exports = { getMovies, getMovie, createMovie, updateMovie, deleteMovie };
