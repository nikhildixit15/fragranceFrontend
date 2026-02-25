"use client";

import { useState, useCallback, useId } from "react";
import Link from "next/link";
import styles from "./footer.module.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { Mail, Phone, MapPin, Clock, Check, ShieldCheck } from "lucide-react";

/* ─── Static Data ────────────────────────────────────────── */
const SHOP_LINKS = [
  { href: "/pages/dashboard", label: "All Perfumes" },
  { href: "/shop/men", label: "Men" },
  { href: "/shop/women", label: "Women" },
  { href: "/shop/unisex", label: "Unisex" },
  { href: "/shop/attar", label: "Ittra" },
  { href: "/shop/gift-sets", label: "Gift Sets" },
  { href: "/shop/new-arrivals", label: "New Arrivals" },
];

const SUPPORT_LINKS = [
  { href: "/pages/profile", label: "My Account" },
  { href: "/pages/trackOrder", label: "Order Tracking" },
  { href: "/pages/wishList", label: "Wishlist" },
  { href: "/pages/refundReturn", label: "Return & Refund Policy" },
  { href: "/pages/contactUs", label: "Contact Us" },
];

const COMPANY_LINKS = [
  { href: "/pages/aboutUs", label: "About Us" },
  { href: "/pages/career", label: "Careers" },
  { href: "/pages/privacy", label: "Privacy Policy" },
  { href: "/blog", label: "Blog" },
];

const SOCIAL_LINKS = [
  {
    href: "https://www.facebook.com/",
    label: "Facebook",
    icon: <FaFacebookF />,
  },
  {
    href: "https://www.instagram.com/",
    label: "Instagram",
    icon: <FaInstagram />,
  },
  {
    href: "https://twitter.com/",
    label: "Twitter",
    icon: <FaTwitter />,
  },
  {
    href: "https://www.youtube.com/",
    label: "YouTube",
    icon: <FaYoutube />,
  },
];

const CONTACT_INFO = [
  {
    id: "email",
    label: "Email",
    value: "hello@sillage.in",
    href: "mailto:hello@sillage.in",
    icon: <Mail size={18} />,
  },
  {
    id: "phone",
    label: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    icon: <Phone size={18} />,
  },
  {
    id: "location",
    label: "Location",
    value: "Connaught Place, New Delhi, 110001",
    href: "https://maps.google.com",
    icon: <MapPin size={18} />,
  },
  {
    id: "hours",
    label: "Working Hours",
    value: "Mon – Sat: 10am – 7pm IST",
    href: null,
    note: "Sunday: Closed",
    icon: <Clock size={18} />,
  },
];

/* ─── Sub-components ─────────────────────────────────────── */

/* Accordion link column — collapses on mobile */
function AccordionColumn({ title, children }) {
  const contentId = useId();
  const headerId = useId();

  return (
    <div className={styles.linkColumn}>
      <span className={styles.columnTitle}>{title}</span>
      <div
        id={contentId}
        role="region"
        aria-labelledby={headerId}
        className={styles.accordionExpanded}
      >
        {children}
      </div>
    </div>
  );
}

/* ─── Main Footer Export ─────────────────────────────────── */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className={styles.footer}
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* ── Main Grid ── */}
      <div className={styles.footerMain}>
        {/* Brand */}
        <div className={styles.brandSection}>
          <Link
            href="/"
            className={styles.brandLogo}
            aria-label="Sillage — Return to homepage"
          >
            <div className={styles.logoText}>
              <span className={styles.logoName}>Sillage</span>
              <span className={styles.logoSub}>Maison de Parfum</span>
            </div>
          </Link>

          <p className={styles.brandDesc}>
            Purveyors of the world&rsquo;s finest fragrances. Each bottle tells
            a story of artisanship, heritage, and olfactory mastery.
          </p>

          <div className={styles.trustBadges} aria-label="Trust indicators">
            {[
              "100% Authentic Products",
              "Premium Quality Guaranteed",
              "Secure & Encrypted Checkout",
            ].map((item) => (
              <div key={item} className={styles.trustItem}>
                <svg
                  className={styles.trustIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Shop Links */}
        <AccordionColumn title="Shop">
          <ul className={styles.linkList} role="list">
            {SHOP_LINKS.map(({ href, label }) => (
              <li key={href} className={styles.linkItem}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </AccordionColumn>

        {/* Support Links */}
        <AccordionColumn title="Support">
          <ul className={styles.linkList} role="list">
            {SUPPORT_LINKS.map(({ href, label }) => (
              <li key={href} className={styles.linkItem}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </AccordionColumn>

        {/* Company Links */}
        <AccordionColumn title="Company">
          <ul className={styles.linkList} role="list">
            {COMPANY_LINKS.map(({ href, label }) => (
              <li key={href} className={styles.linkItem}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </AccordionColumn>

        {/* Contact + Social */}
        <div className={styles.contactSection}>
          <div
            className={styles.columnTitle}
            aria-label="Contact information heading"
          >
            Contact
          </div>

          <address className={styles.contactList} aria-label="Contact details">
            {CONTACT_INFO.map(({ id, label, value, href, note, icon }) => (
              <div key={id} className={styles.contactItem}>
                <span className={styles.contactIcon}>{icon}</span>
                <div className={styles.contactDetails}>
                  <span className={styles.contactLabel}>{label}</span>
                  {href ? (
                    <a
                      href={href}
                      className={styles.contactValue}
                      rel="noopener noreferrer"
                      target={href.startsWith("http") ? "_blank" : undefined}
                    >
                      {value}
                    </a>
                  ) : (
                    <span className={styles.contactValue}>{value}</span>
                  )}
                  {note && <span className={styles.hoursNote}>{note}</span>}
                </div>
              </div>
            ))}
          </address>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className={styles.footerDivider} aria-hidden="true">
        <hr className={styles.dividerLine} />
      </div>

      {/* ── Payment Methods ── */}
      <section
        className={styles.paymentSection}
        aria-label="Accepted payment methods"
      >
        <span className={styles.paymentLabel} id="payment-label">
          Follow Us
        </span>
        <div
          className={styles.paymentMethods}
          role="list"
          aria-labelledby="payment-label"
        >
          {SOCIAL_LINKS.map(({ href, label, icon }) => (
            <a
              key={href}
              href={href}
              className={styles.socialBtn}
              aria-label={label}
              rel="noopener noreferrer"
              target="_blank"
            >
              {icon}
            </a>
          ))}
        </div>
        <div className={styles.secureMsg} aria-label="Secure payment assurance">
          <ShieldCheck size={20} />
          SSL Encrypted · 100% Secure Payments
        </div>
      </section>

      {/* ── Divider ── */}
      <div className={styles.footerDivider} aria-hidden="true">
        <hr className={styles.dividerLine} />
      </div>

      {/* ── Bottom Bar ── */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomBarInner}>
          <p className={styles.copyright}>
            &copy; {year} <span>Sillage Maison de Parfum</span>. All rights
            reserved. Crafted with precision in India.
          </p>

          <nav className={styles.bottomLinks} aria-label="Legal links">
            <Link href="/policies/privacy" className={styles.bottomLink}>
              Privacy
            </Link>
            <span className={styles.bottomDot} aria-hidden="true" />
            <Link href="/policies/terms" className={styles.bottomLink}>
              Terms
            </Link>
            <span className={styles.bottomDot} aria-hidden="true" />
            <Link href="/sitemap.xml" className={styles.bottomLink}>
              Sitemap
            </Link>
          </nav>

          <p className={styles.craftedBy}>
            Designed by <strong>Sillage Studio</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
