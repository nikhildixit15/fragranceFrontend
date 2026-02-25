"use client";

import React, { useState, useMemo, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

// Mock initial cart data - in production, this would come from Redux/Context/LocalStorage
const initialCart = [
  { _id: "p1", name: "Wireless Headphones", price: 99.99, images: [{ url: "https://via.placeholder.com/80" }], quantity: 1, stock: 5 },
  { _id: "p2", name: "Smart Watch", price: 149.50, images: [{ url: "https://via.placeholder.com/80" }], quantity: 2, stock: 10 }
];

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState(initialCart);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Form States
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "", userId: "user_123" });
  const [shipping, setShipping] = useState({ fullName: "", phone: "", address1: "", address2: "", city: "", state: "", zip: "", country: "" });
  const [paymentMethod, setPaymentMethod] = useState("Card");

  // Auto-calculate Totals
  const pricing = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shippingFee = subtotal > 500 ? 0 : 20;
    const tax = subtotal * 0.08; // 8% Tax
    const discount = 0; 
    return {
      subtotal,
      shippingFee,
      tax,
      totalAmount: subtotal + shippingFee + tax - discount,
      discount
    };
  }, [cart]);

  const handleQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item._id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const orderPayload = {
      orderNumber: `ORD-${Date.now()}`,
      customer,
      shippingAddress: shipping,
      items: cart.map(item => ({
        productId: item._id,
        name: item.name,
        image: item.images[0].url,
        price: item.price,
        quantity: item.quantity,
        total: item.price * item.quantity
      })),
      pricing,
      payment: { method: paymentMethod, status: "pending" }
    };

    try {
      await axios.post("/api/orders", orderPayload);
      router.push("/checkout/success"); // Redirect to confirmation
    } catch (err) {
      setError("Failed to place order. Please check your connection.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.checkoutGrid}>
        
        {/* Left Column: Forms */}
        <div className={styles.formSection}>
          <div className={styles.card}>
            <h3>👤 Customer Information</h3>
            <div className={styles.inputGroup}>
              <input type="text" placeholder="Full Name" required value={customer.name} onChange={e => setCustomer({...customer, name: e.target.value})} />
              <input type="email" placeholder="Email" required value={customer.email} onChange={e => setCustomer({...customer, email: e.target.value})} />
              <input type="tel" placeholder="Phone" required value={customer.phone} onChange={e => setCustomer({...customer, phone: e.target.value})} />
            </div>
          </div>

          <div className={styles.card}>
            <h3>🚚 Shipping Address</h3>
            <div className={styles.inputGrid}>
              <input type="text" placeholder="Full Name" className={styles.fullWidth} required value={shipping.fullName} onChange={e => setShipping({...shipping, fullName: e.target.value})} />
              <input type="text" placeholder="Address Line 1" className={styles.fullWidth} required value={shipping.address1} onChange={e => setShipping({...shipping, address1: e.target.value})} />
              <input type="text" placeholder="City" required value={shipping.city} onChange={e => setShipping({...shipping, city: e.target.value})} />
              <input type="text" placeholder="State" required value={shipping.state} onChange={e => setShipping({...shipping, state: e.target.value})} />
              <input type="text" placeholder="ZIP Code" required value={shipping.zip} onChange={e => setShipping({...shipping, zip: e.target.value})} />
              <input type="text" placeholder="Country" required value={shipping.country} onChange={e => setShipping({...shipping, country: e.target.value})} />
            </div>
          </div>

          <div className={styles.card}>
            <h3>💳 Payment Method</h3>
            <div className={styles.radioGroup}>
              {["Card", "UPI", "Cash on Delivery"].map(m => (
                <label key={m} className={styles.radioLabel}>
                  <input type="radio" name="payment" checked={paymentMethod === m} onChange={() => setPaymentMethod(m)} />
                  {m}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className={styles.summarySection}>
          <div className={`${styles.card} ${styles.sticky}`}>
            <h3>📋 Order Summary</h3>
            <div className={styles.itemList}>
              {cart.map(item => (
                <div key={item._id} className={styles.item}>
                  <img src={item.images[0].url} alt={item.name} />
                  <div className={styles.itemInfo}>
                    <h4>{item.name}</h4>
                    <p>${item.price.toFixed(2)}</p>
                    <div className={styles.qtyControls}>
                      <button type="button" onClick={() => handleQuantity(item._id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => handleQuantity(item._id, 1)}>+</button>
                    </div>
                  </div>
                  <div className={styles.itemTotal}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.priceDetails}>
              <div className={styles.row}><span>Subtotal</span><span>${pricing.subtotal.toFixed(2)}</span></div>
              <div className={styles.row}><span>Shipping</span><span>${pricing.shippingFee.toFixed(2)}</span></div>
              <div className={styles.row}><span>Tax (8%)</span><span>${pricing.tax.toFixed(2)}</span></div>
              <hr />
              <div className={`${styles.row} ${styles.total}`}>
                <span>Total</span>
                <span>${pricing.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {error && <p className={styles.errorMsg}>{error}</p>}

            <button type="submit" className={styles.placeOrderBtn} disabled={isSubmitting}>
              {isSubmitting ? "Processing..." : "Place Order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}