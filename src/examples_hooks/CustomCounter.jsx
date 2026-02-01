import { useReducer } from "react";

const init = (initialValue) => {
  if (typeof initialValue === "function") {
    return initialValue();
  }
  return initialValue;
};
const useStateCustom = (initialValue) => {
  const reducer = (state, action) => {
    if (typeof action === "function") {
      return action(state);
    }
    return action;
  };

  const [state, dispatch] = useReducer(reducer, initialValue, init);

  const setState = (newValue) => {
    // return new count value
    // to update setter function just like usestate setState()
    dispatch(newValue);
  };

  return [state, setState];
};
export const CustomCounter = () => {
  const [count, setCount] = useStateCustom(0);

  const [data, setData] = useStateCustom(() => {
    console.log("Init Function called");
    return Array(100).fill(0);
  });

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment with function
      </button>
    </>
  );
};
