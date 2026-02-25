"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";
import { changePassword } from "../../../services/login/login"; 
import { useRouter } from "next/navigation";

export default function ResetPassword() {
  const [step, setStep] = useState(1);
  const [email, setemail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [otpTimer, setOtpTimer] = useState(0);

  const router = useRouter();

  useEffect(() => {
    if (otpTimer <= 0) return;

    const interval = setInterval(() => {
      setOtpTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [otpTimer]);

  // SEND OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await SendOTP({ email });
      setOtpTimer(120);
      setStep(2);
    } catch (err) {
      setError("Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  };

  // VERIFY OTP + RESET PASSWORD
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");

    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New Password & Confirm Password do not match.");
      return;
    }

    try {
      setIsLoading(true);

      await changePassword({
        email,
        otp,
        newPassword,
      });

      setSuccess(true);
    } catch (error) {
      setError(error?.response?.data?.message || "Invalid OTP");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div id="recaptcha-container"></div>

      {success ? (
        <div className={styles.containerForgot}>
          <div className={styles.card}>
            <div className={styles.successTitle}>Password Updated!</div>
            <p>Your password has been successfully changed.</p>

            <button
              className={styles.button}
              onClick={() => router.push("/pages/login")}
            >
              Go to Login
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.containerForgot}>
          <div className={styles.card}>
            <h2 className={styles.title}>Reset Password</h2>
            <p className={styles.subtitle}>
              Enter your details to reset password
            </p>

            {step === 1 && (
              <form onSubmit={handleSendOTP}>
                <label className={styles.label}>Email</label>
                <input
                  type="email"
                  className={styles.input}
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) => setemail(e.target.value)}
                  required
                />

                {error && <div className={styles.error}>{error}</div>}

                <button
                  className={styles.button}
                  disabled={isLoading || otpTimer > 0}
                >
                  {isLoading
                    ? "Sending OTP..."
                    : otpTimer > 0
                    ? `Resend in ${otpTimer}s`
                    : "Send OTP"}
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleResetPassword}>
                <label className={styles.label}>Enter OTP</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    if (value.length <= 6) setOtp(value);
                  }}
                />

                <label className={styles.label}>New Password</label>
                <input
                  type="password"
                  className={styles.input}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />

                <label className={styles.label}>Confirm Password</label>
                <input
                  type="password"
                  className={styles.input}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {error && <div className={styles.error}>{error}</div>}

                <button className={styles.button} disabled={isLoading}>
                  {isLoading ? "Verifying..." : "Reset Password"}
                </button>

                <div className={styles.back} onClick={() => setStep(1)}>
                  ← Back
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}