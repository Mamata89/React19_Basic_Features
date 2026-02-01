import { useRef } from "react";
export const FocusInput = () => {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} type="text" palceholder="Enter Text" />
      <button onClick={handleFocus}>Focus Input</button>
    </>
  );
};
