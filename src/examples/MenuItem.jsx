export const MenuItem = ({ name, age, onOrder }) => {
  return (
    <>
      <h2>
        {name} - {age}
        <button onClick={() => onOrder(name, age)}>Select Row</button>
      </h2>
    </>
  );
};
