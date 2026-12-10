const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: { 
        type: String, 
        required: true, 
        trim: true, 
        maxlength: 120 
    },
    description: { 
        type: String, 
        required: true, 
        trim: true, 
        maxlength: 2000 
    },
    genre: { 
        type: String, 
        required: true, 
        trim: true, 
        maxlength: 40 
    },
    releaseYear: { 
        type: Number, 
        required: true, 
        min: 1888, 
        max: 2100 
    },
    duration: { 
        type: String, 
        required: true, 
        trim: true, 
        maxlength: 20 
    },
    rating: { 
        type: Number, 
        required: true, 
        min: 0, 
        max: 10 
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Movie", movieSchema);
