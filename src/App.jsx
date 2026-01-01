import { useState } from 'react';
import './App.css';
import { initialInventory } from './data';

function App() {
  const [inventory, setInventory] = useState(initialInventory);
  const [search, setSearch] = useState("");

  const filteredInventory = inventory.filter(item =>
    item.serial.toLowerCase().includes(search.toLowerCase()) ||
    item.assignedTo?.toLowerCase().includes(search.toLowerCase()) ||
    item.type.toLowerCase().includes(search.toLowerCase()) ||
    item.model.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header className="header">
        <h1>AssetTrack 📦</h1>
        <p className="subtitle">IT Equipment Inventory Management</p>
      </header>

      <div className="controls">
        <input
          type="text"
          placeholder="Search items..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn-primary">Add New Asset</button>
      </div>

      <div className="card">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Serial Number</th>
              <th>Type</th>
              <th>Model</th>
              <th>Assigned To</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.map(item => (
              <tr key={item.id}>
                <td>
                  <span className={`badge ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>
                <td className="font-mono">{item.serial}</td>
                <td>{item.type}</td>
                <td>{item.model}</td>
                <td>{item.assignedTo || "-"}</td>
                <td>
                  <button className="btn-icon">✏️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredInventory.length === 0 && (
          <div className="empty-state">No assets found.</div>
        )}
      </div>
    </div>
  );
}

export default App;
