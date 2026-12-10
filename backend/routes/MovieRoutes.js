const express = require('express');
const {
  getMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie
} = require('../controllers/movieController');

const router = express.Router();

router.route('/').get(getMovies);
router.route('/').post(createMovie);
router.route('/:id').get(getMovie);
router.route('/:id').put(updateMovie);
router.route('/:id').delete(deleteMovie);

module.exports = router;
