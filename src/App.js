import React, { useState } from "react";
import GroceryList from "./components/GroceryList";
import AddGroceryForm from "./components/AddGroceryForm";

function App() {
  const [groceries, setGroceries] = useState([
    { id: 1, name: "Apples", quantity: 4 },
    { id: 2, name: "Bread", quantity: 1 },
    { id: 3, name: "Milk", quantity: 2 },
  ]);

  const addGrocery = (item) => {
    const newItem = { ...item, id: groceries.length + 1 };
    setGroceries([...groceries, newItem]);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🛒 Grocery List</h1>
      <AddGroceryForm addGrocery={addGrocery} />
      <GroceryList groceries={groceries} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f8f9fa",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    color: "#333",
  },
};

export default App;
