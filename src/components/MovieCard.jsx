import React from 'react';

// MovieCard receives props: movie (object with image, title, score)
function MovieCard({ movie }) {
  return (
    <div
      className="min-w-[160px] max-w-[180px] shadow-md rounded-lg bg-white flex flex-col items-center relative"
      style={{ aspectRatio: '2/3' }}
    >
      <img
        src={movie.image}
        alt={movie.title}
        className="rounded-lg object-cover w-full h-60"
      />
      {/* Movie Score Badge */}
      <div className="absolute left-1 -bottom-7 flex flex-col items-center">
        <div className="bg-cyan-700 text-white text-lg font-bold rounded-full w-10 h-10 flex items-center justify-center ring-4 ring-white">
          {movie.score}
          <span className="text-[0.75em]">%</span>
        </div>
        {/* Decorative chart bars */}
        <div className="flex items-end mt-2 gap-[2px] w-12">
          
        </div>
      </div>
      <div className="text-center text-black mt-7 pb-3 font-semibold">
        {movie.title}
      </div>
    </div>
  );
}

export default MovieCard;
