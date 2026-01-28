import { ActionButton } from "./ActionButton";

export const NewsLetter = () => {
  const handleSubscribe = () => {
    console.log("NewsLetter Page clicked");
  };
  return (
    <>
      <ActionButton text={"Subscribe Button"} handleClick={handleSubscribe} />
    </>
  );
};
