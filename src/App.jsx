import { useState } from "react";

// CUSTOM HOOK
function useCounter() {
  let [count, setCount] = useState(0);

  function increaseCount() {
    setCount(count + 1);
  }

  return {
    count,
    increaseCount,
  };
}

function App() {
  let { count, increaseCount } = useCounter();

  return <button onClick={increaseCount}>Increase Count {count}</button>;
}

export default App;
