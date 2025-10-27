"use client";
import Counter from "../components/Counter";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Next.js Button Counter</h1>
      <p>A reusable, accessible counter!!! have fun....</p>

      <section style={{ marginTop: "2rem" }}>
        <h2>Default Counter</h2>
        <Counter />
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Custom Counter (Starts at 5, step of 2)</h2>
        <Counter initialCount={5} initialStep={2} />
      </section>
    </main>
  );
}