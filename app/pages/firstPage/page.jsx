import ProductCard from "../../components/card/card";

export default function FirstPage() {
  return (
    <main style={{ padding: 40, display: "flex", gap: 30 }}>
      <ProductCard
        brand="Maison Francis Kurkdjian"
        name="Baccarat Rouge 540"
        type="Eau de Parfum · Unisex"
        price="₹22,999"
        originalPrice="₹26,500"
        sizes={["30ml", "50ml", "100ml"]}
        notes={["Jasmine", "Saffron", "Amberwood", "Cedar"]}
        badge={{ type: "badge-new", text: "New" }}
      />

      <ProductCard
        brand="Amouage"
        name="Oud Royale"
        type="Extrait de Parfum · Men"
        price="₹18,299"
        originalPrice="₹21,500"
        sizes={["50ml", "100ml", "200ml"]}
        notes={["Oud", "Rose", "Musk", "Sandalwood"]}
        badge={{ type: "badge-sale", text: "-15%" }}
      />
    </main>
  );
}