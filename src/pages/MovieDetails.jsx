import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getReviewsByMovieIdAPI, addReviewAPI, updateReviewAPI, deleteReviewAPI } from '../services/allApi';
import { Button, TextField, Typography, Card, CardContent, CircularProgress, Alert, IconButton } from '@mui/material';
import { Edit, Delete, Save, Cancel } from '@mui/icons-material';

const allMoviesData = {
  trendingToday: [
    { id: 1, title: 'F1', image: 'https://sm.ign.com/ign_in/photo/b/brad-pitts/brad-pitts-f1-movie-gets-new-poster-alongside-confirmed-summ_s5v8.jpg', score: 77 },
    { id: 2, title: 'Eenie Meanie', image: 'https://m.media-amazon.com/images/M/MV5BMDJiMDM4YzYtOWY3Zi00ODEwLTgxNjAtOTdiMDc2ZDI1MjczXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', score: 74 },
    { id: 3, title: 'SUPERMAN', image: 'https://upload.wikimedia.org/wikipedia/en/3/32/Superman_%282025_film%29_poster.jpg', score: 76 },
    { id: 4, title: 'MI 8', image: 'https://m.media-amazon.com/images/M/MV5BZGQ5NGEyYTItMjNiMi00Y2EwLTkzOWItMjc5YjJiMjMyNTI0XkEyXkFqcGc@._V1_QL75_UX190_CR0,0,190,281_.jpg', score: 72 },
    { id: 5, title: 'Moana 2', image: 'https://lumiere-a.akamaihd.net/v1/images/p_studio_moana_2_poster_now_available_f4281ff6.jpeg', score: 82 }
  ],
  trendingThisWeek: [
    { id: 9, title: 'PEACEMAKER', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHxXxN5YjPXdxpPmppkbXgrMfT59HmLU0Qfw&s', score: 82 },
    { id: 6, title: 'ALIEN EARTH', image: 'https://m.media-amazon.com/images/M/MV5BYjA3NjVmNGYtOWZiZS00N2I1LWIwNDEtNmE4YjAyMTQ4NjQ0XkEyXkFqcGc@._V1_.jpg', score: 78 },
    { id: 7, title: 'JURASSIC WORLD', image: 'https://s3.amazonaws.com/nightjarprod/content/uploads/sites/130/2025/06/13172640/q0fGCmjLu42MPlSO9OYWpI5w86I-scaled.jpg', score: 64 },
    { id: 8, title: 'THE BAD GUYS 2', image: 'https://m.media-amazon.com/images/M/MV5BY2YwODhmODctMjE2OS00Y2EyLWEyZTEtOGU3ODk5MGIzYmU1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', score: 78 },
  ],
  popular: {
    streaming: [
    { id: 1, title: 'F1', date: 'Nov 27, 2024', score: 70, image: 'https://sm.ign.com/ign_in/photo/b/brad-pitts/brad-pitts-f1-movie-gets-new-poster-alongside-confirmed-summ_s5v8.jpg' },
    { id: 2, title: 'Eenie Meanie', date: 'Nov 27, 2024', score: 70, image: 'https://m.media-amazon.com/images/M/MV5BMDJiMDM4YzYtOWY3Zi00ODEwLTgxNjAtOTdiMDc2ZDI1MjczXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
    { id: 3, title: 'SUPERMAN', date: 'Nov 27, 2024', score: 70, image: 'https://upload.wikimedia.org/wikipedia/en/3/32/Superman_%282025_film%29_poster.jpg' },
    { id: 4, title: 'MI 8', date: 'Nov 27, 2024', score: 70, image: 'https://m.media-amazon.com/images/M/MV5BZGQ5NGEyYTItMjNiMi00Y2EwLTkzOWItMjc5YjJiMjMyNTI0XkEyXkFqcGc@._V1_QL75_UX190_CR0,0,190,281_.jpg' },
      { id: 10, title: 'Dan Da Dan', date: 'Oct 04, 2024', score: 86, image: 'https://i0.wp.com/gkids.com/wp-content/uploads/2025/04/DDD2_Poster-A_June6_Web_A01-min.jpg?fit=700%2C1024&ssl=1' },
    ],
    onTv: [
      { id: 11, title: 'Breaking Bad', date: 'Jan 20, 2008', score: 89, image: 'https://i.pinimg.com/736x/a8/d3/62/a8d362da9b13191fd28e0a2330d3a657.jpg' },
      { id: 12, title: 'Demon Slayer', date: 'Oct 19, 2015', score: 80, image: 'https://upload.wikimedia.org/wikipedia/en/6/6a/Kimetsu_no_Yaiba_Mugen_Jo_Hen_Poster.png' },
    ],
    rent: [
      { id: 13, title: 'Kannappa', date: 'Jun 27, 2025', score: 62, image: 'https://cdn.123telugu.com/content/wp-content/uploads/2024/06/Kannappa-2.jpg' },
      { id: 14, title: 'Night Always Comes', date: 'Aug 15, 2025', score: 62, image: 'https://upload.wikimedia.org/wikipedia/en/3/30/Night_Always_Comes_poster.jpg' },
    ],
    theatres: [
      { id: 6, title: 'Alien: Earth', date: 'Aug 12, 2025', score: 78, image: 'https://akm-img-a-in.tosshub.com/indiatoday/styles/medium_crop_simple/public/2025-05/whatsapp_image_2025-05-14_at_10.53.10_am.jpeg?VersionId=gz0n_XWO4DyBQnbfIvhuPPIwWWltbsAE&size=750:*' },
      { id: 15, title: 'Lokah Chapter 1 Chandra ', date: 'Jun 16, 2025', score: 82, image: 'https://preview.redd.it/lokah-chapter-one-chandra-wayfarer-films-dominic-arun-v0-ovkuzez02i5f1.jpg?width=640&crop=smart&auto=webp&s=23b26af4fc0cda3a9a4dc1fcb0ed04437e6b5381' },
    ],
  },
};

const findMovieById = (id) => {
  const allMovies = [
    ...allMoviesData.trendingToday,
    ...allMoviesData.trendingThisWeek,
    ...allMoviesData.popular.streaming,
    ...allMoviesData.popular.onTv,
    ...allMoviesData.popular.rent,
    ...allMoviesData.popular.theatres
  ];
  return allMovies.find(movie => movie.id === id);
};

function MovieDetails() {
  const { movieId } = useParams();
  const movie = findMovieById(parseInt(movieId));
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState('');
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [editingReviewText, setEditingReviewText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // Check for logged-in user on component mount
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const fetchReviews = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getReviewsByMovieIdAPI(movieId);
      if (response.status === 200) {
        setReviews(response.data);
      }
    } catch (err) {
      console.error('Failed to fetch reviews:', err);
      setError('Failed to load reviews. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (movie) {
      fetchReviews();
    }
  }, [movieId, movie]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newReview.trim()) {
      setError('Review cannot be empty.');
      return;
    }

    const reviewData = {
      reviewText: newReview,
      movieId: parseInt(movieId),
      reviewerName: currentUser.email, // Use the logged-in user's email as their name
      reviewerId: currentUser.id // Store the user ID to enable edit/delete
    };

    try {
      const response = await addReviewAPI(reviewData);
      if (response.status === 201) {
        setNewReview('');
        fetchReviews();
      } else {
        setError('Failed to add review. Please try again.');
      }
    } catch (err) {
      console.error('Failed to add review:', err);
      setError('Failed to add review. Please try again.');
    }
  };

  const handleEditReview = (review) => {
    setEditingReviewId(review.id);
    setEditingReviewText(review.reviewText);
  };

  const handleUpdateReview = async (id) => {
    try {
      const reviewToUpdate = reviews.find(r => r.id === id);
      const updatedReview = {
        ...reviewToUpdate,
        reviewText: editingReviewText
      };
      const response = await updateReviewAPI(id, updatedReview);
      if (response.status === 200) {
        setEditingReviewId(null);
        fetchReviews();
      } else {
        setError('Failed to update review. Please try again.');
      }
    } catch (err) {
      console.error('Failed to update review:', err);
      setError('Failed to update review. Please try again.');
    }
  };

  const handleDeleteReview = async (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        const response = await deleteReviewAPI(id);
        if (response.status === 200) {
          fetchReviews();
        } else {
          setError('Failed to delete review. Please try again.');
        }
      } catch (err) {
        console.error('Failed to delete review:', err);
        setError('Failed to delete review. Please try again.');
      }
    }
  };

  if (!movie) {
    return <div className="text-center text-white p-8">Movie not found.</div>;
  }

  return (
    <div className="bg-gradient-to-br from-[#0a1a2e] via-[#102d51] to-[#0c1f36] min-h-screen pb-20 font-sans text-gray-100 antialiased">
      <div className="max-w-7xl mx-auto p-4 sm:p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-gray-900/50 p-6 rounded-xl shadow-lg border border-cyan-700/40 mb-10">
          <img src={movie.image} alt={movie.title} className="w-full md:w-1/3 rounded-lg shadow-xl" />
          <div className="flex-1">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{movie.title}</h1>
            <p className="text-xl text-cyan-400 mb-2">Score: {movie.score}%</p>
            {movie.date && <p className="text-lg text-gray-400 mb-4">Release Date: {movie.date}</p>}
            <p className="text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
            </p>
          </div>
        </div>

        <div className="bg-gray-900/50 p-6 rounded-xl shadow-lg border border-cyan-700/40">
          <h2 className="text-2xl font-bold mb-6">User Reviews</h2>

          {loading && <CircularProgress className="text-cyan-500" />}
          {error && <Alert severity="error">{error}</Alert>}

          {!loading && reviews.length > 0 ? (
            <div className="space-y-6">
              {reviews.map((review) => (
                <Card key={review.id} className="bg-gray-800/70 text-gray-200">
                  <CardContent>
                    {editingReviewId === review.id ? (
                      <div>
                        <TextField
                          fullWidth
                          multiline
                          value={editingReviewText}
                          onChange={(e) => setEditingReviewText(e.target.value)}
                          variant="outlined"
                          className="mb-4 bg-gray-700 text-white"
                          InputProps={{ style: { color: 'white' } }}
                        />
                        <div className="flex gap-2">
                          <Button variant="contained" color="success" onClick={() => handleUpdateReview(review.id)} startIcon={<Save />}>
                            Save
                          </Button>
                          <Button variant="outlined" color="secondary" onClick={() => setEditingReviewId(null)} startIcon={<Cancel />}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-start">
                          <Typography variant="h6" className="font-semibold text-cyan-400">{review.reviewerName}</Typography>
                          {currentUser && currentUser.id === review.reviewerId && (
                            <div className="flex gap-1">
                              <IconButton onClick={() => handleEditReview(review)} size="small" className="text-blue-400">
                                <Edit fontSize="small" />
                              </IconButton>
                              <IconButton onClick={() => handleDeleteReview(review.id)} size="small" className="text-red-400">
                                <Delete fontSize="small" />
                              </IconButton>
                            </div>
                          )}
                        </div>
                        <Typography variant="body1" className="mt-2">{review.reviewText}</Typography>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            !loading && <Typography className="text-center text-gray-400 mt-4">No reviews yet. Be the first to add one!</Typography>
          )}

          {/* Add Review Form (Conditional) */}
          <div className="mt-10">
            <h3 className="text-xl font-bold mb-4">Add Your Review</h3>
            {currentUser ? (
              <form onSubmit={handleAddReview} className="flex flex-col space-y-4">
                <TextField
                  label="Your Review"
                  multiline
                  rows={4}
                  variant="outlined"
                  value={newReview}
                  onChange={(e) => setNewReview(e.target.value)}
                  className="bg-gray-700 text-white rounded-lg"
                  InputProps={{ style: { color: 'white' } }}
                  InputLabelProps={{ style: { color: '#aaa' } }}
                />
                <Button type="submit" variant="contained" className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 transition-all duration-300">
                  Submit Review
                </Button>
              </form>
            ) : (
              <Alert severity="info" className="text-center">
                Please <Button component={Link} to="/login" className="text-cyan-400 font-bold">log in</Button> to add your review.
              </Alert>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
