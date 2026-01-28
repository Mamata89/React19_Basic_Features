import { useState } from "react";

export const ShoppingCart = () => {
  const [items, setItems] = useState({
    reactCourseQty: 0,
    vueCourseQty: 0,
  });

  const prices = {
    reactCourse: 3,
    vueCourse: 4,
  };

  const handleReactCourse = () => {
    if (items.reactCourseQty < 5) {
      setItems({ ...items, reactCourseQty: items.reactCourseQty + 1 });
    }
  };

  const handleVueCourse = () => {
    setItems({ ...items, vueCourseQty: items.vueCourseQty + 1 });
  };

  const handleClearCart = () => {
    setItems({
      reactCourseQty: 0,
      vueCourseQty: 0,
    });
  };
  return (
    <>
      <ProductCart
        name="React Course"
        price={prices.reactCourse}
        qnty={items.reactCourseQty}
        onAddToCart={handleReactCourse}
      />
      <ProductCart
        name="Vue Course"
        price={prices.vueCourse}
        qnty={items.vueCourseQty}
        onAddToCart={handleVueCourse}
      />
      <CardSummary items={items} price={prices} />
      <button onClick={handleClearCart}>Clear Cart</button>
    </>
  );
};

export const ProductCart = ({ name, price, qnty, onAddToCart }) => {
  return (
    <>
      <h2>
        {name} - {price} - {qnty}
      </h2>
      <button onClick={onAddToCart}>Add To Cart</button>
    </>
  );
};

export const CardSummary = ({ items, price }) => {
  const totalItems = items.reactCourseQty + items.vueCourseQty;
  const totalPrice =
    items.reactCourseQty * price.reactCourse +
    items.vueCourseQty * price.vueCourse;
  return (
    <>
      <h2>Total Item : {totalItems}</h2>
      <h2>Total Price: {totalPrice}</h2>
    </>
  );
};
