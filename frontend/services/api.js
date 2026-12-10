
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/movies';

// Get all movies
export const fetchMovies = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

// Get single movie
export const fetchMovie = async (id) => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

// Create movie
export const createMovie = async (movie) => {
  const res = await axios.post(BASE_URL, movie);
  return res.data;
};

// Update movie
export const updateMovie = async (id, movie) => {
  const res = await axios.put(`${BASE_URL}/${id}`, movie);
  return res.data;
};

// Delete movie
export const deleteMovie = async (id) => {
  const res = await axios.delete(`${BASE_URL}/${id}`);
  return res.data;
};
