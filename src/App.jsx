import { useRef } from "react";

// CUSTOM HOOK
function useDebounce(fn) {
  let timerRef = useRef(null);

  function debouncedFunction() {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(fn, 100);
  }

  return debouncedFunction;
}

function App() {

  function expensiveFn() {
    console.log("expensive work");
  }

  let debouncedFn = useDebounce(expensiveFn);

  return (
    <div>
      <input type="text" onChange={debouncedFn} />
    </div>
  );
}

export default App;







// import { useEffect, useRef, useState } from "react";

// // Custom Hook
// function usePrev(val) {
//   let ref = useRef(null);

//   useEffect(() => {
//     ref.current = val;
//   }, [val]);

//   return ref.current;
// }

// function App() {
//   let [count, setCount] = useState(0);
//   let ref = usePrev(count);

//   function increaseCount() {
//     setCount(count + 1);
//   }

//   return (
//     <div>
//       The previous value was {ref} <br /><br />
//       <button onClick={increaseCount}>Count is {count}</button>
//     </div>
//   );
// }

// export default App;








// import { useEffect, useState } from "react";

// // Custom Hook
// function useFetch() {
//   let [data, setData] = useState({});

//   async function getData() {
//     let response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
//     let json = await response.json();
//     setData(json);
//   }

//   useEffect(() => {
//     getData();
//   }, []);

//   return data;
// }

// function App() {
//   let data = useFetch();
//   return (
//     <div>
//       <h1>Title: {data.title}</h1> <h1>Body: {data.body}</h1>
//     </div>
//   );
// }

// export default App;









// import { useState } from "react";

// // CUSTOM HOOK
// function useCounter() {
//   let [count, setCount] = useState(0);

//   function increaseCount() {
//     setCount(count + 1);
//   }

//   return {
//     count,
//     increaseCount,
//   };
// }

// // Main Component
// function App() {
//   let { count, increaseCount } = useCounter();

//   return <button onClick={increaseCount}>Increase Count {count}</button>;
// }

// export default App;
