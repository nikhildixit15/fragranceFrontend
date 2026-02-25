import React from 'react';
import styles from './page.module.css';

const BrandName = "Krish"; 

export default function TermsAndConditions() {
  return (
    <div className={styles.pageWrapper}>
      <header className={styles.header}>
        <h1 className={styles.title}>Terms & Conditions</h1>
        <p className={styles.lastUpdated}>Last Updated: February 2026</p>
      </header>

      <main className={styles.container}>
        {/* 1. Introduction */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>1. Agreement to Terms</h2>
          <p className={styles.text}>
            Welcome to {BrandName}. These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and {BrandName} (“we,” “us,” or “our”), concerning your access to and use of our website and any purchase of our luxury fragrances.
          </p>
          <div className={styles.highlightBox}>
            <strong>Notice:</strong> By accessing the site or purchasing our products, you acknowledge that you have read, understood, and agreed to be bound by all of these terms.
          </div>
        </section>

        {/* 2. Definitions */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>2. Definitions</h2>
          <ul className={styles.list}>
            <li className={styles.listItem}><strong>User:</strong> Anyone who accesses or uses the website.</li>
            <li className={styles.listItem}><strong>Products:</strong> Fragrances, candles, and luxury goods offered for sale.</li>
            <li className={styles.listItem}><strong>Account:</strong> A personalized profile created to facilitate purchases.</li>
            <li className={styles.listItem}><strong>Website:</strong> The digital platform operated at our official domain.</li>
          </ul>
        </section>

        {/* 3. Use of Website */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>3. Use of Website</h2>
          <p className={styles.text}>
            You agree to use the website only for lawful purposes. Unauthorized activities, including but not limited to hacking, transmitting viruses, or attempting to compromise our sensory digital experience, are strictly prohibited.
          </p>
        </section>

        {/* 4. Purchases and Payment */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>4. Purchases and Payment</h2>
          <p className={styles.text}>
            All prices are listed in the local currency and are subject to applicable taxes. We reserve the right to refuse any order or limit quantities.
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>Payments must be made via our approved secure gateways.</li>
            <li className={styles.listItem}>Order confirmation does not signify our acceptance of an order; we reserve the right to cancel due to stock errors.</li>
            <li className={styles.listItem}>Return requests for opened fragrance bottles are generally not accepted due to hygiene and safety standards.</li>
          </ul>
        </section>

        {/* 6. Intellectual Property */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>5. Intellectual Property</h2>
          <p className={styles.text}>
            Unless otherwise indicated, the website, its source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics are owned or controlled by {BrandName}. They are protected by copyright and trademark laws.
          </p>
        </section>

        {/* 7. Limitation of Liability */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>6. Limitation of Liability</h2>
          <p className={styles.text}>
            {BrandName} shall not be liable for any allergic reactions or sensitivities resulting from the use of our products. Users are encouraged to review the ingredient list provided with each sample and full-sized bottle.
          </p>
        </section>

        {/* 9. Governing Law */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>7. Governing Law</h2>
          <p className={styles.text}>
            These terms and your use of the website are governed by and construed in accordance with the laws of <strong>India</strong>. Any legal action shall be brought in the courts of New Delhi.
          </p>
        </section>

        {/* 10. Changes to Terms */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>8. Changes to Terms</h2>
          <p className={styles.text}>
            We reserve the right to make changes to these Terms and Conditions at any time. We will alert you about any changes by updating the “Last Updated” date of these Terms.
          </p>
        </section>

        {/* Contact Information */}
        <div className={styles.contactInfo}>
          <h2 className={styles.sectionTitle} style={{border: 'none', padding: 0}}>Contact Us</h2>
          <p className={styles.text}>
            If you have questions or comments about these Terms, please contact us at:
          </p>
          <p><strong>Email:</strong> legal@maisonessence.com</p>
          <p><strong>Address:</strong> Luxury Tower, Floor 12, New Delhi, India</p>
        </div>
      </main>
    </div>
  );
}