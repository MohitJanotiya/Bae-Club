import React from "react";

export default function ServiceCard({ service, session, onStart, onStop }) {
  const formatTime = (sec = 0) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="card">
      <h2>{service.name}</h2>
      <p>{service.type === "perHalfHour" ? "₹50 / 30 min" : `₹${service.rate} / min`}</p>
      <div className="timer">{formatTime(session?.time)}</div>
      <button onClick={onStart}>Start</button>
      <button onClick={onStop}>Stop</button>
    </div>
  );
}
