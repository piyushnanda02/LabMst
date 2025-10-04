import React from "react";

function GroceryList({ groceries }) {
  return (
    <ul style={styles.list}>
      {groceries.map((item) => (
        <li key={item.id} style={styles.item}>
          <strong>{item.name}</strong> — Quantity: {item.quantity}
        </li>
      ))}
    </ul>
  );
}

const styles = {
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    backgroundColor: "#fff",
    margin: "5px 0",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ddd",
  },
};

export default GroceryList;
