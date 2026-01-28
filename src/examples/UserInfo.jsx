export const UserInfo = ({ name, age, city }) => {
  console.log("prrops", name, age, city);
  return (
    <>
      {name}, {age}, {city}
    </>
  );
};
