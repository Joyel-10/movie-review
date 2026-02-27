import React, { useState, useRef, useEffect } from 'react';
import { Button, IconButton } from '@mui/material';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { Link } from 'react-router-dom'; 

// --- Dummy Data ---
// In a real application, this data would be fetched from an API.
const trendingToday = [
  { id: 1, title: 'F1', image: 'https://sm.ign.com/ign_in/photo/b/brad-pitts/brad-pitts-f1-movie-gets-new-poster-alongside-confirmed-summ_s5v8.jpg', score: 77 },
  { id: 2, title: 'Eenie Meanie', image: 'https://m.media-amazon.com/images/M/MV5BMDJiMDM4YzYtOWY3Zi00ODEwLTgxNjAtOTdiMDc2ZDI1MjczXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', score: 74 },
  { id: 3, title: 'SUPERMAN', image: 'https://upload.wikimedia.org/wikipedia/en/3/32/Superman_%282025_film%29_poster.jpg', score: 76 },
  { id: 4, title: 'MI 8', image: 'https://m.media-amazon.com/images/M/MV5BZGQ5NGEyYTItMjNiMi00Y2EwLTkzOWItMjc5YjJiMjMyNTI0XkEyXkFqcGc@._V1_QL75_UX190_CR0,0,190,281_.jpg', score: 72 },
  { id: 5, title: 'Moana 2', image: 'https://lumiere-a.akamaihd.net/v1/images/p_studio_moana_2_poster_now_available_f4281ff6.jpeg', score: 82 }
];

const trendingThisWeek = [
  { id: 9, title: 'PEACEMAKER', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHxXxN5YjPXdxpPmppkbXgrMfT59HmLU0Qfw&s', score: 82 },
  { id: 6, title: 'ALIEN EARTH', image: 'https://m.media-amazon.com/images/M/MV5BYjA3NjVmNGYtOWZiZS00N2I1LWIwNDEtNmE4YjAyMTQ4NjQ0XkEyXkFqcGc@._V1_.jpg', score: 78 },
  { id: 7, title: 'JURASSIC WORLD', image: 'https://s3.amazonaws.com/nightjarprod/content/uploads/sites/130/2025/06/13172640/q0fGCmjLu42MPlSO9OYWpI5w86I-scaled.jpg', score: 64 },
  { id: 8, title: 'THE BAD GUYS 2', image: 'https://m.media-amazon.com/images/M/MV5BY2YwODhmODctMjE2OS00Y2EyLWEyZTEtOGU3ODk5MGIzYmU1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', score: 78 },
];

const latestTrailers = [
  { id: 1, title: 'One Battle After Another', subtitle: '"Coming After Us"', videoUrl: 'https://www.youtube.com/embed/kQUPdVxZNPk' },
  { id: 2, title: 'The Occupant', subtitle: 'UK Trailer', videoUrl: 'https://www.youtube.com/embed/DsHcN40GhCI' },
  { id: 3, title: 'Kaiju No. 8', subtitle: 'Episode 18 Trailer - Compatible User [ENG SUB]', videoUrl: 'https://www.youtube.com/embed/JwF7bhvnCxI' },
  { id: 4, title: 'The Conjuring: Last Rites', subtitle: "They've been waiting so patiently for you.", videoUrl: 'https://www.youtube.com/embed/bMgfsdYoEEo' },
];

const popularMoviesData = {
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
};

function Home() {
  // State for tab and content selection
  const [todayOrWeek, setTodayOrWeek] = useState("today");
  const [popularTab, setPopularTab] = useState("streaming");
  const [trailerIndex, setTrailerIndex] = useState(0);

  // New state for single-card popular carousel on small screens
  const [popularIndex, setPopularIndex] = useState(0);

  // Refs for scrollable sections
  const trendingRef = useRef(null);
  const popularRef = useRef(null);
  const trailersRef = useRef(null);

  // State to manage scroll arrow visibility
  const [canScrollTrendingLeft, setCanScrollTrendingLeft] = useState(false);
  const [canScrollTrendingRight, setCanScrollTrendingRight] = useState(true);
  const [canScrollPopularLeft, setCanScrollPopularLeft] = useState(false);
  const [canScrollPopularRight, setCanScrollPopularRight] = useState(true);

  // --- Utility Functions ---
  const checkForScrollPosition = (ref, setLeft, setRight) => {
    const el = ref.current;
    if (!el) return;
    setLeft(el.scrollLeft > 0);
    setRight(el.scrollLeft + el.clientWidth < el.scrollWidth);
  };

  useEffect(() => {
    // Check initial scroll position on mount
    checkForScrollPosition(trendingRef, setCanScrollTrendingLeft, setCanScrollTrendingRight);
    checkForScrollPosition(popularRef, setCanScrollPopularLeft, setCanScrollPopularRight);

    // Add event listeners for scroll
    const trendingEl = trendingRef.current;
    const popularEl = popularRef.current;

    const onTrendingScroll = () => checkForScrollPosition(trendingRef, setCanScrollTrendingLeft, setCanScrollTrendingRight);
    const onPopularScroll = () => checkForScrollPosition(popularRef, setCanScrollPopularLeft, setCanScrollPopularRight);

    if (trendingEl) trendingEl.addEventListener('scroll', onTrendingScroll);
    if (popularEl) popularEl.addEventListener('scroll', onPopularScroll);

    // Cleanup listeners on unmount
    return () => {
      if (trendingEl) trendingEl.removeEventListener('scroll', onTrendingScroll);
      if (popularEl) popularEl.removeEventListener('scroll', onPopularScroll);
    };
  }, []);

  const scrollByWidth = (ref, direction) => {
    const el = ref.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.8;
    el.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
  };

  // --- Content & Tab Logic ---
  const trendingMoviesToShow = todayOrWeek === "today" ? trendingToday : trendingThisWeek;
  const popularMoviesToShow = popularMoviesData[popularTab];

  // A reusable button component for our tabs
  const TabButton = ({ isActive, onClick, children }) => (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full font-semibold transition-all duration-500 ease-in-out text-sm sm:text-base
        ${isActive ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30" : "text-gray-400 hover:text-white"}`}
    >
      {children}
    </button>
  );

  // --- Trailer Navigation ---
  const showLeftArrow = trailerIndex > 0;
  const showRightArrow = trailerIndex < latestTrailers.length - 1;

  const handleTrailerLeft = () => {
    if (trailerIndex > 0) setTrailerIndex(trailerIndex - 1);
  };
  const handleTrailerRight = () => {
    if (trailerIndex < latestTrailers.length - 1) setTrailerIndex(trailerIndex + 1);
  };

  // --- Popular Carousel Navigation ---
  const handlePopularLeft = () => {
    setPopularIndex(prev => Math.max(0, prev - 1));
  };
  const handlePopularRight = () => {
    setPopularIndex(prev => Math.min(popularMoviesToShow.length - 1, prev + 1));
  };

  return (
    <div className="bg-gradient-to-br from-[#0a1a2e] via-[#102d51] to-[#0c1f36] min-h-screen pb-20 font-sans text-gray-100 antialiased">

      {/* Welcome Banner Section with Video Background */}
      <div className="relative h-[220px] sm:h-[340px] flex flex-col justify-center items-center px-4 sm:px-6 mb-8 sm:mb-12 overflow-hidden rounded-lg">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover brightness-75"
          autoPlay
          muted
          loop
          playsInline
          src="src/assets/7021870_Popcorn_Box_Eating_4096x2160.mp4"
          type="video/mp4"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-4 sm:px-4">
          <h1 className="text-3xl sm:text-6xl font-extrabold tracking-wide bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-600 bg-clip-text text-transparent drop-shadow-lg">
            Welcome<span className="text-cyan-300">.</span>
          </h1>
          <p className="mt-2 sm:mt-4 text-sm sm:text-xl max-w-xs sm:max-w-xl mx-auto font-semibold bg-gradient-to-r from-blue-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
            Millions of movies, TV shows and people to discover. Explore now.
          </p>
        </div>
      </div>

      {/* Trending Section */}
      <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 mb-12 sm:mb-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-md mb-4 sm:mb-0">Trending</h2>
          <div className="flex space-x-2 p-1 bg-gray-800/60 rounded-full border border-gray-700 backdrop-blur-sm shadow-inner ">
            <TabButton isActive={todayOrWeek === "today"} onClick={() => setTodayOrWeek("today")}>
              Today
            </TabButton>
            <TabButton isActive={todayOrWeek === "week"} onClick={() => setTodayOrWeek("week")}>
              This Week
            </TabButton>
          </div>
        </div>

        <div className="relative flex items-center">
          <IconButton
            size="large"
            disabled={!canScrollTrendingLeft}
            onClick={() => scrollByWidth(trendingRef, 'left')}
            className="absolute left-0 z-20 bg-gray-900/50 hover:bg-gray-800/70 text-white shadow-xl rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Scroll Left"
          >
            <ArrowBackIos fontSize="medium" />
          </IconButton>

          <div
            ref={trendingRef}
            className="flex gap-4 sm:gap-8 overflow-x-auto scrollbar-hide px-4 sm:px-16 py-8 scroll-smooth"
          >
            {trendingMoviesToShow.map((movie) => (
              <Link to={`/movie/${movie.id}`} key={movie.id}>
                <div
                  className="min-w-[150px] sm:min-w-[220px] rounded-xl border border-cyan-600 shadow-2xl bg-gradient-to-t from-cyan-900/70 to-blue-900/40 hover:scale-[1.05] transition-transform cursor-pointer"
                >
                  {/* Re-using the movie card styling from the popular section for consistency */}
                  <div className="relative">
                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="rounded-xl object-cover w-full h-70 border border-blue-400/50 shadow-md"
                      style={{ boxShadow: '0 8px 30px #2071E8AA' }}
                    />
                    <div className="absolute left-4 -bottom-3 flex flex-col items-center">
                      <div className="bg-cyan-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center ring-4 ring-cyan-200 shadow-lg">
                        {movie.score}<span className="text-[0.7em] ml-1">%</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center mt-6 font-semibold text-white tracking-wide">{movie.title}</div>
                </div>
              </Link>
            ))}
          </div>

          <IconButton
            size="large"
            disabled={!canScrollTrendingRight}
            onClick={() => scrollByWidth(trendingRef, 'right')}
            className="absolute right-0 z-20 bg-gray-900/50 hover:bg-gray-800/70 text-white shadow-xl rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Scroll Right"
          >
            <ArrowForwardIos fontSize="medium" />
          </IconButton>
        </div>
      </section>

      {/* Latest Trailers Section */}
      <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 mb-12 sm:mb-20">

        <div
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-cyan-700/40"
          style={{
            backgroundImage: `linear-gradient(120deg, rgba(8,16,34,0.9) 55%, rgba(17,39,70,0.8) 100%), url('https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=1500&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            minHeight: '250px',
          }}
        >
          <div className="absolute inset-0 backdrop-blur-md bg-black/50"></div>

          <div className="relative z-10 p-4 sm:p-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white drop-shadow-lg mb-4 sm:mb-10 tracking-wider uppercase text-center">Latest Trailers</h2>
            <div className="relative flex items-center justify-center w-full min-h-[200px] sm:min-h-[420px]">
              <IconButton
                size="small"
                disabled={!showLeftArrow}
                onClick={handleTrailerLeft}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-gray-900/50 hover:bg-gray-800/70 text-white shadow-xl rounded-full transition-all"
                aria-label="Scroll Left"
              >
                <ArrowBackIos fontSize="small" style={{ color: 'white' }}/>
              </IconButton>

              <div className="rounded-2xl overflow-hidden shadow-xl ring-2 ring-cyan-500/40 hover:ring-cyan-400 transition cursor-pointer relative aspect-video w-full max-w-xs sm:max-w-lg mx-auto">
                <iframe
                  width="100%"
                  height="100%"
                  src={latestTrailers[trailerIndex].videoUrl}
                  title={latestTrailers[trailerIndex].title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full object-cover"
                />
                <div className="hidden lg:block absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md rounded-xl p-2 sm:p-3 text-center border border-cyan-400/30 shadow-lg">
                  <h3 className="text-white font-semibold text-base sm:text-lg">{latestTrailers[trailerIndex].title}</h3>
                  <p className="text-cyan-300 opacity-90 italic text-xs sm:text-sm">{latestTrailers[trailerIndex].subtitle}</p>
                </div>
              </div>

              <IconButton
                size="small"
                disabled={!showRightArrow}
                onClick={handleTrailerRight}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-gray-900/50 hover:bg-gray-800/70 text-white shadow-xl rounded-full transition-all"
                aria-label="Scroll Right"
              >
                <ArrowForwardIos fontSize="small" style={{ color: 'white' }}/>
              </IconButton>
            </div>

          </div>
        </div>
      </section>

      {/* What's Popular Section */}
      <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 mb-12 sm:mb-20">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-md mb-4 sm:mb-0">What's Popular</h2>
          <div className="flex space-x-1 sm:space-x-2 p-1 bg-gray-800/60 rounded-full border border-gray-700 backdrop-blur-sm shadow-inner">
            <TabButton isActive={popularTab === "streaming"} onClick={() => { setPopularTab("streaming"); setPopularIndex(0); }}>Streaming</TabButton>
            <TabButton isActive={popularTab === "onTv"} onClick={() => { setPopularTab("onTv"); setPopularIndex(0); }}>On TV</TabButton>
            <TabButton isActive={popularTab === "rent"} onClick={() => { setPopularTab("rent"); setPopularIndex(0); }}>For Rent</TabButton>
            <TabButton isActive={popularTab === "theatres"} onClick={() => { setPopularTab("theatres"); setPopularIndex(0); }}>In Theaters</TabButton>
          </div>
        </div>

        {/* This container now switches between carousel and scroll based on screen size */}
        <div className="relative flex items-center justify-center lg:justify-start">
          <IconButton
            size="small"
            disabled={popularIndex === 0}
            onClick={handlePopularLeft}
            className="absolute left-0 z-20 bg-gray-900/50 hover:bg-gray-800/70 text-white shadow-xl rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed lg:hidden"
            aria-label="Previous"
          >
            <ArrowBackIos fontSize="small" />
          </IconButton>

          <div className="flex justify-center w-full px-8 lg:hidden">
            {/* Single card carousel for small screens */}
            {popularMoviesToShow.length > 0 && (
              <Link to={`/movie/${popularMoviesToShow[popularIndex].id}`}>
                <div
                  key={popularMoviesToShow[popularIndex].id}
                  className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-xl bg-gradient-to-tr from-cyan-800/90 via-blue-700/80 to-cyan-900/90 shadow-2xl border border-cyan-500/30 relative flex flex-col items-center cursor-pointer hover:scale-[1.04] transition-all"
                >
                  <img
                    src={popularMoviesToShow[popularIndex].image}
                    alt={popularMoviesToShow[popularIndex].title}
                    className="rounded-xl object-cover w-full h-70 border border-blue-400/50 shadow-md"
                    style={{ boxShadow: '0 8px 30px #2071E8AA' }}
                  />
                  <div className="absolute left-4 -bottom-3 flex flex-col items-center">
                    <div className="bg-cyan-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center ring-4 ring-cyan-200 shadow-lg">
                      {popularMoviesToShow[popularIndex].score}<span className="text-[0.7em] ml-1">%</span>
                    </div>
                  </div>
                  <div className="text-center mt-6 font-semibold text-white tracking-wide">{popularMoviesToShow[popularIndex].title}</div>
                  <div className="text-center text-sm opacity-80 text-cyan-300 mb-4">{popularMoviesToShow[popularIndex].date}</div>
                </div>
              </Link>
            )}
          </div>

          <IconButton
            size="small"
            disabled={popularIndex === popularMoviesToShow.length - 1}
            onClick={handlePopularRight}
            className="absolute right-0 z-20 bg-gray-900/50 hover:bg-gray-800/70 text-white shadow-xl rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed lg:hidden"
            aria-label="Next"
          >
            <ArrowForwardIos fontSize="small" />
          </IconButton>

          {/* This is the original horizontal scroll for larger screens */}
          <div
            ref={popularRef}
            className="hidden lg:flex gap-4 sm:gap-8 overflow-x-auto scrollbar-hide px-4 sm:px-16 py-6 scroll-smooth"
          >
            {popularMoviesToShow.map((movie) => (
              <Link to={`/movie/${movie.id}`} key={movie.id}>
                <div
                  className="min-w-[150px] sm:min-w-[220px] max-w-[240px] rounded-xl bg-gradient-to-tr from-cyan-800/90 via-blue-700/80 to-cyan-900/90 shadow-2xl border border-cyan-500/30 relative flex flex-col items-center cursor-pointer hover:scale-[1.04] transition"
                >
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="rounded-xl object-cover w-full h-70 border border-blue-400/50 shadow-md"
                    style={{ boxShadow: '0 8px 30px #2071E8AA' }}
                  />
                  <div className="absolute left-4 -bottom-3 flex flex-col items-center">
                    <div className="bg-cyan-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center ring-4 ring-cyan-200 shadow-lg">
                      {movie.score}<span className="text-[0.7em] ml-1">%</span>
                    </div>
                  </div>
                  <div className="text-center mt-6 font-semibold text-white tracking-wide">{movie.title}</div>
                  <div className="text-center text-sm opacity-80 text-cyan-300 mb-4">{movie.date}</div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}

export default Home;