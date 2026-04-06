import { useState } from 'react'
import froyoImg from './assets/hero.png' // Use your froyo image here
import './App.css'

function App() {
  const [bites, setBites] = useState(0);
  const maxBites = 10; // How many clicks until it's gone
  const isFinished = bites >= maxBites;

  const handleEat = () => {
    if (bites < maxBites) {
      setBites(bites + 1);
    }
  };

  const resetGame = () => {
    setBites(0);
  };

  // Calculate how much froyo is left (100% to 0%)
  const froyoLevel = 100 - (bites * (100 / maxBites));

  return (
    <div className="game-container">
      {isFinished ? (
        <div className="congrats-screen">
          <h1>Yehey </h1>
          <p></p>
          <button className="reset-btn" onClick={resetGame}>Get Another One</button>
        </div>
      ) : (
        <section id="froyo-stage" onClick={handleEat}>
          <p>Click to eat</p>
          <div className="froyo-wrapper">
            <img 
              src={froyoImg} 
              className="froyo-image" 
              alt="Froyo"
              style={{ 
                // This clips the image from the bottom up as you eat
                clipPath: `inset(${100 - froyoLevel}% 0% 0% 0%)` 
              }}
            />
          </div>
          <p>Bites taken: {bites} / {maxBites}</p>
        </section>
      )}
    </div>
  )
}

export default App