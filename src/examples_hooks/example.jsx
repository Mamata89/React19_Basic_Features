import { act, useReducer, useState } from "react";

const initialCount = 0;

const reducer = (state, action) => {
  switch (action) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    case "reset":
      return initialCount;
    default:
      return state;
  }
};

export const ExampleHook = () => {
  const [count, dispatch] = useReducer(reducer, initialCount);
  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch("increment")}>Increment</button>
      <button onClick={() => dispatch("decrement")}>Decrement</button>
      <button onClick={() => dispatch("reset")}>Reset</button>
    </>
  );
};
