import React from "react";
import styles from "./page.module.css";
import Link from "next/link";

export default function HomePage() {
  const newArrivals = [
    { id: 1, name: "Eau de Elegance", price: "$120" },
    { id: 2, name: "Mystic Bloom", price: "$95" },
    { id: 3, name: "Golden Oud", price: "$150" },
    { id: 4, name: "Velvet Rose", price: "$110" },
  ];

  return (
    <div className={styles.pageWrapper}>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Discover Your <span>Signature Scent</span>
          </h1>
          <p>
            Explore our exquisite collection of luxury perfumes crafted for the
            connoisseur.
          </p>
          <button className={styles.heroBtn}>Shop Now</button>
        </div>
      </section>

      {/* New Arrivals Grid */}
      <section className={styles.sectionContainer}>
        <div className={styles.sectionHeader}>
          <div className={styles.line}></div>
          <h2 className={styles.sectionTitle}>New Arrivals</h2>
          <div className={styles.line}></div>
        </div>

        <div className={styles.productGrid}>
          {newArrivals.map((item) => (
            <div key={item.id} className={styles.productCard}>
              <div className={styles.productImage}></div>
              <h3 className={styles.fragranceName}>{item.name}</h3>
              <p className={styles.price}>{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fragrance Quiz Section */}
      <section className={styles.quizBanner}>
        <h2>Find Your Perfect Fragrance</h2>
        <p>
          Take our fragrance quiz to discover the scent that matches your soul.
        </p>
        <button className={styles.heroBtn}>Take the Quiz</button>
      </section>

      {/* Gift Sets & Exclusive Offers */}
      <section className={styles.infoGrid}>
        <div
          className={`${styles.infoCard} ${styles.darkOverlay}`}
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800')" }}
        >
          <h3>Luxury Gift Sets</h3>
          <p>Beautifully curated gifts for any occasion.</p>
          <button className={styles.heroBtn} style={{ width: "fit-content" }}>
            Shop Gifts
          </button>
        </div>
        <div
          className={`${styles.infoCard} ${styles.darkOverlay}`}
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800')" }}
        >
          <h3>Exclusive Offers</h3>
          <p>Sign up to receive special discounts and updates.</p>
          <button
            className={styles.heroBtn}
            style={{
              width: "fit-content",
              backgroundColor: "#d4af37",
              border: "none",
            }}
          >
            <Link href="/" className={styles.shopNowBtn}>
              Join Offer
            </Link>
          </button>
        </div>
      </section>

      {/* Olfactory Journey Guide */}
      <section
        className={styles.sectionContainer}
        style={{ backgroundColor: "#FAF9F6" }}
      >
        <h2 className={styles.sectionTitle}>The Olfactory Journey</h2>
        <div className={styles.productGrid} style={{ marginTop: "40px" }}>
          <div>
            <h4 style={{ color: "#d4af37" }}>Top Notes</h4>
            <p className="text-sm">
              The first impression. Fresh citrus and light herbs.
            </p>
          </div>
          <div>
            <h4 style={{ color: "#d4af37" }}>Heart Notes</h4>
            <p className="text-sm">
              The soul of the scent. Floral, spicy, and fruit accords.
            </p>
          </div>
          <div>
            <h4 style={{ color: "#d4af37" }}>Base Notes</h4>
            <p className="text-sm">
              The lasting memory. Deep woods, amber, and musks.
            </p>
          </div>
          <div>
            <h4 style={{ color: "#d4af37" }}>Sillage</h4>
            <p className="text-sm">
              The trail you leave behind. Engineered for presence.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}