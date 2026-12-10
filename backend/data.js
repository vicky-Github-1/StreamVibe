require('dotenv').config();
const mongoose = require('mongoose');
const connectDatabase = require('./config/db');
const Movie = require('./models/Movie');

const movies = [
  {
    title: 'DoomsDay', 
    genre: 'Action', 
    releaseYear: 2008, 
    duration: '2h 32m', 
    rating: 9.0,
    description: 'Batman faces his greatest challenge as the Joker unleashes chaos on Gotham City.',
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'The Dark Knight', 
    genre: 'Adventure', 
    releaseYear: 2008, 
    duration: '2h 32m', 
    rating: 9.0,
    description: 'Batman faces his greatest challenge as the Joker unleashes chaos on Gotham City.',
    imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'The Dark Knight', 
    genre: 'Drama', 
    releaseYear: 2008, 
    duration: '2h 32m', 
    rating: 9.0,
    description: 'Batman faces his greatest challenge as the Joker unleashes chaos on Gotham City.',
    imageUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'The Dark Knight', 
    genre: 'Horror', 
    releaseYear: 2008, 
    duration: '2h 32m', 
    rating: 9.0,
    description: 'Batman faces his greatest challenge as the Joker unleashes chaos on Gotham City.',
    imageUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80',
  },
  
];

async function seed() {
  try {
    await connectDatabase();
    const existingMovies = await Movie.countDocuments();
    if (existingMovies) {
      console.log("Movies already exist in the database. Skipping seeding.");
      return;
    }

    await Movie.insertMany(movies);
    console.log("seeded movies successfully.");
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
