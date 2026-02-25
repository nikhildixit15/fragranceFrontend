import React from 'react';
import styles from './page.module.css';

export default function ReturnsPolicy() {
  const brandName = "Krish";
  const supportEmail = "concierge@krishessence.com";

  return (
    <div className={styles.pageWrapper}>
      {/* Introduction */}
      <header className={styles.heroHeader}>
        <h1 className={styles.title}>Returns & Exchanges</h1>
        <p className={styles.subtitle}>Our Commitment to Purity</p>
      </header>

      <main className={styles.container}>
        <section className={styles.policySection}>
          <p>
            At {brandName}, we strive to provide an unparalleled sensory experience. 
            Each fragrance is a meticulously crafted composition, bottled with the highest 
            standards of quality and artistry. Your satisfaction is our ultimate inspiration.
          </p>
        </section>

        {/* No Returns / No Refunds Policy */}
        <section className={styles.policySection}>
          <h2 className={styles.policyHeading}>Policy Overview</h2>
          <p>
            To ensure the integrity, hygiene, and authenticity of our exquisite fragrances, 
            we maintain a strict policy regarding product returns. 
          </p>
          
          <div className={styles.highlightBox}>
            <span className={styles.importantText}>All Sales Are Final</span>
            <p>
              Please note that <strong>we do not accept returns or exchanges</strong> once a 
              shipment has been processed. Consequently, <strong>refunds are not available </strong> 
              under any circumstances. 
            </p>
          </div>
          
          <p>
            We invite our patrons to explore our discovery sets and sample offerings 
            prior to committing to a full-sized vessel to ensure the scent resonates with 
            their personal olfactory preferences.
          </p>
        </section>

        {/* Customer Support for Issues */}
        <section className={styles.policySection}>
          <h2 className={styles.policyHeading}>Concierge Support</h2>
          <div className={styles.supportCard}>
            <p className="mb-6">
              While our sales are final, your peace of mind is not. If you encounter any 
              discrepancy with your order or face a problem with the product received, 
              our dedicated support team is here to assist you.
            </p>
            <p className="mb-8 italic text-gray-600">
              “Please contact us at the email below and we will work tirelessly to resolve your concern.”
            </p>
            <a href={`mailto:${supportEmail}`} className={styles.emailLink}>
              {supportEmail}
            </a>
          </div>
        </section>

        {/* Damaged Goods / Shipping Issues */}
        <section className={styles.policySection}>
          <h2 className={styles.policyHeading}>Shipping Discrepancies</h2>
          <p className="mb-4">
            In the rare event that your product arrives damaged during transit or if there 
            is a verifiable defect in the spray mechanism, we treat these instances with 
            the utmost priority.
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>Report any damage within 48 hours of delivery.</li>
            <li className={styles.listItem}>Include your order number and photographic evidence of the damage.</li>
            <li className={styles.listItem}>Our team will review your case and arrange for a replacement if applicable.</li>
          </ul>
        </section>

        {/* Guidelines for Contact */}
        <section className={styles.policySection}>
          <h2 className={styles.policyHeading}>How to Reach Us</h2>
          <p>
            For the most efficient service, we prefer contact via email. Our Concierge team 
            operates Monday through Friday and aims to respond to all inquiries within 
            <strong> 24 to 48 hours</strong>.
          </p>
          <p className="mt-4">
            We appreciate your understanding and your continued patronage of our artistic endeavors.
          </p>
        </section>
      </main>
 
    </div>
  );
}