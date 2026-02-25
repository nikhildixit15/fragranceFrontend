import React from 'react';
import styles from './page.module.css';

export default function AboutUs() {
  return (
    <div className={styles.pageWrapper}>
      {/* Hero */}
      <section className={styles.hero}>
        <div>
          <h1 className={styles.heroTitle}>The Art of Essence</h1>
          <p className={styles.heroSubtitle}>Crafting Memories in Every Drop</p>
        </div>
      </section>

      <main className={styles.mainContent}>
        
        {/* Heritage Section */}
        <section className={styles.storyGrid}>
          <div>
            <h2 className={styles.sectionHeading}>Our Heritage</h2>
            <p>
              Founded in the sun-drenched valleys of Grasse, our house was born from a singular obsession: 
              to capture the fleeting moments of beauty that define a lifetime.
            </p>
            <br />
            <p>
              It began with a leather-bound journal of formulas passed down through three generations. 
              Today, we honor that history by blending ancestral secrets with a modern, avant-garde spirit.
            </p>
          </div>
          <div className={styles.storyImage} role="img" aria-label="Vintage perfume laboratory" />
        </section>

        {/* Poetic Quote */}
        <div className={styles.quoteContainer}>
          <blockquote className={styles.mainQuote}>
            "A fragrance is a silent poem, a portrait of the soul told in notes of jasmine and amber."
          </blockquote>
        </div>

        {/* Artistry & Process */}
        <section className={styles.craftGrid}>
          <div className={styles.craftItem}>
            <h3>Rare Extractions</h3>
            <p>We source the "Or de la Terre"—the gold of the earth. From hand-picked May Rose to ethically harvested Oud.</p>
          </div>
          <div className={styles.craftItem}>
            <h3>Maceration</h3>
            <p>Patience is our primary ingredient. Each batch is aged for six months in temperature-controlled darkness.</p>
          </div>
          <div className={styles.craftItem}>
            <h3>The Human Touch</h3>
            <p>Every bottle is hand-poured and inspected by our master artisans. Luxury cannot be automated.</p>
          </div>
        </section>

        {/* Ethics */}
        <section className={styles.ethicsBox}>
          <h2 className={styles.sectionHeading}>Kindness to <br/> the Earth</h2>
          <p>
            We are committed to a circular philosophy: 100% recyclable glass, biodegradable packaging, 
            and supporting the farming communities that provide our botanicals.
          </p>
        </section>

        {/* Founder Message */}
        <section className={styles.founderMessage}>
          <span className={styles.founderNoteLabel}>A Note From Our Founder</span>
          <p className={styles.mainQuote}>
            "I created this house because I wanted to bottle the feeling of a first kiss and the 
            confidence of a perfectly tailored suit. We don't sell perfume; we sell the courage to be unforgettable."
          </p>
          <span className={styles.signature}>— Julian Sterling</span>
        </section>
      </main>

      {/* Footer Tagline */}
      <footer className={styles.footer}>
        <p className={styles.footerTagline}>Scenting Your Legacy</p>
      </footer>
    </div>
  );
}