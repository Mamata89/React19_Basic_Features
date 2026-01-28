import { useState } from "react";

export const LogIn = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");

  const handleClick = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const handleChange = (event) => {
    setMessage(event.target.value);
  };

  return (
    <>
      <button onClick={handleClick}>{isLoggedIn ? "LogOut" : "LogIn"}</button>
      <input
        type="text"
        value={message}
        placeholder="Tyep Message"
        onChange={handleChange}
      />
      <h2>{message}</h2>
    </>
  );
};
