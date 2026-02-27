import React, { useState, useRef, useEffect } from 'react';
import { FaEye, FaHeart, FaStar, FaCommentAlt, FaPlus } from "react-icons/fa";
import Footer from '../components/Footer';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { addReviewAPI, getReviewsByMovieIdAPI, updateReviewAPI, deleteReviewAPI } from '../services/allApi';
import { TextField, Button, Typography, CircularProgress, Alert } from '@mui/material';

// We'll stick with the OMDb API for movie data
const OMDB_API_KEY = '83a3e1c5';

function MovieCatalogue() {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [editingReviewId, setEditingReviewId] = useState(null);

  const genres = [
    'Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi',
    'Thriller', 'Animation', 'Documentary', 'Fantasy', 'Romance'
  ];

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  // Filter movies when the search results or selected genre change
  useEffect(() => {
    if (selectedGenre) {
      const filtered = movies.filter(movie => movie.Genre && movie.Genre.includes(selectedGenre));
      setFilteredMovies(filtered);
    } else {
      setFilteredMovies(movies);
    }
  }, [movies, selectedGenre]);


  const searchMovies = async () => {
    if (!searchQuery.trim()) {
      setError("Please enter a movie name to search.");
      setMovies([]);
      return;
    }

    setLoading(true);
    setError(null);
    setSelectedMovie(null);

    let url = `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(searchQuery)}`;
   
    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.Response === 'True') {
        const moviesWithDetails = await Promise.all(
          data.Search.map(async (movie) => {
            const detailResponse = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${movie.imdbID}`);
            const detailData = await detailResponse.json();
            return { ...movie, Genre: detailData.Genre };
          })
        );
        setMovies(moviesWithDetails);
      } else {
        setError(data.Error || "No movies found");
        setMovies([]);
      }
    } catch (err) {
      setError("Failed to fetch movies. Please try again later.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const getMovieDetails = async (imdbID) => {
    setLoading(true);
    setError(null);

    try {
      const movieResponse = await fetch(
        `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${imdbID}&plot=full`
      );
      const movieData = await movieResponse.json();

      const reviewsResponse = await getReviewsByMovieIdAPI(imdbID);
      const fetchedReviews = reviewsResponse.data || [];

      if (movieData.Response === 'True') {
        setSelectedMovie(movieData);
        setReviews(fetchedReviews);
      } else {
        setError(movieData.Error || "Movie details not found");
      }
    } catch (err) {
      setError("Failed to fetch movie details or reviews.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addReview = async (e) => {
    e.preventDefault();
    if (!newReviewText.trim() || !currentUser) {
      setError("Please enter a review and make sure you are logged in.");
      return;
    }

    const reviewData = {
      movieId: selectedMovie.imdbID,
      reviewerName: currentUser.email,
      reviewerId: currentUser.id,
      reviewText: newReviewText,
      rating: newReviewRating || 0,
      createdAt: new Date().toISOString()
    };

    try {
      const response = await addReviewAPI(reviewData);
      if (response.status === 201) {
        setNewReviewText('');
        setNewReviewRating('');
        const refreshedReviews = await getReviewsByMovieIdAPI(selectedMovie.imdbID);
        setReviews(refreshedReviews.data || []);
      }
    } catch (err) {
      setError("Failed to add review. Please try again.");
    }
  };

  const startEditReview = (review) => {
    setEditingReviewId(review.id);
    setNewReviewText(review.reviewText);
    setNewReviewRating(review.rating);
  };

  const cancelEditReview = () => {
    setEditingReviewId(null);
    setNewReviewText('');
    setNewReviewRating('');
  };

  const updateReview = async (e) => {
    e.preventDefault();
    if (!newReviewText.trim() || !editingReviewId) {
      setError("Review cannot be empty.");
      return;
    }

    try {
      const updatedReviewData = {
        reviewText: newReviewText,
        rating: newReviewRating || 0,
      };

      await updateReviewAPI(editingReviewId, { ...reviews.find(r => r.id === editingReviewId), ...updatedReviewData });
      
      setEditingReviewId(null);
      setNewReviewText('');
      setNewReviewRating('');

      const refreshedReviews = await getReviewsByMovieIdAPI(selectedMovie.imdbID);
      setReviews(refreshedReviews.data || []);

    } catch (err) {
      setError("Failed to update review. Please try again.");
      console.error("Update review error:", err);
    }
  };

  const deleteReview = async (reviewId) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      try {
        await deleteReviewAPI(reviewId);
        const refreshedReviews = await getReviewsByMovieIdAPI(selectedMovie.imdbID);
        setReviews(refreshedReviews.data || []);
      } catch (err) {
        setError("Failed to delete review. Please try again.");
        console.error("Delete review error:", err);
      }
    }
  };

  const MovieCard = ({ movie }) => (
    <div
      key={movie.imdbID}
      onClick={() => getMovieDetails(movie.imdbID)}
      className='p-3 border border-gray-800 shadow-lg rounded-lg bg-black mb-2 cursor-pointer hover:scale-105 transition-transform'
    >
      <img
        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450?text=No+Image'}
        alt={movie.Title}
        style={{ width: '100%', height: '400px', objectFit: 'cover' }}
      />
      <div className='flex justify-center flex-col items-center mt-3'>
        <h3 className='text-white text-lg font-semibold'>{movie.Title}</h3>
        <h4 className='text-white'>{movie.Year}</h4>
      </div>
    </div>
  );

  return (
    <>
      
      <div className="bg-slate-950 text-slate-100 p-4 md:p-6 min-h-screen">
        <h1 className='my-10 text-center text-3xl font-bold'>Movie Collection</h1>

        <div className='flex flex-col md:flex-row justify-center mb-10 px-5'>
          <div className='flex w-full md:w-2/3 lg:w-1/2'>
            <input
              className='bg-black p-2 border border-gray-200 w-full text-xl'
              type="text"
              placeholder='Search by Movie Name...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') searchMovies(); }}
            />
            <select
              className='bg-black p-2 border border-gray-200 text-xl text-white'
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
            >
              <option value="">All Genres</option>
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
            <button
              onClick={searchMovies}
              className='bg-blue-900 px-5 py-4 text-white text-xl hover:bg-blue-950'
            >
              Search
            </button>
          </div>
        </div>

        {selectedMovie ? (
          // --- Movie Details Section ---
          <div className="container mx-auto p-4 md:p-6 bg-slate-950 text-slate-100">
            <button
              onClick={() => setSelectedMovie(null)}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition mb-6"
            >
              &larr; Back to Search Results
            </button>

            <div className="flex flex-col md:flex-row gap-6 mb-8">
              <img
                src={selectedMovie.Poster !== 'N/A' ? selectedMovie.Poster : 'https://placehold.co/300x450?text=No+Image'}
                alt={selectedMovie.Title}
                className="rounded-lg shadow-xl max-w-sm"
              />
              <div className="flex-1">
                <h2 className="text-4xl font-bold mb-2">{selectedMovie.Title} ({selectedMovie.Year})</h2>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm">{selectedMovie.Rated}</span>
                  <span className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm">{selectedMovie.Runtime}</span>
                  {selectedMovie.Genre && selectedMovie.Genre.split(', ').map(g => (
                    <span key={g} className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm">{g}</span>
                  ))}
                </div>
                <p className="text-lg text-gray-300 mb-4">{selectedMovie.Plot}</p>
                <div className="space-y-2">
                  <p><strong>Director:</strong> {selectedMovie.Director}</p>
                  <p><strong>Writer:</strong> {selectedMovie.Writer}</p>
                  <p><strong>Actors:</strong> {selectedMovie.Actors}</p>
                  <p><strong>IMDB Rating:</strong> {selectedMovie.imdbRating} / 10</p>
                </div>
              </div>
            </div>
            
            {/* Reviews Section */}
            <div className="bg-slate-900 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4">User Reviews</h3>
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map(review => (
                    <div key={review.id} className="bg-slate-800 p-4 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold">{review.reviewerName}</p>
                          <p className="text-sm text-gray-400">Rating: {review.rating}/10</p>
                        </div>
                        {currentUser && currentUser.id === review.reviewerId && (
                          <div className="flex gap-2">
                            <button onClick={() => startEditReview(review)} className="text-blue-400 hover:text-blue-300 transition-colors">
                              Edit
                            </button>
                            <button onClick={() => deleteReview(review.id)} className="text-red-400 hover:text-red-300 transition-colors">
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                      <p className="mt-2">{review.reviewText}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">No reviews yet. Be the first to add one!</p>
              )}

              <form onSubmit={editingReviewId ? updateReview : addReview} className="mt-6 space-y-4">
                <h4 className="text-xl font-semibold">{editingReviewId ? "Edit Your Review" : "Submit Your Review"}</h4>
                <TextField
                  fullWidth
                  label="Your Review"
                  multiline
                  rows={4}
                  variant="outlined"
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  className="bg-slate-800 rounded-lg"
                  InputProps={{ style: { color: 'white' } }}
                  InputLabelProps={{ style: { color: '#aaa' } }}
                />
                <TextField
                  fullWidth
                  label="Rating (1-10)"
                  type="number"
                  inputProps={{ min: 1, max: 10 }}
                  variant="outlined"
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(e.target.value)}
                  className="bg-slate-800 rounded-lg"
                  InputProps={{ style: { color: 'white' } }}
                  InputLabelProps={{ style: { color: '#aaa' } }}
                />
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    variant="contained"
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {editingReviewId ? "Save Changes" : "Add Review"}
                  </Button>
                  {editingReviewId && (
                    <Button
                      type="button"
                      variant="outlined"
                      onClick={cancelEditReview}
                      className="text-gray-400 border-gray-400 hover:text-white"
                    >
                      Cancel
                    </Button>
                  )}
                </div>
                {error && <Alert severity="error" className="mt-4">{error}</Alert>}
              </form>
            </div>
          </div>
        ) : (
          <div className='md:px-10 px-5 gap-6'>
            {loading && <div className="col-span-full text-center text-gray-700">Loading...</div>}
            {error && <div className="col-span-full text-center text-red-600">{error}</div>}

            {!loading && !error && movies.length === 0 && (
              <div className="col-span-full text-center text-gray-400">
                Start by searching for a movie!
              </div>
            )}

            {!loading && !error && filteredMovies.length > 0 && (
              <div className='md:grid grid-cols-4 gap-6 mb-3'>
                {filteredMovies.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
              </div>
            )}
            {!loading && !error && selectedGenre && filteredMovies.length === 0 && (
              <div className="col-span-full text-center text-gray-400">
                No movies found for this genre.
              </div>
            )}
          </div>
        )}
      </div>
      
    </>
  );
}

export default MovieCatalogue;