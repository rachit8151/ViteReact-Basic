<title>Display a list of songs. When a user clicks on a song, highlight it and show “Now
Playing: [Song Name]”</title>

import React, { useState } from 'react';

const Practical2_27 = () => {
  const songs = [
    'Tere Bina',
    'Preet Re',
    'Beliya',
    'Sajna',
    'Senorita'
  ];
  const [currentSong, setCurrentSong] = useState('');
  const handleSongClick = (song) => {
    setCurrentSong(song);
  };

  return (
    <div>
      <h2>Song List</h2>

      <ul>
        {songs.map((song, index) => (
          <li
            key={index}
            onClick={() => handleSongClick(song)}
            style={{
              cursor: 'pointer',
              padding: '8px',
              backgroundColor: currentSong === song ? '#99e871ff' : 'white',
              fontWeight: currentSong === song ? 'bold' : 'normal',
              border: '1px solid #ccc',
              marginBottom: '5px',
              borderRadius: '4px',
              color: "black"
            }}
          >
            {song}
          </li>
        ))}
      </ul>

      {/* Show Now Playing */}
      {currentSong && (
        <div style={{ marginTop: '20px' }}>
          <h3>Now Playing: {currentSong}</h3>
        </div>
      )}
    </div>
  );
};

export default Practical2_27;
