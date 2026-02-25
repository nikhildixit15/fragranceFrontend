export default function ProductDetail( ) {
  // normally yahan API call hoti hai
  const product = {
    name: "Luxury Peredsffume",
    brand: "Premium Brand",
    price: "₹12,999",
    description: "Long lasting premium fragrance.",
    notes: ["Oud", "Rose", "Musk"],
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>ujfdivckx</h2>
      <h1>{product.name}</h1>
      <p>{product.brand}</p>
      <h2>{product.price}</h2>
      <p>{product.description}</p>

      <h4>Fragrance Notes</h4>
      <ul>
        {product.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}