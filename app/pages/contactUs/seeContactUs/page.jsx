"use client";

import React, { useState, useEffect } from "react";
import styles from "./page.module.css";
import { getContactByDate } from "../../../services/contactUs/contact";

export default function ContactAdmin() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await getContactByDate(selectedDate);
      setMessages(response.data);
    } catch (error) {
      console.error("Error fetching messages:", error);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDateChange = (e) => {
    const date = e.target.value;
    setSelectedDate(date);
    if (date) fetchMessages(date);
  };

  const handleReset = () => {
    setSelectedDate("");
    fetchMessages();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className={styles.adminContainer}>
      <div className={styles.card}>
        <header className={styles.header}>
          <h1>Contact Messages</h1>
          <div className={styles.controls}>
            <input
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              className={styles.dateInput}
            />
            <button onClick={handleReset} className={styles.resetBtn}>
              Reset
            </button>
          </div>
        </header>

        <div className={styles.tableWrapper}>
          {loading ? (
            <div className={styles.loading}>Loading messages...</div>
          ) : messages.length > 0 ? (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Created Date</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg, index) => (
                  <tr key={index}>
                    <td data-label="Name">
                      <strong>{msg.name}</strong>
                    </td>
                    <td data-label="Email">{msg.email}</td>
                    <td data-label="Subject">{msg.subject}</td>
                    <td data-label="Message" className={styles.messageCell}>
                      {msg.message}
                    </td>
                    <td data-label="Date">{formatDate(msg.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className={styles.noData}>
              No messages found for this criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
