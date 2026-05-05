import { useState } from "react";

const cafes = {
  nbt: {
    name: "NBT Cafe",
    items: [
      { name: "Coffee", price: 50 },
      { name: "Tea", price: 30 },
      { name: "Snacks", price: 40 },
      { name: "Juice", price: 60 },
    ],
  },
  bb: {
    name: "BB Cafe",
    items: [
      { name: "Biryani", price: 150 },
      { name: "Samosa", price: 20 },
      { name: "Chai", price: 25 },
      { name: "Burger", price: 80 },
    ],
  },
};

export default function CafePanel({ onAddOrder }) {
  const [selectedCafe, setSelectedCafe] = useState(null);
  const [showItems, setShowItems] = useState(false);

  const handleSelectCafe = (cafeId) => {
    setSelectedCafe(cafeId);
    setShowItems(true);
  };

  const handleAddItem = (item) => {
    onAddOrder({ name: `${cafes[selectedCafe].name} - ${item.name}`, cost: item.price });
    setShowItems(false);
    setSelectedCafe(null);
  };

  return (
    <div className="cafe-panel">
      <h2>☕ Order from Cafes</h2>

      {!showItems ? (
        <div className="cafe-buttons">
          {Object.entries(cafes).map(([key, cafe]) => (
            <button
              key={key}
              className="btn-cafe"
              onClick={() => handleSelectCafe(key)}
            >
              {cafe.name}
            </button>
          ))}
        </div>
      ) : (
        <div className="cafe-items">
          <h3>{cafes[selectedCafe].name}</h3>
          <div className="items-grid">
            {cafes[selectedCafe].items.map((item, idx) => (
              <button
                key={idx}
                className="item-button"
                onClick={() => handleAddItem(item)}
              >
                <span className="item-name">{item.name}</span>
                <span className="item-price">₹{item.price}</span>
              </button>
            ))}
          </div>
          <button
            className="btn-back"
            onClick={() => {
              setShowItems(false);
              setSelectedCafe(null);
            }}
          >
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}
