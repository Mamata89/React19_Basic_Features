import { ActionButton } from "./ActionButton";

export const Contact = () => {
  const handleMessge = () => {
    console.log("Contact Page clciked");
  };
  return (
    <>
      <ActionButton text="Send Message" handleClick={handleMessge} />
    </>
  );
};
