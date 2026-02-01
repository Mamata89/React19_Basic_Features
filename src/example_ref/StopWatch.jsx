import { useRef } from "react";
import { useState } from "react";

export const StopWatch = () => {
  const [time, setTime] = useState(0);
  const inputValueRef = useRef(null);
  const start = () => {
    inputValueRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(inputValueRef.current);
  };
  return (
    <>
      <h2>Time : {time}</h2>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
};
