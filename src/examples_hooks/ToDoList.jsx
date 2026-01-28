import { useState } from "react";

export function ToDoListHooks() {
  const [items, setItems] = useState([
    { id: 1, text: "Learn React", done: false },
    { id: 2, text: "Buold app", done: false },
  ]);

  console.log("component renderd", items);
  const addItem = () => {
    const newItem = {
      id: Date.now(),
      text: "Deploy an app",
      done: false,
    };
    // setItems([
    //   ...items,
    //   {
    //     id: Date.now(),
    //     text: "Deploy an app",
    //     done: false,
    //   },
    // ]);

    // setItems([...items, newItem]);
    setItems(items.concat(newItem));
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (id) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          return { ...item, done: !item.done };
        }
        return item;
      }),
    );
  };
  return (
    <>
      <ul>
        {items.map((item) => {
          return (
            <li key={item.id}>
              <span
                style={{
                  textDecoration: item.done ? "Line-through" : "none",
                }}
              >
                {item.text}
              </span>
              <button onClick={() => updateItem(item.id)}>
                {item.done ? "Undo" : "Done"}
              </button>
              <button onClick={() => removeItem(item.id)}>Delete</button>
            </li>
          );
        })}
      </ul>
      <button onClick={addItem}>Add Item</button>
    </>
  );
}
