import { useState, useEffect } from "react";

export const ShoppingCartEx = () => {
  const products = [
    { id: 1, name: "Learn React", price: 10 },
    { id: 2, name: "Build an app", price: 20 },
    { id: 3, name: "Deploy an app", price: 5 },
  ];

  const [cartItems, setCartItems] = useState([]);
  const [totalAmt, setTotalAmt] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const addToCart = (id, name, price) => {
    let updatedItems;
    const existingItemIndex = cartItems.findIndex((item) => item.id === id);

    if (existingItemIndex >= 0) {
      updatedItems = [...cartItems];
      updatedItems[existingItemIndex] = {
        ...updatedItems[existingItemIndex],
        qty: updatedItems[existingItemIndex].qty + 1,
      };
      setCartItems(updatedItems);
    } else {
      const newItem = {
        id: id,
        name: name,
        price: price,
        qty: 1,
      };
      setCartItems(cartItems.concat(newItem));
    }
  };

  const removeCart = (id) => {
    const filteredItems = cartItems.filter((item) => item.id !== id);
    setCartItems(filteredItems);
  };

  const updateQty = (id, newQty) => {
    if (newQty === 0) {
      removeCart(id);
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, qty: newQty } : item,
      ),
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <>
      <ProductCard products={products} onAddCart={addToCart} />
      <CardSummary
        cartItems={cartItems}
        onRemoveCart={removeCart}
        updateQty={updateQty}
        totalAmt={totalAmt}
        totalPrice={totalPrice}
        setTotalAmt={setTotalAmt}
        setTotalPrice={setTotalPrice}
        onClearCart={handleClearCart}
      />
    </>
  );
};

const ProductCard = ({ products, onAddCart }) => {
  return (
    <>
      <h2>Product Details</h2>
      <ul>
        {products.map((product) => {
          return (
            <li>
              {product.name} - ${product.price}
              <button
                onClick={() =>
                  onAddCart(product.id, product.name, product.price)
                }
              >
                Add To Cart
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
};

const CardSummary = ({
  cartItems,
  onRemoveCart,
  updateQty,
  totalAmt,
  totalPrice,
  setTotalAmt,
  setTotalPrice,
  onClearCart,
}) => {
  const totalItems = cartItems.reduce((total, item) => total + item.qty, 0);

  const totalPrce = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  );

  useEffect(() => {
    setTotalAmt(totalItems);
    setTotalPrice(totalPrce);
  }, [cartItems, setTotalAmt, setTotalPrice]);

  return (
    <>
      <h2>Shopping Cart</h2>
      {cartItems.length === 0
        ? "Cart is Empty"
        : cartItems.map((product) => {
            return (
              <li>
                <h6>
                  {product.name} - {product.price} - {product.qty}
                  <button
                    onClick={() => updateQty(product.id, product.qty - 1)}
                  >
                    -
                  </button>
                  <button
                    onClick={() => updateQty(product.id, product.qty + 1)}
                  >
                    +
                  </button>
                  <button onClick={() => onRemoveCart(product.id)}>
                    Remove Item
                  </button>
                </h6>
              </li>
            );
          })}

      <h2>Total Amount : {totalAmt}</h2>
      <h2>Total Price : {totalPrice}</h2>

      {cartItems.length !== 0 && (
        <button onClick={onClearCart}>Clear Cart</button>
      )}
    </>
  );
};
