import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((count) => count + 1);
  };

  return (
    <>
      <div>Value here !: {count}</div>
      <button onClick={handleIncrement}>Increment</button>
    </>
  );
}

export default App;
