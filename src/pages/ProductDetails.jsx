import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { isAdmin, getToken } from "../services/authService";
import EditProductModal from "../components/modal/EditProductModal";

const API = "http://localhost:8080/api/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [editing, setEditing] = useState(false);

  const headers = {
    Authorization: `Bearer ${getToken()}`
  };

  const loadProduct = () => {
    axios.get(`${API}/${id}`).then(res => setProduct(res.data));
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  const deleteProduct = async () => {
    if (!window.confirm("Delete this product?")) return;

    await axios.delete(`${API}/${id}`, { headers });
    alert("Product deleted successfully");
    navigate("/");
  };

  if (!product) return <h3 className="text-center mt-5">Loading...</h3>;

  return (
    <div className="container mt-4">

      {/* 🔙 BACK BUTTON */}
      <button
        className="btn btn-outline-secondary mb-3"
        onClick={() => navigate(-1)}
      >
        ⬅ Back
      </button>

      {/* 🔹 EDIT MODAL */}
      {editing && (
        <EditProductModal
          product={product}
          onClose={() => setEditing(false)}
          onUpdated={() => {
            setEditing(false);
            loadProduct();
          }}
        />
      )}

      <div className="row">
        <div className="col-md-5 text-center">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid"
            style={{ maxHeight: "400px", objectFit: "contain" }}
          />
        </div>

        <div className="col-md-7">
          <h2>{product.title}</h2>
          <h4 className="text-success mt-2">₹{product.price}</h4>

          <p className="mt-3">
            This is a premium quality product. Comfortable and stylish.
          </p>

          {isAdmin() ? (
            <>
              <button
                className="btn btn-warning me-2"
                onClick={() => setEditing(true)}
              >
                ✏️ Edit
              </button>

              <button
                className="btn btn-danger"
                onClick={deleteProduct}
              >
                🗑 Delete
              </button>
            </>
          ) : (
            <button
              className="btn btn-dark"
              onClick={() => dispatch(addToCart(product))}
            >
              🛒 Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
