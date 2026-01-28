import { useState } from "react";

export const SimpleCounter = () => {
  const [count, setCount] = useState(0);

  console.log("Render Phase is : Counter Component renedering with", count);

  const handleClick = () => {
    setCount(count + 1);
    console.log("after count 1 ", count);

    setCount(count + 5);
    console.log("after count 5", count);

    setCount(count + 10);
    console.log("after count 10 ", count);

    setTimeout(() => {
      console.log("after settimeout", count);
    }, 2000);
  };
  //   console.log("After counter value outside", count);
  return (
    <>
      Counter : {count}
      <button onClick={handleClick}>Counter</button>
    </>
  );
};
