# MovieVerse

A full-stack MERN movie management application that allows users to add, view, edit, and delete movies with poster image uploads.

## Features

- **CRUD Operations**: Create, Read, Update, Delete movies
- **Image Upload**: Upload movie posters from local computer
- **Responsive Design**: Black and white theme, works on desktop and mobile
- **MERN Stack**: MongoDB, Express.js, React, Node.js
- **File Upload**: Multer for handling image uploads
- **API Integration**: RESTful API for movie management

## Tech Stack

### Frontend
- React 18 with Vite
- CSS3 for styling
- Responsive design

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- Multer for file uploads
- CORS enabled

## Project Structure

```
MovieVerse/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── App.css        # Styles
│   │   ├── index.css      # Global styles
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express backend
│   ├── models/
│   │   └── Movie.js       # Movie schema
│   ├── routes/
│   │   └── movies.js      # API routes
│   ├── uploads/           # Uploaded images
│   ├── server.js          # Main server file
│   ├── package.json
│   └── .env               # Environment variables
├── package.json           # Root package.json for concurrent running
└── README.md
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MovieVerse
   ```

2. **Install dependencies**
   ```bash
   npm install          # Install root dependencies
   npm run install-server  # Install server dependencies
   npm run install-client  # Install client dependencies
   ```

3. **Set up MongoDB**
   - Create a MongoDB database (local or cloud)
   - Update `server/.env` with your MongoDB connection string:
     ```
     MONGODB_URI=mongodb://localhost:27017/movieverse
     ```

4. **Start the application**
   ```bash
   npm start
   ```
   This will start both the backend server (port 5000) and frontend (port 5173) concurrently.

## Usage

1. **View Movies**: Browse your movie collection on the main page
2. **Add Movie**: Click "Add Movie" to create a new movie entry
   - Enter movie details (title, description, release year, genre)
   - Upload a poster image from your local computer
3. **Edit Movie**: Click "Edit" on any movie card to update its information
4. **Delete Movie**: Click "Delete" on any movie card to remove it

## API Endpoints

- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get single movie
- `POST /api/movies` - Create new movie (with image upload)
- `PUT /api/movies/:id` - Update movie (with optional image upload)
- `DELETE /api/movies/:id` - Delete movie

## File Upload

- Images are stored in `server/uploads/` directory
- Supported formats: All image formats accepted by browsers
- Images are served statically at `/uploads/filename`

## Development

- Frontend runs on `http://localhost:5173`
- Backend runs on `http://localhost:5000`