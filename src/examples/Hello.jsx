import React from "react";

export const Hello = () => {
  return (
    <>
      <div id="container">
        <h2>HEllo World</h2>
      </div>
    </>
  );
};

export const HelloWithoutJsx = () => {
  return React.createElement("div", { id: "container" }, "Hell0 World");
};
