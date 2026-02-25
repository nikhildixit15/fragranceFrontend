"use client";
import { useState } from "react";
import styles from "./page.module.css";

export default function UploadProduct() {
  const [images, setImages] = useState([null, null, null, null, null]);
  const [activeSlot, setActiveSlot] = useState(null);
  const [form, setForm] = useState({
    name: "",
    brand: "",
    price: "",
    originalprice:"",
    stock: "",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, msg: "", error: false });

  const triggerUpload = (index) => {
    setActiveSlot(index);
    document.getElementById("fileInput").click();
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file || activeSlot === null) return;
    const newImages = [...images];
    newImages[activeSlot] = { file, url: URL.createObjectURL(file) };
    setImages(newImages);
  };

  const removeImage = (index) => {
    const newImages = [...images];
    newImages[index] = null;
    setImages(newImages);
  };

  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    let newErrors = {};
    if (!form.name.trim()) newErrors.name = "Required";
    if (!form.brand.trim()) newErrors.brand = "Required";
    if (!form.price || Number(form.price) < 0) newErrors.price = "Invalid";
    if (!form.originalprice || Number(form.originalprice) < 0) newErrors.price = "Invalid";
    if (!form.stock || Number(form.stock) < 0) newErrors.stock = "Invalid";
    if (!form.description.trim()) newErrors.description = "Required";
    if (!images[0]) newErrors.image = "Primary image required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showToast = (msg, error = false) => {
    setToast({ show: true, msg, error });
    setTimeout(() => setToast({ show: false, msg: "", error: false }), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    showToast("Product published successfully!");
  };

  return (
    <div className={styles.page}>
      <header className={styles.headered}>
        <span className={styles.logo}>Maison</span>
        <span className={styles.headerTag}>Seller Dashboard</span>
      </header>
      <div className={styles.mained}>
        <h1>
          Upload a <em>new product</em>
        </h1>
        <form onSubmit={handleSubmit} className={styles.formed}>
          <input
            type="file"
            id="fileInput"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleFileSelect}
          />

          {/* Images */}
          <div className={styles.imageGrid}>
            {images.map((img, i) => (
              <div
                key={i}
                className={styles.imageSlot}
                onClick={() => triggerUpload(i)}
              >
                {img ? <img src={img.url} alt="preview" /> : "+"}
                {img && (
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(i);
                    }}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          {errors.image && <p style={{ color: "red" }}>{errors.image}</p>}

          {/* Inputs */}
          <input
            placeholder="Product Name*"
            name="name"
            value={form.name}
            onChange={handleInput}
            className={styles.inputField}
          />
          <input
            placeholder="Brand*"
            name="brand"
            value={form.brand}
            onChange={handleInput}
            className={styles.inputField}
          />
          <input
            type="number"
            placeholder="Price*"
            name="price"
            value={form.price}
            onChange={handleInput}
            className={styles.inputField}
          />
          <input
            type="number"
            placeholder="Original Price*"
            name="originalprice"
            value={form.originalprice}
            onChange={handleInput}
            className={styles.inputField}
          />
          <input
            type="number"
            placeholder="Stock*"
            name="stock"
            value={form.stock}
            onChange={handleInput}
            className={styles.inputField}
          />
          <textarea
            placeholder="Description*"
            name="description"
            value={form.description}
            onChange={handleInput}
            className={styles.textareA}
          ></textarea>

          <button type="submit" className={styles.btnSubmit}>
            Publish Product
          </button>
        </form>
      </div>

      <div className={`${styles.toast} ${toast.show ? styles.show : ""}`}>
        <span
          className={styles.toastDot}
          style={{ background: toast.error ? "#d4614a" : "#6a9e78" }}
        ></span>
        <span>{toast.msg}</span>
      </div>
    </div>
  );
}
