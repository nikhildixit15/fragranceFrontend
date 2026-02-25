"use client";

import { useState } from "react";
import styles from "./card.module.css";
import { useRouter } from "next/navigation";

export default function ProductCard({
  brand,
  name,
  type,
  price,
  originalPrice,
  sizes = [],
  notes = [],
  badge,
}) {
  const [wish, setWish] = useState(false);
  const [selectedSize, setSelectedSize] = useState(sizes[0] || "");

  const router = useRouter();

  const openProduct = () => {
    router.push(`/components/productDetail/${name}`);
  };

  return (
    <article className={styles.card}>

      {badge && (
        <div className={styles["badge-wrap"]}>
          <span className={`${styles.badge} ${styles[badge.type]}`}>
            {badge.text}
          </span>
        </div>
      )}

      <button
        className={`${styles["wishlist-btn"]} ${wish ? styles.active : ""}`}
        onClick={() => setWish(!wish)}
      >
        ❤
      </button>

      <div className={styles["image-area"]} onClick={openProduct}>
        <div className={styles["bottle-wrap"]}>
          {/* yahan tum image ya SVG daal sakte ho */}
          <img src="/perfume.png" width="150" alt={name} />
        </div>

        <div className={styles["quick-add-overlay"]}>
          {sizes.map((s) => (
            <button
              key={s}
              className={`${styles["size-btn"]} ${
                selectedSize === s ? styles.sel : ""
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedSize(s);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles["brand-name"]}>{brand}</div>
        <h2 className={styles["product-name"]}>{name}</h2>
        <p className={styles["product-type"]}>{type}</p>

        <div className={styles.notes}>
          {notes.map((n) => (
            <span key={n} className={styles["note-pill"]}>
              {n}
            </span>
          ))}
        </div>

        <div className={styles["bottom-row"]}>
          <div className={styles["price-block"]}>
            {originalPrice && (
              <span className={styles["price-orig"]}>{originalPrice}</span>
            )}
            <span className={styles["price-sale"]}>{price}</span>
          </div>

          <button
            className={styles["cta-btn"]}
            onClick={() => alert(`${name} (${selectedSize}) added`)}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}