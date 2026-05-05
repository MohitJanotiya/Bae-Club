import React from "react";
import jsPDF from "jspdf";

export default function BillPanel({ bill, extras, setExtras, resetAll, customer }) {
  const total =
    bill.reduce((sum, i) => sum + parseFloat(i.cost), 0) +
    extras.reduce((sum, i) => sum + i.cost, 0);

  const addExtra = () => {
    const name = prompt("Item name:");
    const price = prompt("Price:");
    if (name && price) {
      setExtras((prev) => [...prev, { name, cost: parseFloat(price) }]);
    }
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("BAE Club Bill", 20, 20);
    doc.text(`Customer: ${customer || "N/A"}`, 20, 30);

    let y = 40;

    bill.forEach((item) => {
      doc.text(`${item.name} - ₹${item.cost}`, 20, y);
      y += 10;
    });

    extras.forEach((item) => {
      doc.text(`${item.name} - ₹${item.cost}`, 20, y);
      y += 10;
    });

    doc.text(`Total: ₹${total.toFixed(2)}`, 20, y + 10);
    doc.save("BAE_Club_Bill.pdf");
  };

  return (
    <div className="bill">
      <h2>Bill</h2>
      {bill.map((item, i) => (
        <div key={i}>{item.name} → ₹{item.cost}</div>
      ))}
      {extras.map((item, i) => (
        <div key={i}>{item.name} → ₹{item.cost}</div>
      ))}
      <h3>Total: ₹{total.toFixed(2)}</h3>
      <button onClick={addExtra}>Add Extra</button>
      <button onClick={downloadPDF}>Download PDF</button>
      <button onClick={resetAll}>Reset</button>
    </div>
  );
}
