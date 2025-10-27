"use client";
import { useState } from "react";

export default function Counter({ initialCount = 0, initialStep = 1 }) {
  const [count, setCount] = useState(initialCount);
  const [step, setStep] = useState(initialStep);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => Math.max(0, c - step));
  const reset = () => setCount(initialCount);

  const handleStepChange = (e) => {
    const newStep = Number(e.target.value);
    if (!isNaN(newStep) && newStep >= 1) setStep(newStep);
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "1rem",
        width: "240px",
        textAlign: "center",
        margin: "0 auto",
      }}
    >
      <div aria-live="polite" style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
        Count: {count}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "0.5rem",
          marginBottom: "1rem",
        }}
      >
        <button onClick={increment}>+{step}</button>
        <button onClick={decrement} disabled={count - step < 0}>
          -{step}
        </button>
        <button onClick={reset}>Reset</button>
      </div>

      <label htmlFor="step-input">
        Step:
        <input
          id="step-input"
          type="number"
          min="1"
          value={step}
          onChange={handleStepChange}
          style={{ width: "60px", marginLeft: "0.5rem" }}
        />
      </label>
    </div>
  );
}
