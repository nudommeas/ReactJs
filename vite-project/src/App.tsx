import { useEffect, useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup/ListGroup";
import Like from "./components/Like";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import ExpanableText from "./components/ExpanableText";
import Count from "./components/Count";
import CounterLike from "./components/CounterLike";
import InspirationGenerator from "./components/InspirationGenerator";
import ImageCarousel from "./components/ImageCarousel";
import Theme from "./components/Theme";
import Gallery from "./components/Gallery";
import Form2 from "./components/Form2";
import Product from "./components/Product";
import { CanceledError } from "./services/api-client";
import userService, { User } from "./services/user-service";
import useUser from "./hooks/useUser";

function App() {
  const { users, error, isLoading, setUsers, setError } = useUser();
  const deleteUsers = (user: User) => {
    const originalUi = [...users];
    setUsers(users.filter((u) => u.id !== user.id)); //Update the Ui first
    userService.delete(user.id).catch((err) => {
      //then call backend to delete user from the server
      setError(err.message);
      setUsers(originalUi);
    });
  };
  const updateUsers = (user: User) => {
    const originalUser = [...users];
    const updatedUser = { ...user, name: user.name + "!" };
    setUsers(users.map((u) => (u.id === user.id ? updatedUser : u)));

    userService.update(updatedUser).catch((err) => {
      setError(err.message);
      setUsers(originalUser);
    });
  };
  return (
    <>
      {error && <p className="text-danger">{error}</p>}
      {isLoading && <div className="spinner-border m-5"></div>}
      <ul className="list-group">
        {users.map((user) => (
          <li
            key={user.id}
            className="list-group-item d-flex  justify-content-between"
          >
            {user.name}
            <div>
              <button
                className="btn btn-outline-danger"
                onClick={() => {
                  deleteUsers(user);
                }}
              >
                Delete
              </button>
              <button
                className="btn btn-outline-danger mx-1"
                onClick={() => updateUsers(user)}
              >
                Update
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;

// const [cartItems, setCartItems] = useState(["Product1", "Product2"]);
// return (
//   <div>
//     <Navbar cartItemsCount={cartItems.length} />
//     <Cart cartItems={cartItems} onClear={() => setCartItems([])} />
//   </div>
// );

// const [showAlert, setShowAlert] = useState(false);

// const handleClose = () => {
//   setShowAlert(false);
// };

// return (
//   <div>
//     {showAlert && <Alert onClose={handleClose} children="My Text"></Alert>}
//     <Button onClick={() => setShowAlert(true)} children="Click Me"></Button>
//   </div>
// );

// let items = ["New York", "Tokyo", "Paris", "PhnomPenh"]; //Rendering Lists
// const handleSelectItem = (item: string) => {
//   console.log(`You selected: ${item}`);
// };
// return (
//   <div>
//     <ListGroup
//       items={items}
//       heading="Cities"
//       onSelectItem={handleSelectItem}
//     />
//   </div>
// );
