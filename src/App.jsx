import { useState } from 'react';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const API_KEY = 'b98a3840'; 

  async function searchMovies() {
    if (!searchTerm.trim()) {
      alert("please enter a movie name");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`);
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error);
        setMovies([]);
      }

      setLoading(false);
    } catch (err) {
      setError("Something went wrong. Please try again later.");
      setLoading(false);
    }
  }

  async function fetchMovieDetails(imdbID) {
    try {
      const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`);
      const data = await response.json();
      setSelectedMovie(data);
    } catch (err) {
      setError("Failed to fetch movie details. Please try again.");
    }
  }

  return (

    <div className="app">
      <h1> 🎬 Movie Search App </h1>
      <p> Let's Build Something amazing </p>

      <div className="search-container">
        <input
          type= "text"
          placeholder="Search for movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && searchMovies()}
        />
        <button onClick={searchMovies} disabled={loading}> {loading ? 'Searching ....' : 'Search' } 

        </button>
        </div>

    {error && <p className="error"> {error} </p>}
    {loading && <p> Loading movies... </p>}


     {selectedMovie && (
        <div className="movie-detail">
          <button onClick={() => setSelectedMovie(null)}>← Back to Results</button>
          <div className="detail-content">
            <img 
              src={selectedMovie.Poster !== "N/A" ? selectedMovie.Poster : "https://via.placeholder.com/300x450"} 
              alt={selectedMovie.Title}
            />
            <div className="detail-info">
              <h2>{selectedMovie.Title}</h2>
              <p>⭐ {selectedMovie.imdbRating}/10</p>
              <p>📅 {selectedMovie.Year}</p>
              <p>⏱️ {selectedMovie.Runtime}</p>
              <p>🎭 {selectedMovie.Genre}</p>
              <p>🎬 Director: {selectedMovie.Director}</p>
              <p>👥 Cast: {selectedMovie.Actors}</p>
              <p className="plot">{selectedMovie.Plot}</p>
            </div>
          </div>
        </div>
      )}
    
        {!selectedMovie && movies.length > 0 && (

      <>
          <p className="results-count"> Found {movies.length} movies! </p>
          <div className="movie-container">
            {movies.map((movie) => (
              <div 
                key={movie.imdbID} 
                className="movie-card"
                onClick={() => fetchMovieDetails(movie.imdbID)}
              >
                <img 
                  src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300"} 
                  alt={movie.Title} 
                />
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {!loading && movies.length === 0 && !error && (
        <p>Search for a movie to get started</p>
      )}
    </div>
  );
}

export default App;