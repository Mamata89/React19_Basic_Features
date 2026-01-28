import { act, useReducer } from "react";

const initialState = {
  items: [], // id, name, price   => add to cart => In cart we are storing product details
  totalItems: 0,
  totalPrice: 0,
};

const reducer = (state, action) => {
  // return new state with the specified action
  switch (
    action.type // action is an object so we use action.type
  ) {
    case "ADD_ITEM": {
      const existingItemIndex = state.items.findIndex(
        // find the index of product in item array
        (item) => item.id === action.payload.id,
      );
      //   console.log("existingItemIndex", existingItemIndex);
      let updatedItems;
      if (existingItemIndex >= 0) {
        // If products found in the item array
        console.log("Item Found");
        updatedItems = [...state.items]; // push all item to  updatedItems

        updatedItems[existingItemIndex] = {
          // updatedItems[2]
          ...updatedItems[existingItemIndex], // return the existing item of second row
          quantity: updatedItems[existingItemIndex].quantity + 1, // only update the second row quantity  + 1
        };
      } else {
        // If product details are not found in items cart
        // console.log(
        //   "Item Not Found, Add Item",
        //   existingItemIndex,
        //   action.payload,
        // );
        updatedItems = [
          ...state.items, // spread the current items
          {
            ...action.payload, // add the new Item (id, name,price)
            quantity: 1, // add qty field by 1
          },
        ];
      }

      // return the exixting the state and update the all 3 property
      return {
        ...state,
        items: updatedItems, // it might be new product details or qty updated if item found
        totalItems: updatedItems.reduce(
          (total, item) => total + item.quantity,
          0,
        ),

        totalPrice: updatedItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0,
        ),
      };
    }

    case "REMOVE_ITEM": {
      const filteredItems = state.items.filter((item) => {
        return item.id !== action.payload.id;
      });

      // console.log("filteredItems", filteredItems);
      return {
        ...state,
        items: filteredItems,
        totalItems: filteredItems.reduce(
          (total, item) => total + item.quantity,
          0,
        ),
        totalPrice: filteredItems.reduce(
          (total, item) => total + item.quantity * item.price,
          0,
        ),
      };
    }
    case "UPDATE_ITEM": {
      if (action.payload.quantity === 0) {
        return reducer(state, {
          type: "REMOVE_ITEM",
          payload: { id: action.payload.id },
        });
      }
      const quantityUpdatedItems = state.items.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item,
      );

      return {
        ...state,
        items: quantityUpdatedItems,
        totalItems: quantityUpdatedItems.reduce(
          (total, item) => total + item.quantity,
          0,
        ),
        totalPrice: quantityUpdatedItems.reduce(
          (total, item) => total + item.quantity * item.price,
          0,
        ),
      };
    }

    case "CLEAR_CART": {
      return initialState;
    }
    default:
      return state;
  }
};

export const ShoppingCartWithReducer = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  //   console.log("state value", state);
  const products = [
    { id: 1, name: "Learn React", price: 10 },
    { id: 2, name: "Build an app", price: 20 },
    { id: 3, name: "Deploy an app", price: 5 },
  ];
  return (
    <>
      <ul>
        {products.map((product) => {
          return (
            <li>
              {product.name} - ${product.price}
              <button
                onClick={() =>
                  dispatch({
                    type: "ADD_ITEM",
                    payload: product,
                  })
                }
              >
                Add To Cart
              </button>
            </li>
          );
        })}
      </ul>
      <h2>Shopping Cart</h2>
      {state.items.length === 0 ? (
        <p>" Your cart is Empty" </p>
      ) : (
        <div>
          {state.items.map((item) => (
            <div>
              {`Name : ${item.name}`} - {` Quantity: ${item.quantity}`} -{" "}
              {` Price: ${item.price}`}
              <button
                onClick={() =>
                  dispatch({
                    type: "UPDATE_ITEM",
                    payload: { id: item.id, quantity: item.quantity - 1 },
                  })
                }
              >
                -
              </button>
              <button
                onClick={() =>
                  dispatch({
                    type: "UPDATE_ITEM",
                    payload: { id: item.id, quantity: item.quantity + 1 },
                  })
                }
              >
                +
              </button>
              <button
                onClick={() =>
                  dispatch({
                    type: "REMOVE_ITEM",
                    payload: { id: item.id },
                  })
                }
              >
                Remove Item
              </button>
            </div>
          ))}
        </div>
      )}

      <h2>Total Items: {state.totalItems}</h2>
      <h2>Total Price: {state.totalPrice}</h2>
      {state.items.length > 0 && (
        <button
          onClick={() =>
            dispatch({
              type: "CLEAR_CART",
            })
          }
        >
          Clear Cart
        </button>
      )}
    </>
  );
};
