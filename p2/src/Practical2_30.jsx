<title>Create an autosave draft feature for a blogging site that saves text every 5 seconds
using useEffect with setInterval.</title>

import React, { useState, useEffect } from 'react';

const Practical2_30 = () => {
  // Step 1: State for blog content
  const [content, setContent] = useState('');

  // Step 2: State to show last saved content
  const [savedDraft, setSavedDraft] = useState('');

  // Step 3: Autosave using useEffect with setInterval
  useEffect(() => {
    const interval = setInterval(() => {
      setSavedDraft(content); // Simulate saving draft
      console.log('Draft saved:', content);
    }, 5000); // every 5 seconds

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, [content]); // Run effect whenever content changes

  return (
    <div>
      <h2>Blog Editor (Autosave Draft Every 5 Seconds)</h2>

      <textarea
        rows="10"
        cols="50"
        placeholder="Start typing your blog..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div style={{ marginTop: '20px' }}>
        <h4>Saved Draft:</h4>
        <p>{savedDraft ? savedDraft : 'No draft saved yet.'}</p>
      </div>
    </div>
  );
};

export default Practical2_30;
