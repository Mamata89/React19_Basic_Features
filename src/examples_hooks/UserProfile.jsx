import { useState } from "react";

export const UserProfile = () => {
  const [user, setUser] = useState({
    name: "Bruce Warn",
    age: 30,
    email: "batsman@gmail.com",
    address: {
      city: "Banaglore",
      country: "India",
    },
  });

  console.log("component renderd, user:", user);
  const updateName = () => {
    setUser({
      ...user,
      name: "Mamata Moger",
    });
  };

  const updateAge = () => {
    setUser({
      ...user,
      age: user.age + 1,
    });
  };

  const updateMultiple = () => {
    setUser({
      ...user,
      name: "Komala Moger",
      age: 29,
    });
  };

  const updateCity = () => {
    setUser({
      ...user,
      address: {
        ...user.address,
        city: "Pune",
      },
    });
  };
  return (
    <>
      <h2>{user.name}</h2>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <p>City: {user.address.city}</p>
      <p>Country: {user.address.country}</p>
      <button onClick={updateName}>Change Name to Clerk Kant</button>
      <button onClick={updateAge}>Increase age by 1</button>
      <button onClick={updateMultiple}>Update name and age</button>
      <button onClick={updateCity}>Update City</button>
    </>
  );
};
