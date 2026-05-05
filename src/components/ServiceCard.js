
export default function ServiceCard({ service, session, onStart, onStop }) {
  const formatTime = (sec = 0) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const isRunning = session?.running;

  return (
    <div className="card">
      <h2>{service.name}</h2>
      <p>{service.type === "perHalfHour" ? "₹50 / 30 min" : `₹${service.rate} / min`}</p>
      <div className="timer">{formatTime(session?.time)}</div>
      <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
        <button
          className="btn-start"
          onClick={onStart}
          disabled={isRunning}
          style={{ opacity: isRunning ? 0.5 : 1, cursor: isRunning ? "not-allowed" : "pointer" }}
        >
          Start
        </button>
        <button
          className="btn-stop"
          onClick={onStop}
          disabled={!isRunning}
          style={{ opacity: !isRunning ? 0.5 : 1, cursor: !isRunning ? "not-allowed" : "pointer" }}
        >
          Stop
        </button>
      </div>
    </div>
  );
}
