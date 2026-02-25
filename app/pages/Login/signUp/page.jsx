"use client";
import { useState } from "react";
import styles from "./page.module.css";
import { signUp } from "../../../services/login/login";
import Link from "next/link";

export default function SignupPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    city: "",
    country: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const validate = () => {
    let newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "Required";
    if (!form.lastName.trim()) newErrors.lastName = "Required";
    if (!form.email.trim()) newErrors.email = "Required";
    if (!form.phone.trim()) newErrors.phone = "Required";
    if (form.password.length < 8) newErrors.password = "Min 8 characters";
    if (form.confirmPassword !== form.password)
      newErrors.confirmPassword = "Not match";
    if (!form.city.trim()) newErrors.city = "Required";
    if (!form.country.trim()) newErrors.country = "Required";
    if (!form.terms) newErrors.terms = "Accept terms";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    await signUp(form);
    alert("Account Created ✅");
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h2 className={styles.title}>Create Account</h2>
        <p className={styles.subtitle}>Join the premium experience</p>

        <form onSubmit={handleSubmit}>
          <Input
            label="First Name"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            error={errors.firstName}
          />
          <Input
            label="Last Name"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            error={errors.lastName}
          />
          <Input
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <Input
            label="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            error={errors.phone}
          />
          <Input
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          <Input
            label="Repeat Password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />
          <Input
            label="City"
            name="city"
            value={form.city}
            onChange={handleChange}
            error={errors.city}
          />
          <Input
            label="Country"
            name="country"
            value={form.country}
            onChange={handleChange}
            error={errors.country}
          />

          <label className={styles.checkboxRow}>
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
            />
            I accept Terms & Conditions
          </label>
          {errors.terms && <p className={styles.error}>{errors.terms}</p>}

          <button className={styles.button}>Create Account</button>
        </form>

        <p className={styles.footerText}>
          Already have an account?{" "}
          <Link href="/pages/Login/forgotPassword" >
            Forgot Password?
          </Link>
        </p>
      </div>
    </div>
  );
}

function Input({ label, error, ...props }) {
  return (
    <div className={styles.group}>
      <label className={styles.label}>{label}</label>
      <input className={styles.input} {...props} />
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
