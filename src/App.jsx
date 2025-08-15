import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [hoisted, setHoisted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (hoisted) {
      audioRef.current.play().catch(error => {
        // Autoplay was prevented.
        console.log("Playback prevented by the browser. Please interact with the page to play audio.", error);
      });
    }
  }, [hoisted]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      textAlign: 'center'
    }}>
      {hoisted && (
        <div className="petal-container">
          {/* Generate multiple petal elements for a fuller effect */}
          {[...Array(15)].map((_, i) => <div key={i} className="petal"></div>)}
        </div>
      )}

      {/* The audio element is not visible on the page */}
      <audio ref={audioRef} src="/Sujalam-Sufalam-[AudioTrimmer.com].mp3" preload="auto"></audio>

      <h1>
        <span style={{ color: "#FF9933" }}>Happy </span>
        <span style={{ color: "#FFFFFF", textShadow: '1px 1px 2px #555' }}>Independence </span>
        <span style={{ color: "#138808" }}>Day</span>
      </h1>

      <div className="flag-container">
        <div className="pole"></div>
        <div className="pole-base"></div>
        {hoisted && (
          <div className="flag hoist-animation"></div>
        )}
      </div>

      {!hoisted && (
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            cursor: "pointer",
            backgroundColor: "#138808",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
          onClick={() => setHoisted(true)}
        >
          Hoist the Flag
        </button>
      )}

      {hoisted && (
        <div style={{ marginTop: '30px', color: '#000080', fontSize: '2rem', fontWeight: 'bold' }}>
          <p>Jai Hind!</p>
        </div>
      )}
    </div>
  );
}

export default App;