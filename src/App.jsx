import { useRef, useState } from "react";

function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [hoveredButton, setHoveredButton] = useState(null);
  const intervalRef = useRef(null);

  const start = () => {
    if (running) return;

    setRunning(true);
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 10);
    }, 10);
  };

  const stop = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setTime(0);
  };

  const formatTime = (ms) => {
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    const msPart = Math.floor((ms % 1000) / 10);

    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}:${String(
      msPart
    ).padStart(2, "0")}`;
  };

  return (
    <div style={styles.page}>
      <div style={styles.pageGlow}></div>

      <div style={styles.card}>
        <div style={styles.eyebrow}>Precision Timer</div>
        <h1 style={styles.title}>STOPWATCH</h1>

        <div style={styles.timerWrap}>
          <div style={styles.timerGlow}></div>
          <div style={styles.timer}>{formatTime(time)}</div>
        </div>

        <div style={styles.status}>
          {running ? "Running" : "Idle"}
        </div>

        <div style={styles.buttons}>
          <button
            onClick={start}
            disabled={running}
            onMouseEnter={() => setHoveredButton("start")}
            onMouseLeave={() => setHoveredButton(null)}
            style={{
              ...styles.button,
              ...(running ? styles.buttonDisabled : styles.buttonInteractive),
              ...(hoveredButton === "start" && !running ? styles.buttonHover : {}),
              background: running
                ? "linear-gradient(135deg, #6b7280, #9ca3af)"
                : "linear-gradient(135deg, #34d399, #16a34a 55%, #0f766e)",
              cursor: running ? "not-allowed" : "pointer",
            }}
          >
            Start
          </button>

          <button
            onClick={stop}
            onMouseEnter={() => setHoveredButton("stop")}
            onMouseLeave={() => setHoveredButton(null)}
            style={{
              ...styles.button,
              ...styles.buttonInteractive,
              ...(hoveredButton === "stop" ? styles.buttonHover : {}),
              background: "linear-gradient(135deg, #fb7185, #e11d48 55%, #9f1239)",
            }}
          >
            Stop
          </button>

          <button
            onClick={reset}
            onMouseEnter={() => setHoveredButton("reset")}
            onMouseLeave={() => setHoveredButton(null)}
            style={{
              ...styles.button,
              ...styles.buttonInteractive,
              ...(hoveredButton === "reset" ? styles.buttonHover : {}),
              background: "linear-gradient(135deg, #60a5fa, #2563eb 55%, #1d4ed8)",
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    margin: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "24px",
    boxSizing: "border-box",
    fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif",
    background:
      "radial-gradient(circle at top, rgba(125, 211, 252, 0.2), transparent 28%), linear-gradient(165deg, #030712 0%, #081120 48%, #020617 100%)",
    overflow: "hidden",
    position: "relative",
  },

  pageGlow: {
    position: "absolute",
    width: "38rem",
    height: "38rem",
    background:
      "radial-gradient(circle, rgba(59, 130, 246, 0.22), rgba(14, 165, 233, 0.08) 42%, transparent 68%)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -54%)",
    filter: "blur(54px)",
    pointerEvents: "none",
  },

  card: {
    width: "min(100%, 30rem)",
    padding: "clamp(1.75rem, 4vw, 2.85rem)",
    borderRadius: "32px",
    background:
      "linear-gradient(180deg, rgba(15, 23, 42, 0.97), rgba(2, 6, 23, 0.94))",
    backdropFilter: "blur(18px)",
    boxShadow:
      "0 30px 90px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
    textAlign: "center",
    border: "1px solid rgba(255,255,255,0.12)",
    position: "relative",
    zIndex: 1,
  },

  eyebrow: {
    fontSize: "0.75rem",
    letterSpacing: "0.24em",
    textTransform: "uppercase",
    color: "rgba(191, 219, 254, 0.82)",
    marginBottom: "0.9rem",
  },

  title: {
    fontSize: "clamp(1.5rem, 4vw, 2rem)",
    letterSpacing: "0.28em",
    color: "#ffffff",
    margin: "0 0 2.1rem",
    fontWeight: "800",
  },

  timerWrap: {
    position: "relative",
    marginBottom: "1.2rem",
    padding: "1.6rem 0 1rem",
  },

  timerGlow: {
    position: "absolute",
    inset: "10% 12%",
    background:
      "radial-gradient(circle, rgba(96, 165, 250, 0.34), rgba(59, 130, 246, 0.14) 45%, transparent 72%)",
    filter: "blur(32px)",
    pointerEvents: "none",
  },

  timer: {
    position: "relative",
    fontSize: "clamp(2.75rem, 10vw, 4.5rem)",
    fontWeight: "800",
    fontFamily: "monospace",
    color: "#ffffff",
    letterSpacing: "0.1em",
    lineHeight: 1,
    textShadow: "0 0 30px rgba(125, 211, 252, 0.22)",
  },

  status: {
    fontSize: "0.95rem",
    color: "#cbd5e1",
    marginBottom: "2.25rem",
    letterSpacing: "0.04em",
  },

  buttons: {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  button: {
    flex: "1 1 8rem",
    minWidth: "7.5rem",
    padding: "1rem 1.15rem",
    border: "none",
    borderRadius: "999px",
    color: "white",
    fontWeight: "700",
    fontSize: "0.95rem",
    letterSpacing: "0.02em",
    boxShadow:
      "0 16px 30px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.22)",
    transition:
      "transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease, opacity 0.2s ease",
    WebkitTapHighlightColor: "transparent",
  },

  buttonInteractive: {
    transform: "translateY(0)",
    filter: "saturate(1)",
  },

  buttonHover: {
    transform: "translateY(-3px) scale(1.01)",
    filter: "saturate(1.08) brightness(1.04)",
    boxShadow:
      "0 22px 38px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.28)",
  },

  buttonDisabled: {
    opacity: 0.78,
    boxShadow:
      "0 10px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.12)",
  },
};

export default App;
