import { useEffect, useState } from "react";
import ProductCard from "../components/productcard";
import Navbar from "../components/navbar";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <>
      <Navbar />
      <h1>Products</h1>

      {products.map(p => (
        <ProductCard key={p._id} product={p} />
      ))}
    </>
  );
}

export default Home;