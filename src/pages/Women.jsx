import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function Women() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/products")
      .then(res =>
        setProducts(res.data.filter(p => p.category === "women"))
      );
  }, []);

  return (
    <div className="container mt-4">

      <div className="row">
        {products.map(p => (
          <div key={p.id} className="col-md-3 mb-4">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
