"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function WishlistPage() {
  // Mock data for initial state
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      brand: "Maison de L’Essence",
      name: "Nuit de Velvet",
      price: "₹18,500",
      image: "/fragrance1.jpg"
    },
    {
      id: 2,
      brand: "Maison de L’Essence",
      name: "Solaris Bloom",
      price: "₹14,200",
      image: "/fragrance2.jpg"
    }
  ]);

  const removeItem = (id) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.title}>Your Private Collection</h1>
        <p className={styles.subtitle}>Curating your olfactory journey</p>
      </header>

      <main className={styles.container}>
        {wishlistItems.length > 0 ? (
          <>
            <div className={styles.grid}>
              {wishlistItems.map((item) => (
                <div key={item.id} className={styles.productCard}>
                  <div className={styles.imageWrapper}>
                    <div className={styles.imagePlaceholder}></div>
                  </div>
                  
                  <span className={styles.brand}>{item.brand}</span>
                  <h2 className={styles.productName}>{item.name}</h2>
                  <span className={styles.price}>{item.price}</span>

                  <div className={styles.actions}>
                    <button className={styles.addToCartBtn}>Add to Bag</button>
                    <button 
                      className={styles.removeBtn}
                      onClick={() => removeItem(item.id)}
                    >
                      Remove from Gallery
                    </button>
                  </div>
                </div>
              ))}
            </div>

           
          </>
        ) : (
          /* Empty State */
          <div className={styles.emptyState}>
            <p className={styles.emptyMessage}>
              Your wishlist is currently a blank canvas. Explore our collection and 
              save the scents that speak to your soul.
            </p>
            <Link href="/" className={styles.shopNowBtn}>
              Explore Collection
            </Link>
          </div>
        )}
      </main>
 
    </div>
  );
}