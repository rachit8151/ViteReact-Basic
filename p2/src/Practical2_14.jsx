<title>14.Design a VoteCounter component with “Like” and “Dislike” buttons, 
tracking and displaying counts using useState.</title>

import React, { useState } from "react";

const Practical2_14 = () => {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <div>
      <h2>Vote Counter</h2>

      <div>
        <button onClick={() => setLikes(likes + 1)} style={{ marginRight: "10px" }}>
          👍 {likes}
        </button>

        <button onClick={() => setDislikes(dislikes + 1)} style={{marginLeft: "10px"}}>
          👎 {dislikes}
        </button>
      </div>
      <p>Total Votes: {likes + dislikes}</p>
    </div>
  );
};

export default Practical2_14;
