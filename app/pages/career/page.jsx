import React from 'react';
import styles from './page.module.css';

export default function CareersPage() {
  return (
    <div className={styles.pageWrapper}>
      {/* Hero Section */}
      <header className={styles.hero}>
        <h1 className={styles.heroTitle}>Compose Your Future</h1>
        <p className={styles.heroTagline}>Join the House of Exceptional Fragrance</p>
      </header>

      {/* Brand Culture */}
      <section className={styles.contentSection}>
        <div className={styles.introGrid}>
          <div>
            <h2 className={styles.heading}>The Art of Belonging</h2>
            <p>
              At our Maison, we do not simply hire employees; we invite artisans, 
              visionaries, and storytellers to contribute to a legacy of olfactory 
              excellence. Our culture is rooted in the belief that luxury is an 
              emotion, crafted through meticulous detail and daring innovation.
            </p>
          </div>
          <div>
            <p className="italic mb-6">
              "We seek those who understand that a fragrance is a journey, 
              not just a scent. Here, your creativity is the raw material 
              from which we forge the unforgettable."
            </p>
            <p>
              Whether in our Grasse laboratory or our global boutiques, 
              you will find an environment that prizes poetic intuition 
              as highly as technical mastery.
            </p>
          </div>
        </div>
      </section>

      {/* Available Roles */}
      <section className={`${styles.contentSection} border-t border-gray-100`}>
        <h2 className={styles.heading}>Current Openings</h2>
        <div className={styles.rolesGrid}>
          {/* Role 1 */}
          <div className={styles.roleCard}>
            <span className={styles.roleCategory}>Olfactory Creation</span>
            <h3 className={styles.roleTitle}>Junior Nose / Perfumer</h3>
            <p className="text-sm text-gray-600 mb-6">
              Collaborate with our Master Perfumer to explore rare botanicals and 
              develop next-generation accords.
            </p>
            <a href="#" className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1">Learn More</a>
          </div>

          {/* Role 2 */}
          <div className={styles.roleCard}>
            <span className={styles.roleCategory}>Marketing & Brand</span>
            <h3 className={styles.roleTitle}>Artistic Content Director</h3>
            <p className="text-sm text-gray-600 mb-6">
              Shape the visual and narrative identity of our seasonal collections 
              across digital and physical touchpoints.
            </p>
            <a href="#" className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1">Learn More</a>
          </div>

          {/* Role 3 */}
          <div className={styles.roleCard}>
            <span className={styles.roleCategory}>Retail Excellence</span>
            <h3 className={styles.roleTitle}>Fragrance Sommelier</h3>
            <p className="text-sm text-gray-600 mb-6">
              Provide bespoke sensory consultations in our flagship boutiques, 
              curating personalized olfactory wardrobes.
            </p>
            <a href="#" className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1">Learn More</a>
          </div>
        </div>
      </section>

      {/* Work Environment & Benefits */}
      <section className={styles.benefitsWrapper}>
        <div className={styles.contentSection}>
          <h2 className={`${styles.heading} text-white`}>The Maison Experience</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitItem}>
              <h4>Creative Sanctuary</h4>
              <p>Work in spaces designed to inspire, from garden-facing studios to historic ateliers.</p>
            </div>
            <div className={styles.benefitItem}>
              <h4>Growth & Mastery</h4>
              <p>Continuous education in raw material sourcing and traditional French maceration techniques.</p>
            </div>
            <div className={styles.benefitItem}>
              <h4>Conscious Luxury</h4>
              <p>Be part of a team committed to carbon-neutral operations and ethical botanical sourcing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className={styles.applySection}>
        <h2 className={styles.heading} style={{border: 'none'}}>Join the Symphony</h2>
        <p className="max-w-xl mx-auto mb-8 text-gray-600">
          We are always looking for passionate individuals who live and breathe the world of scent. 
          If you believe in the power of invisible beauty, we invite you to share your portfolio or CV.
        </p>
        <p className="text-sm uppercase tracking-widest mb-10">Submit your application to: <strong>talent@maisonfragrance.com</strong></p>
       </section>
 
    </div>
  );
}