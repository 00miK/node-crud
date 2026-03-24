import { useEffect, useState } from "react";
import { getItems, addItem, deleteItem } from "./services/api";

function App() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");

  const fetchItems = async () => {
    const data = await getItems();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleAdd = async () => {
    if (newItem.trim()) {
      await addItem({ name: newItem });
      setNewItem("");
      fetchItems();
    }
  };

  const handleDelete = async (id) => {
    await deleteItem(id);
    fetchItems();
  };

  return (
    <div
      style={{ maxWidth: "500px", margin: "40px auto", fontFamily: "Arial" }}
    >
      <h1>Liste des Items</h1>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Ajouter un item..."
          style={{ flex: 1, padding: "8px", fontSize: "15px" }}
        />
        <button onClick={handleAdd} style={{ padding: "8px 16px" }}>
          Ajouter
        </button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          <li
            key={item._id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px",
              background: "#f5f5f5",
              marginBottom: "8px",
              borderRadius: "6px",
            }}
          >
            <span>{item.name}</span>
            <button
              onClick={() => handleDelete(item._id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "4px",
                padding: "4px 10px",
                cursor: "pointer",
              }}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
