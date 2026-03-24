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
      className="container mt-5"
      style={{ maxWidth: "600px", fontFamily: "Roboto, sans-serif" }}
    >
      <h1 className="mb-4 text-center">Liste des Items</h1>
      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Ajouter un item..."
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Ajouter
        </button>
      </div>
      <ul className="list-group">
        {items.map((item) => (
          <li
            key={item._id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span>{item.name}</span>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(item._id)}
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
