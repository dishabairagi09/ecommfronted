import { useEffect, useState } from "react";
import axios from "axios";
import EditProductModal from "../components/modal/EditProductModal";
import { getToken } from "../services/authService";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:8080/api/products";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const navigate = useNavigate();

  const headers = {
    Authorization: `Bearer ${getToken()}`
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios.get(API).then(res => setProducts(res.data));
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await axios.delete(`${API}/${id}`, { headers });
    fetchProducts();
  };

  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between mb-4">
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          ⬅ Go to Home
        </button>
      </div>

      {/* EDIT MODAL */}
      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onUpdated={() => {
            setEditingProduct(null);
            fetchProducts();
          }}
        />
      )}

      {/* TABLE */}
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price</th>
            <th>Category</th>
            <th width="180">Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>₹{p.price}</td>
              <td>{p.category}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => setEditingProduct(p)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteProduct(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
