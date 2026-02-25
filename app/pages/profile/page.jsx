"use client";

import { useState } from "react";
import styles from "./page1.module.css";

const PRODUCTS = [
  {
    id: 1,
    name: "Oud & Amber Elixir",
    brand: "Maison Luxe",
    price: 280,
    stock: 18,
    emoji: "🏺",
  },
  {
    id: 2,
    name: "Neroli Blanche",
    brand: "Maison Luxe",
    price: 195,
    stock: 4,
    emoji: "🌸",
  },
  {
    id: 3,
    name: "Cedre & Encens",
    brand: "Maison Luxe",
    price: 240,
    stock: 0,
    emoji: "🌿",
  },
  {
    id: 4,
    name: "Rose de Minuit",
    brand: "Atelier M",
    price: 320,
    stock: 11,
    emoji: "🥀",
  },
];

export default function SellerProfilePage() {
  const [activeTab, setActiveTab] = useState("products");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(PRODUCTS);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    stock: "",
  });

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  // DELETE PRODUCT
  const handleDelete = (id) => {
    const confirmDelete = confirm("Delete this product?");
    if (!confirmDelete) return;

    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // EDIT CLICK
  const handleEditClick = (product) => {
    setEditingProduct(product.id);
    setFormData(product);
  };

  // SAVE EDIT
  const handleSaveEdit = () => {
    setProducts((prev) =>
      prev.map((p) => (p.id === editingProduct ? { ...p, ...formData } : p)),
    );
    setEditingProduct(null);
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className={styles.page}>
      {/* NAVBAR */}
      <nav className={styles.nav}>
        <span className={styles.logo}>Maison</span>

        <div className={styles.navLinks}>
          <a href="#">Discover</a>
          <a href="#">Catalogue</a>
          <a href="#">Orders</a>
        </div>

        <div className={styles.avatar}>AM</div>
      </nav>

      {/* PROFILE HEADER */}
      <div className={styles.profileHero}>
        <div className={styles.profileInner}>
          <div className={styles.profileAvatar}>A</div>

          <div className={styles.profileMeta}>
            <h1 className={styles.profileName}>Alexandre Moreau</h1>
            <p className={styles.profileHandle}>Seller since 2022</p>
            <p className={styles.profileBio}>
              Curating rare and artisanal fragrances sourced from ateliers
              across Paris.
            </p>
          </div>

          <button className={styles.primaryBtn}>+ Add Product</button>
        </div>

        {/* TABS */}
        <div className={styles.tabsBar}>
          <button
            onClick={() => setActiveTab("products")}
            className={activeTab === "products" ? styles.activeTab : styles.tab}
          >
            Products
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={activeTab === "orders" ? styles.activeTab : styles.tab}
          >
            Orders
          </button>
{/* 
          <button
            onClick={() => setActiveTab("settings")}
            className={activeTab === "settings" ? styles.activeTab : styles.tab}
          >
            Settings
          </button> */}
        </div>
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>My Products</h2>
              <input
                type="text"
                placeholder="Search products..."
                className={styles.searchInput}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className={styles.productsGrid}>
              {filteredProducts.map((p) => (
                <div key={p.id} className={styles.productCard}>
                  <div className={styles.productImg}>{p.emoji}</div>

                  {editingProduct === p.id ? (
                    <>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={styles.input}
                      />
                      <input
                        name="brand"
                        value={formData.brand}
                        onChange={handleChange}
                        className={styles.input}
                      />
                      <input
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className={styles.input}
                      />
                      <input
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        className={styles.input}
                      />

                      <button
                        className={styles.saveBtn}
                        onClick={handleSaveEdit}
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <p className={styles.productBrand}>{p.brand}</p>
                      <h3 className={styles.productName}>{p.name}</h3>
                      <p className={styles.productPrice}>${p.price}</p>
                      <p className={styles.productStock}>{p.stock} in stock</p>

                      <div className={styles.cardActions}>
                        <button
                          className={styles.editBtn}
                          onClick={() => handleEditClick(p)}
                        >
                          Edit
                        </button>

                        <button
                          className={styles.deleteBtn}
                          onClick={() => handleDelete(p.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div className={styles.panelBox}>
            <h2 className={styles.sectionTitle}>Incoming Orders</h2>
            <p>Orders UI ready for backend integration.</p>
          </div>
        )}

        {/* SETTINGS TAB */}
        {/* {activeTab === "settings" && (
          <div className={styles.panelBox}>
            <h2 className={styles.sectionTitle}>Profile Settings</h2>

            <input className={styles.input} placeholder="First Name" />
            <input className={styles.input} placeholder="Last Name" />
            <input className={styles.input} placeholder="Email" />

            <button className={styles.primaryBtn}>Save Changes</button>
          </div>
        )} */}
      </div>
    </div>
  );
}
