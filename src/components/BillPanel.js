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
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 297, "F");
    
    doc.setTextColor(56, 189, 248);
    doc.setFontSize(24);
    doc.text("BAE CLUB BILL", 20, 20);
    
    doc.setTextColor(200, 213, 219);
    doc.setFontSize(11);
    doc.text(`Customer: ${customer || "N/A"}`, 20, 30);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 37);

    doc.setDrawColor(52, 65, 86);
    doc.line(20, 42, 190, 42);

    let y = 50;
    doc.setFontSize(10);
    
    if (bill.length > 0) {
      bill.forEach((item) => {
        doc.text(`${item.name}`, 20, y);
        doc.text(`₹${item.cost}`, 170, y, { align: "right" });
        y += 8;
      });
    }

    if (extras.length > 0) {
      extras.forEach((item) => {
        doc.text(`${item.name}`, 20, y);
        doc.text(`₹${item.cost}`, 170, y, { align: "right" });
        y += 8;
      });
    }

    doc.setDrawColor(52, 65, 86);
    doc.line(20, y + 2, 190, y + 2);
    
    doc.setTextColor(56, 189, 248);
    doc.setFontSize(14);
    doc.setFont(undefined, "bold");
    doc.text(`Total: ₹${total.toFixed(2)}`, 170, y + 12, { align: "right" });
    
    doc.save("BAE_Club_Bill.pdf");
  };

  const hasItems = bill.length > 0 || extras.length > 0;

  return (
    <div className="bill">
      <h2>💳 Your Bill</h2>
      {hasItems ? (
        <>
          {bill.map((item, i) => (
            <div key={i} className="bill-item">
              <div className="bill-item-main">
                <span className="bill-item-name">{item.name}</span>
                <span className="bill-item-cost">₹{item.cost}</span>
              </div>
              {item.startTime && (
                <div className="bill-item-time">
                  <span className="time-badge">⏱ {item.startTime} - {item.stopTime}</span>
                </div>
              )}
            </div>
          ))}
          {extras.map((item, i) => (
            <div key={i} className="bill-item">
              <span className="bill-item-name">{item.name}</span>
              <span className="bill-item-cost">₹{item.cost}</span>
            </div>
          ))}
          <h3>Total: ₹{total.toFixed(2)}</h3>
        </>
      ) : (
        <p style={{ color: "#64748b", marginTop: "20px", fontSize: "16px" }}>No items added yet</p>
      )}
      <div className="bill-actions">
        <button className="btn-secondary" onClick={addExtra}>
          ➕ Add Extra
        </button>
        <button className="btn-primary" onClick={downloadPDF} disabled={!hasItems}>
          📥 Download PDF
        </button>
        <button className="btn-danger" onClick={resetAll}>
          🔄 Reset
        </button>
      </div>
    </div>
  );
}
