import { useState, useEffect } from 'react'
import './App.css'

// MovieVerse - MERN Stack Movie Management App
function App() {
  const [movies, setMovies] = useState([])
  const [currentView, setCurrentView] = useState('view')
  const [editingMovie, setEditingMovie] = useState(null)

  useEffect(() => {
    fetchMovies()
  }, [])

  // Fetch all movies from API
  const fetchMovies = async () => {
    try {
      const response = await fetch('/api/movies')
      const data = await response.json()
      setMovies(data)
    } catch (error) {
      console.error('Error fetching movies:', error)
    }
  }

  // Add new movie
  const addMovie = async (movieData) => {
    try {
      const response = await fetch('/api/movies', {
        method: 'POST',
        body: movieData
      })
      if (response.ok) {
        fetchMovies()
        setCurrentView('view')
      }
    } catch (error) {
      console.error('Error adding movie:', error)
    }
  }

  // Update existing movie
  const updateMovie = async (id, movieData) => {
    try {
      const response = await fetch(`/api/movies/${id}`, {
        method: 'PUT',
        body: movieData
      })
      if (response.ok) {
        fetchMovies()
        setCurrentView('view')
        setEditingMovie(null)
      }
    } catch (error) {
      console.error('Error updating movie:', error)
    }
  }

  // Delete movie
  const deleteMovie = async (id) => {
    try {
      await fetch(`/api/movies/${id}`, {
        method: 'DELETE'
      })
      fetchMovies()
    } catch (error) {
      console.error('Error deleting movie:', error)
    }
  }

  // Start editing a movie
  const startEditing = (movie) => {
    setEditingMovie(movie)
    setCurrentView('edit')
  }

  return (
    <div className="app">
      <Navbar setCurrentView={setCurrentView} />
      {currentView === 'view' ? (
        <ViewMovies movies={movies} onDelete={deleteMovie} onEdit={startEditing} />
      ) : currentView === 'add' ? (
        <AddMovie onAdd={addMovie} />
      ) : (
        <EditMovie movie={editingMovie} onUpdate={updateMovie} />
      )}
    </div>
  )
}

// Navigation component
function Navbar({ setCurrentView }) {
  return (
    <nav className="navbar">
      <h1>MovieVerse</h1>
      <div className="nav-buttons">
        <button onClick={() => setCurrentView('view')}>View Movies</button>
        <button onClick={() => setCurrentView('add')}>Add Movie</button>
      </div>
    </nav>
  )
}

// Movies display component
function ViewMovies({ movies, onDelete, onEdit }) {
  return (
    <div className="view-movies">
      <h2>Your Movies</h2>
      <div className="movies-grid">
        {movies.map(movie => (
          <div key={movie._id} className="movie-card">
            <img src={movie.poster} alt={movie.title} />
            <h3>{movie.title}</h3>
            <p>{movie.description}</p>
            <div className="movie-meta">
              <span>{movie.releaseYear}</span>
              <span>{movie.genre}</span>
            </div>
            <div className="movie-actions">
              <button onClick={() => onEdit(movie)}>Edit</button>
              <button onClick={() => onDelete(movie._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Add movie form component
function AddMovie({ onAdd }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    releaseYear: '',
    genre: '',
    poster: null
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData()
    data.append('title', formData.title)
    data.append('description', formData.description)
    data.append('releaseYear', formData.releaseYear)
    data.append('genre', formData.genre)
    data.append('poster', formData.poster)
    onAdd(data)
  }

  const handleFileChange = (e) => {
    setFormData({ ...formData, poster: e.target.files[0] })
  }

  return (
    <div className="add-movie">
      <h2>Add New Movie</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Movie Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Movie Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Release Year"
          value={formData.releaseYear}
          onChange={(e) => setFormData({ ...formData, releaseYear: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Genre"
          value={formData.genre}
          onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          required
        />
        <button type="submit">Add Movie</button>
      </form>
    </div>
  )
}

// Edit movie form component
function EditMovie({ movie, onUpdate }) {
  const [formData, setFormData] = useState({
    title: movie.title,
    description: movie.description,
    releaseYear: movie.releaseYear,
    genre: movie.genre,
    poster: null
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData()
    data.append('title', formData.title)
    data.append('description', formData.description)
    data.append('releaseYear', formData.releaseYear)
    data.append('genre', formData.genre)
    if (formData.poster) {
      data.append('poster', formData.poster)
    }
    onUpdate(movie._id, data)
  }

  const handleFileChange = (e) => {
    setFormData({ ...formData, poster: e.target.files[0] })
  }

  return (
    <div className="add-movie">
      <h2>Edit Movie</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Movie Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Movie Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Release Year"
          value={formData.releaseYear}
          onChange={(e) => setFormData({ ...formData, releaseYear: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Genre"
          value={formData.genre}
          onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
        />
        <button type="submit">Update Movie</button>
      </form>
    </div>
  )
}

export default App
