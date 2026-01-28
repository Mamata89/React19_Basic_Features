import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Hello, HelloWithoutJsx } from "./examples/Hello";
import { Card, CardWithoutJsx } from "./examples/Card";
import { UserInfo } from "./examples/UserInfo";
import { UserCard } from "./examples/UserCard";
import { USerDetails } from "./examples/UserDetail";
import { ProductsList } from "./examples/ProductsList";
import { TodoList } from "./examples/ToDoList";
import { Alert } from "./examples/Alert";
import { NewButton } from "./examples/NewButton";
import { CustomButton } from "./examples/CustomButton";
import { Contact } from "./examples/Contact";
import { NewsLetter } from "./examples/NewsLetter";
import { Menu } from "./examples/Menu";
import { Counter } from "./examples_hooks/Counter";
import { LogIn } from "./examples_hooks/Login";
import { SimpleCounter } from "./examples_hooks/SimpleCounter";
import { PrevStateCounter } from "./examples_hooks/PrevStateCounter";
import { UserProfile } from "./examples_hooks/UserProfile";
import { ToDoListHooks } from "./examples_hooks/ToDoList";
import { ShoppingCart } from "./examples_hooks/ShoppingCart";
import { CounterWithReducer } from "./examples_hooks/CounterUseReducer";
import { ExampleHook } from "./examples_hooks/example";
import { ShoppingCartWithReducer } from "./examples_hooks/ShoppingCartWithReducer";
import { ShoppingCartEx } from "./examples_hooks/ShoppinCartWithoutReducer";

function App() {
  const [count, setCount] = useState(0);
  const products = [
    {
      id: 1,
      product: "Laptop",
      price: 35000,
    },
    {
      id: 1,
      product: "Watch",
      price: 15000,
    },
    {
      id: 1,
      product: "Washnig Machine",
      price: 50000,
    },
    {
      id: 1,
      product: "Mobile",
      price: 11000,
    },
  ];
  return (
    <>
      {/* <Hello />
      <HelloWithoutJsx /> */}
      {/* <Card />
      <CardWithoutJsx /> */}
      {/* <UserInfo name="Mamata" age="30" city="banagalorejkjk" /> */}
      {/* <UserCard name="Mamata" age="30" city="banagalorej" /> */}
      {/* <USerDetails
        name="Mamata Moger"
        isOnline={true}
        hideOffline={true}
        isPremium={true}
        isNewUser={false}
        role="admin"
      /> */}
      {/* <USerDetails
        name="Komala Moger"
        isOnline={true}
        hideOffline={true}
        isPremium={true}
        isNewUser={false}
        role="vip"
      /> */}

      {/* <ProductsList products={products} /> */}
      {/* <TodoList /> */}
      {/* <Alert>Your changes have been saved</Alert>
      <Alert type="error">Something went wrong</Alert>
      <NewButton /> */}
      {/* <CustomButton text="Like" />
      <CustomButton text="Bookmark" /> */}
      {/* <Contact />
      <NewsLetter /> */}
      {/* <Menu /> */}
      {/* <Counter /> */}
      {/* <LogIn /> */}
      {/* <SimpleCounter /> */}
      {/* <PrevStateCounter /> */}
      {/* <UserProfile /> */}
      {/* <ToDoListHooks /> */}
      {/* <ShoppingCart /> */}
      {/* <CounterWithReducer /> */}
      {/* <ExampleHook /> */}
      {/* <ShoppingCartWithReducer /> */}

      <ShoppingCartEx />
    </>
  );
}

export default App;
