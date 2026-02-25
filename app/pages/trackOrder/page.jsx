"use client";

import { useState, useRef } from "react";
import styles from "./page.module.css";

// --- Mock Data ---
const ORDERS = {
  "ORD-20240218-001": {
    email: "sophia.l@email.com",
    product: {
      emoji: "🏺",
      brand: "Maison Luxe",
      name: "Oud & Amber Elixir",
      price: 280,
      qty: 1,
    },
    buyer: { name: "Sophia Laurent", email: "sophia.l@email.com" },
    address: "14 Rue de Rivoli\nParis 75001\nFrance",
    status: "processing",
    eta: "February 28 – March 2, 2026",
    timeline: [
      {
        name: "Order Placed",
        state: "done",
        date: "Feb 18, 2026",
        note: "Order confirmed.",
      },
      {
        name: "Preparing",
        state: "active",
        date: "Feb 18, 2026",
        note: "Packaging your fragrance.",
      },
      { name: "Delivered", state: "pending", date: "Expected Mar 2" },
    ],
  },
  // ... Add other mock orders here
};

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const resultRef = useRef(null);

  const handleTrack = () => {
    setError("");
    setResult(null);

    if (!orderId || !email) {
      setError("Please fill in both fields.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const found = ORDERS[orderId.toUpperCase()];
      if (found && found.email.toLowerCase() === email.toLowerCase()) {
        setResult(found);
        setTimeout(
          () => resultRef.current?.scrollIntoView({ behavior: "smooth" }),
          100,
        );
      } else {
        setError("Order not found. Please check details.");
      }
    }, 1200);
  };

  return (
    <div className={styles.bodyWrapper}>
      <div className={styles.bgGrid} />
      <div className={styles.bgGlow} />

      <nav className={styles.nav}>
        <span className={styles.logo}>Maison</span>
        <a href="/pages/firstPage" className={styles.navBack}>
          Back to shop
        </a>
      </nav>

      <main className={styles.page}>
        <p className={styles.heroLabel}>Order Tracking</p>
        <h1 className={styles.title}>
          Track your <br />
          <em>order</em>
        </h1>

        <div className={styles.searchCard}>
          <div className={styles.formRow}>
            <div className={styles.field}>
              <input
                className={`${styles.fieldInput} ${error && !orderId ? styles.errorField : ""}`}
                placeholder="Order ID"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <input
                className={`${styles.fieldInput} ${error && !email ? styles.errorField : ""}`}
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <button
            className={styles.btnTrack}
            onClick={handleTrack}
            disabled={loading}
          >
            {loading ? "Searching..." : "Track My Order"}
          </button>

          {error && (
            <p
              style={{
                color: "var(--red)",
                marginTop: "12px",
                fontSize: "0.8rem",
              }}
            >
              {error}
            </p>
          )}
        </div>

        {result && (
          <div id="result" className={styles.resultArea} ref={resultRef}>
            <div className={styles.resultHeader}>
              <div>
                <p className={styles.orderLabel}>ORDER REFERENCE</p>
                <p className={styles.orderId}>{orderId.toUpperCase()}</p>
              </div>

              <div className={styles.statusBadge}>{result.status}</div>
            </div>

            <div className={styles.timelineCard}>
              {result.timeline.map((step, i) => (
                <div key={i} className={styles.tlStep}>
                  <div className={styles.tlLeft}>
                    <div
                      className={`${styles.tlDot}
                ${step.state === "done" ? styles.tlDotDone : ""}
                ${step.state === "active" ? styles.tlDotActive : ""}
              `}
                    >
                      {step.state === "done" ? "✓" : "○"}
                    </div>

                    {i !== result.timeline.length - 1 && (
                      <div
                        className={`${styles.tlLine}
                  ${step.state === "done" ? styles.tlLineFilled : ""}
                `}
                      />
                    )}
                  </div>

                  <div className={styles.tlContent}>
                    <p className={styles.tlTitle}>{step.name}</p>
                    <p className={styles.tlDate}>{step.date}</p>

                    {step.note && <p className={styles.tlNote}>{step.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
