function ProductCard({ product }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px" }}>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;