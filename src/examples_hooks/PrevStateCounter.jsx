import { useState } from "react";

export const PrevStateCounter = () => {
  const [count, setCount] = useState(0);

  console.log("Render Phase is : Counter Component renedering with", count); // return 16

  const handleClick = () => {
    setCount((prev) => {
      console.log("after count +1  ", prev); //prev value =  0
      return prev + 1; //   return 0 + 1 = 1
    });

    setCount((prev) => {
      console.log("after count +  5", prev); // prev value =  1
      return prev + 5; // return  1 + 5 = 6
    });

    setCount((prev) => {
      console.log("after count +  10 ", prev); // prev value =  6
      return prev + 10; // return  6 + 10 = 16
    });
  };
  return (
    <>
      Counter : {count}
      <button onClick={handleClick}>Counter</button>
    </>
  );
};
