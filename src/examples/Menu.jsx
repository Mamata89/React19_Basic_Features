import { MenuItem } from "./MenuItem";

export const Menu = () => {
  const handleOrder = (name, price) => {
    console.log("details parent", name, price);
  };
  return (
    <>
      <MenuItem name="Pizza" price={100} onOrder={handleOrder} />
      <MenuItem name="Burger" price={200} onOrder={handleOrder} />
    </>
  );
};
