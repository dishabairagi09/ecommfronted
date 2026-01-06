import { useState, useEffect } from "react";
import axios from "axios";
import { getToken } from "../../services/authService";
import "../../App.css";

const API = "http://localhost:8080/api/products";

export default function EditProductModal({ product, onClose, onUpdated }) {
  const [form, setForm] = useState({ ...product });

  const headers = {
    Authorization: `Bearer ${getToken()}`
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateProduct = async () => {
    await axios.put(
      `${API}/${product.id}`,
      { ...form, price: Number(form.price) },
      { headers }
    );

    onUpdated();
  };

  return (
    <>
      {/* 🔴 DARK BACKDROP */}
      <div className="custom-backdrop" onClick={onClose}></div>

      {/* 🟦 MODAL */}
      <div className="custom-modal">
        <div className="modal-card">

          <div className="modal-header">
            <h5>Edit Product</h5>
            <button onClick={onClose} className="btn-close"></button>
          </div>

          <div className="modal-body">
            <input
              className="form-control mb-2"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Title"
            />

            <input
              type="number"
              className="form-control mb-2"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
            />

            <select
              className="form-select mb-2"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="men">Men</option>
              <option value="women">Women</option>
            </select>

            <input
              className="form-control mb-2"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Image URL"
            />

            <div className="text-center">
              <img
                src={form.image}
                alt="preview"
                className="img-preview"
              />
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-success" onClick={updateProduct}>
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </>
  );
}
