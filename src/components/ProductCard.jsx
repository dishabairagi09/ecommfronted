import { useNavigate } from "react-router-dom";
import "./Style.css";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div
      className="card h-100 border-0 product-card"
      onClick={() => navigate(`/product/${product.id}`)}
      style={{ cursor: "pointer" }}
    >
      <div className="p-3">
        <img
          src={product.image}
          // src={`http://localhost:8080${product.image}`}
            alt={product.title}

          className="img-fluid mx-auto d-block"
          style={{ height: "200px", objectFit: "contain" }}
        />
      </div>

      <div className="card-body text-center pt-0">
        <h6 className="card-title text-truncate" title={product.title}>
          {product.title}
        </h6>

        <p className="fw-bold text-primary mb-0">
          ₹{product.price}
        </p>
      </div>
    </div>
  );
}
