<title>Render a list of movies with their ratings, highlighting those with ratings above 8 in bold.</title>

import React from 'react';

const Practical2_29 = () => {
  // Step 1: Movie list with ratings
  const movies = [
    { id: 1, title: 'Inception', rating: 8.8 },
    { id: 2, title: 'Interstellar', rating: 8.6 },
    { id: 3, title: 'The Dark Knight', rating: 9.0 },
    { id: 4, title: 'Avengers: Endgame', rating: 8.0 },
    { id: 5, title: 'Frozen', rating: 7.5 }
  ];

  return (
    <div>
      <h2>Movie List with Ratings</h2>

      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            {movie.rating > 8 ? (
              <strong>{movie.title} - Rating: {movie.rating}</strong>
            ) : (
              `${movie.title} - Rating: ${movie.rating}`
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Practical2_29;
