import { useContext, use, useState } from "react";
import { UserContext } from "./UserContext";

export const Avatar = ({ isLoading = true }) => {
  // const { user, setUser } = useContext(UserContext);
  const { user, setUser } = useContext(UserContext);

  const toggltTheme = () => {
    setUser({
      ...user,
      theme: user.theme === "dark" ? "light" : "dark",
    });
  };

  return (
    <>
      <p>Welcome:{user.name}</p>
      <p>Theme: {user.theme}</p>
      <button onClick={toggltTheme}>Toggle Theme</button>
    </>
  );
};
