"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import styles from "./navbar.module.css";
import { ShoppingCart, User,Search } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showShopDropdown, setShowShopDropdown] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);

  const shopTimer = useRef(null);
  const accountTimer = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // SHOP DROPDOWN
  const openShop = () => {
    clearTimeout(shopTimer.current);
    setShowShopDropdown(true);
  };

  const closeShop = () => {
    shopTimer.current = setTimeout(() => {
      setShowShopDropdown(false);
    }, 500); // change to 5000 for 5 sec
  };

  // ACCOUNT DROPDOWN
  const openAccount = () => {
    clearTimeout(accountTimer.current);
    setShowAccountDropdown(true);
  };

  const closeAccount = () => {
    accountTimer.current = setTimeout(() => {
      setShowAccountDropdown(false);
    }, 500);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
        <div className={styles.accentBar}>Free Shipping Above ₹999</div>

        <div className={styles.navInner}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoName}>Fragrance</span>
          </Link>

          <ul className={styles.navLinks}>
            <li>
              <Link href="/pages/firstPage" className={styles.navLink}>
                Home
              </Link>
            </li>
            {/* SHOP */}
            <li
              className={styles.dropdownWrapper}
              onMouseEnter={openShop}
              onMouseLeave={closeShop}
            >
              <span className={styles.navLink}>ByFragrance</span>

              {showShopDropdown && (
                <div className={styles.dropdown}>
                  <Link href="/woody" className={styles.dropdownItem}>
                    Woody
                  </Link>
                  <Link href="/shop/women" className={styles.dropdownItem}>
                    Fruity
                  </Link>
                  <Link href="/shop/women" className={styles.dropdownItem}>
                    Musky
                  </Link>
                  <Link href="/shop/unisex" className={styles.dropdownItem}>
                    Sweet
                  </Link>
                  <Link href="/shop/attar" className={styles.dropdownItem}>
                    Spicy
                  </Link>
                </div>
              )}
            </li>
            <li>
              <Link href="/men" className={styles.navLink}>
                Men
              </Link>
            </li>
            <li>
              <Link href="/women" className={styles.navLink}>
                Women
              </Link>
            </li>
            <li>
              <Link href="/men" className={styles.navLink}>
                Discount
              </Link>
            </li>
            <form className={styles.searchForm}>
              <input
                type="text"
                placeholder="Search By Product"
                className={styles.searchInput}
              />
              <button className={styles.searchIcon}><Search/></button>
            </form>
            <button className={styles.iconBtn}><ShoppingCart/></button>
          </ul>

          <div className={styles.controls}>
            {/* ACCOUNT */}
            <div
              className={styles.dropdownWrapper}
              onMouseEnter={openAccount}
              onMouseLeave={closeAccount}
            >
              <button className={styles.iconBtn}><User/></button>

              {showAccountDropdown && (
                <div className={`${styles.dropdown} ${styles.dropdownRight}`}>
                  <Link
                    href="/pages/Login/signIn"
                    className={styles.dropdownItem}
                  >
                    Login
                  </Link>
                  <Link
                    href="/pages/uploadProduct"
                    className={styles.dropdownItem}
                  >
                    uploadProduct
                  </Link>
                  <Link
                    href="/pages/Login/signUp"
                    className={styles.dropdownItem}
                  >
                    Register
                  </Link>
                  <div className={styles.dropdownDivider}></div>
                  <Link href="/pages/profile" className={styles.dropdownItem}>
                    Profile
                  </Link>
                  <Link href="/pages/trackOrder" className={styles.dropdownItem}>
                    Track My Order
                  </Link>
                  <Link href="/pages/contactUs/seeContactUs" className={styles.dropdownItem}>
                    ContactUs Message
                  </Link>
                  <Link href="/pages/order" className={styles.dropdownItem}>
                    Order
                  </Link>
                </div>
              )}
            </div>

            <button
              className={styles.hamburger}
              onClick={() => setMobileOpen(true)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}
    </>
  );
} 