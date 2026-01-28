// export const Counter = () => {
//   let count = 0;

import { useState } from "react";

//   console.log("Component rendered");

//   const handleClick = () => {
//     count = count + 1;
//     console.log(count);
//   };

//   return (
//     <>
//       Count: {count}
//       <button onClick={handleClick}>Click</button>
//     </>
//   );
// };

export const Counter = () => {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
  };
  return (
    <>
      Counter Value: {count}
      <button onClick={handleClick}>Click</button>
    </>
  );
};
