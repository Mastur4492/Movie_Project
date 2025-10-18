const express = require('express');
const multer = require('multer');
const path = require('path');
const Movie = require('../models/Movie');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// GET all movies
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single movie
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create movie
router.post('/', upload.single('poster'), async (req, res) => {
  const movie = new Movie({
    title: req.body.title,
    description: req.body.description,
    poster: req.file ? `/uploads/${req.file.filename}` : '',
    releaseYear: req.body.releaseYear,
    genre: req.body.genre
  });

  try {
    const newMovie = await movie.save();
    res.status(201).json(newMovie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update movie
router.put('/:id', upload.single('poster'), async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    movie.title = req.body.title || movie.title;
    movie.description = req.body.description || movie.description;
    movie.releaseYear = req.body.releaseYear || movie.releaseYear;
    movie.genre = req.body.genre || movie.genre;
    if (req.file) {
      movie.poster = `/uploads/${req.file.filename}`;
    }

    const updatedMovie = await movie.save();
    res.json(updatedMovie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE movie
router.delete('/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    res.json({ message: 'Movie deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
