"use client";

import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import styles from "./page.module.css";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { signIn } from "../../../services/login/login";
// import { loginSuccess } from "@/app/redux/slices/loginSlice";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  // const dispatch = useDispatch(); // ✅ redux dispatcher
  // const { userId } = useSelector((state) => state.auth);

  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = { email, password };

      // 🔹 LOGIN API
      await signIn(payload);
      // ✅ Store email in redux (persisted)
      //   dispatch(
      //     loginSuccess({
      //       userId: res.data.userId, // fallback safe
      //       role: res.data.role,
      //       studentId: res.data.studentId,
      //       staffId: res.data.staffId,
      //     }),
      //   );
      toast.success("Login Successfully");

      // 🔹 Redirect after login
      router.push("/pages/firstPage");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className={styles.signinContainer}>
        <div className={styles.signinCard}>
          <div className={styles.signinHeader}>
            <div className={styles.signinIcon}>
              <Lock className={styles.lockIcon} />
            </div>
            <h1>Fragrance</h1>
          </div>

          <form onSubmit={handleEmailSignIn}>
            <div className={styles.formGroup}>
              <label>Email</label>
              <div className={styles.inputWrapper}>
                <Mail className={styles.inputIcon} />
                <input
                  type="email"
                  value={email}
                  placeholder="you@gmail.com"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Password</label>
              <div className={styles.inputWrapper}>
                <Lock className={styles.inputIcon} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  placeholder="Enter your password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            <div className={styles.rememberRow}>
              <Link
                href="/pages/Login/forgotPassword"
                className={styles.forgotBtn}
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={styles.signinBtn}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
