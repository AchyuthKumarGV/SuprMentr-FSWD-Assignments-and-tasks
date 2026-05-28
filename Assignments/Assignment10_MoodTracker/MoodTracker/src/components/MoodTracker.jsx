import { useState } from "react";
import "./style.css";

function MoodTracker() {
  const [mood, setMood] = useState("😊");

  return (
    <div className="card">
      <h2>Mood Tracker</h2>
      <h1>{mood}</h1>

      <button onClick={() => setMood("😊")}>Happy</button>
      <button onClick={() => setMood("😢")}>Sad</button>
      <button onClick={() => setMood("😡")}>Angry</button>
      <button onClick={() => setMood("😎")}>Cool</button>
    </div>
  );
}

export default MoodTracker;