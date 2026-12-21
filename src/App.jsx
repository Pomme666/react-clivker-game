import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [gameDuration, setGameDuration] = useState(null);

  const countToWin = 11;

  useEffect(() => {
    if (count == 1) {
      setStartTime(Date.now());
    }

    if (count >= countToWin) {
      setGameDuration(Date.now() - startTime);
    }
  }, [count]);

  useEffect(() => console.log(startTime), [startTime]);

  function handleClick() {
    setCount((previousValue) => previousValue + 1);
  }

  let element = <p>Click the button {countToWin} times as fast as possible</p>;
  if (count >= countToWin) {
    element = <h2>You won in {gameDuration}ms</h2>;
  }

  return (
    <div>
      <h1>Clicker Game </h1>
      {element}
      <button onClick={handleClick} disabled={count >= countToWin}>
        {count}
      </button>
      {count >= countToWin && "GG"}
    </div>
  );
}

export default App;
