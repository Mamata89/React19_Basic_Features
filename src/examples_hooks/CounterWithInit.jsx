import { useReducer } from "react";
const initialCount = 0;

const reducer = (state, action) => {
  switch (action) {
    case "INCREMENT": {
      return state + 1;
    }
    case "DECREMENT": {
      return state - 1;
    }
    default:
      return state;
  }
};

const init = (initialValue) => {
  console.log("Init function when called, renders only once");

  const savedCount = localStorage.getItem("count");

  if (savedCount !== null) {
    console.log("Found Count Value", savedCount);
    return parseInt(savedCount);
  }
  console.log("Not Found init count", initialValue);
  return initialValue;
};

export const CounterWithInit = () => {
  const [count, dispatch] = useReducer(reducer, initialCount, init);

  console.log("count value", count, initialCount);
  return (
    <>
      <h2>Count : {count}</h2>
      <button onClick={() => dispatch("INCREMENT")}>Increment</button>
      <button onClick={() => dispatch("DECREMENT")}>Decrement</button>
    </>
  );
};
