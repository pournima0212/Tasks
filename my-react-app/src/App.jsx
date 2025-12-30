import { useState, useEffect, useRef} from 'react'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [angle, setAngle] = useState(0);
  const [pause, setPause] = useState(false);
  const animationRef = useRef(null);

  const rotate = () => {
    animationRef.current = requestAnimationFrame(rotate);
    if (!pause) {
      setAngle((prev) => (prev + 1) % 360);
    }
  };

  useEffect(() => {
    animationRef.current = requestAnimationFrame(rotate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [pause]);

  return (
    <div className="App">
      <img
        className="logo"
        style={{ transform: `rotate(${angle}deg)` }}
        src={reactLogo}
        onClick={() => setPause((prev) => !prev)}
      />
      <div>
        <p>
          Edit <code>src/app.js</code> and save to reload
        </p>
      </div>
      <div>
        <a href="https://react.dev" style={{ color: "#00BFE1FF" }}>
          Learn React
        </a>
      </div>
    </div>
  );
}

export default App
