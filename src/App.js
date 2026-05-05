import { useRef, useState } from "react";
import "./App.css";
import BillPanel from "./components/BillPanel";
import CafePanel from "./components/CafePanel";
import Clock from "./components/Clock";
import ServiceCard from "./components/ServiceCard";

const services = [
  { id: "pool", name: "Pool", rate: 2.5, type: "perMinute" },
  { id: "snooker", name: "Snooker", rate: 5, type: "perMinute" },
  { id: "ps5", name: "PS5", rate: 50, type: "perHalfHour" },
];

export default function App() {
  const [sessions, setSessions] = useState({});
  const [bill, setBill] = useState([]);
  const [extras, setExtras] = useState([]);
  const [customer, setCustomer] = useState("");
  const intervals = useRef({});

  const startTimer = (id) => {
    if (intervals.current[id]) return;

    const now = new Date();
    setSessions((prev) => ({
      ...prev,
      [id]: {
        time: prev[id]?.time || 0,
        running: true,
        startTime: prev[id]?.startTime || now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }),
      },
    }));

    intervals.current[id] = setInterval(() => {
      setSessions((prev) => {
        const current = prev[id] || { time: 0, running: true };
        return {
          ...prev,
          [id]: {
            ...current,
            time: current.time + 1,
            running: true,
          },
        };
      });
    }, 1000);
  };

  const stopTimer = (id) => {
    clearInterval(intervals.current[id]);
    delete intervals.current[id];

    const session = sessions[id] || { time: 0 };
    if (!session) return;

    const service = services.find((s) => s.id === id);
    const minutes = session.time / 60;

    let cost =
      service.type === "perHalfHour"
        ? (minutes / 30) * service.rate
        : minutes * service.rate;

    const now = new Date();
    const stopTime = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    setBill((prev) => [
      ...prev,
      {
        name: service.name,
        time: session.time,
        cost: cost.toFixed(2),
        startTime: session.startTime,
        stopTime: stopTime,
      },
    ]);

    setSessions((prev) => ({
      ...prev,
      [id]: { time: 0, running: false },
    }));
  };

  const resetAll = () => {
    Object.values(intervals.current).forEach(clearInterval);
    intervals.current = {};
    setSessions({});
    setBill([]);
    setExtras([]);
    setCustomer("");
  };

  const handleAddCafeOrder = (item) => {
    setExtras((prev) => [...prev, { name: item.name, cost: item.cost }]);
  };

  return (
    <div className="app">
      <div className="header">
        <h1>BAE Club</h1>
        <Clock />
      </div>

      <input
        className="input"
        placeholder="Customer Name"
        value={customer}
        onChange={(e) => setCustomer(e.target.value)}
      />

      <div className="grid">
        {services.map((s) => (
          <ServiceCard
            key={s.id}
            service={s}
            session={sessions[s.id]}
            onStart={() => startTimer(s.id)}
            onStop={() => stopTimer(s.id)}
          />
        ))}
      </div>

      <CafePanel onAddOrder={handleAddCafeOrder} />

      <BillPanel
        bill={bill}
        extras={extras}
        setExtras={setExtras}
        resetAll={resetAll}
        customer={customer}
      />
    </div>
  );
}
