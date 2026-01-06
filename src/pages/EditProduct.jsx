import { useState } from "react";
import axios from "axios";
import { getToken } from "../services/authService";

const API = "http://localhost:8080/api/products";

export default function EditProduct({ product, onClose, onUpdated }) {
  const [form, setForm] = useState({
    title: product.title,
    price: product.price,
    category: product.category,
    image: product.image
  });

  const headers = {
    Authorization: `Bearer ${getToken()}`
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateProduct = async () => {
    try {
      await axios.put(`${API}/${product.id}`, {
        ...form,
        price: Number(form.price)
      }, { headers });

      alert("Product updated");
      onUpdated();
    } catch (err) {
      alert("Update failed (Admin only)");
    }
  };

  return (
    <div className="modal-backdrop fade show">
      <div className="modal d-block">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h5>Edit Product</h5>
              <button className="btn-close" onClick={onClose}></button>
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

              {/* Preview */}
              <div className="text-center">
                <img
                  src={form.image}
                  alt="preview"
                  style={{ maxHeight: "150px" }}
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
      </div>
    </div>
  );
}
