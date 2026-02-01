import { useRef, useState } from "react";

export const ExampleHook = () => {
  const [time, setTime] = useState(0);
  const inputValRef = useRef(null);

  const start = () => {
    inputValRef.current = setInterval(() => {
      setTime((prev) => {
        prev + 1;
      });
    }, 1000);
  };

  const stop = () => {
    clearInterval(inputValRef.current);
  };

  return (
    <>
      <h2>Time: {time}</h2>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
};
