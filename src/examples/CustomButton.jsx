export const CustomButton = ({ text }) => {
  const name = "Mamata";
  const handleClick = () => {
    console.log(`Hey ${name}, you liked ${text}`);
  };
  return (
    <>
      <button onClick={handleClick}>{text}</button>
    </>
  );
};
