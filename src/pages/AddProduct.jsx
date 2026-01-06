import { useState } from "react";
import axios from "axios";
import { getToken } from "../services/authService";
import { useNavigate } from "react-router-dom";


export default function AddProduct() {
  //new state for image file
  const [image, setImage] = useState(null);//comment it

  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    image: ""
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };
//use this handle
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   try {
  //     await axios.post(
  //       "http://localhost:8080/api/products",
  //       {
  //         ...product,
  //         price: Number(product.price)
  //       },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${getToken()}`
  //         }
  //       }
  //     );

  //     alert("Product added successfully");

  //     setProduct({
  //       title: "",
  //       price: "",
  //       category: "",
  //       image: ""
  //     });

  //   } catch (err) {
  //     console.error(err);
  //     alert("403 Forbidden – Admin access required");
  //   }
  // };


  //new for image upload
  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", product.title);
  formData.append("price", product.price);
  formData.append("category", product.category);
  formData.append("image", image);
try {
  await axios.post("http://localhost:8080/api/products", formData, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
      "Content-Type": "multipart/form-data"
    }
  });

  alert("Product added");

   setProduct({
        title: "",
        price: "",
        category: "",
        image: ""
      });

    } catch (err) {
      console.error(err);
      alert("403 Forbidden – Admin access required");
     }
};


  return (
    
    <div className="container mt-5">
  {/* HEADER */}
      <div className="d-flex justify-content-between mb-4">
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          ⬅ Go to Home
        </button>
      </div>
      <form onSubmit={handleSubmit} className="card p-4 shadow">

        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            className="form-control"
            name="title"
            value={product.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>
          <input
            type="number"
            className="form-control"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Image Upload</label>
          {/* <input
            className="form-control"
            name="image"
            value={product.image}
            onChange={handleChange}
            required
          /> */}
          <input
  type="file"
  className="form-control"
  accept="image/*"
  onChange={(e) => setImage(e.target.files[0])}
  required
/>

        </div>

        <button className="btn btn-primary">Add Product</button>
      </form>
    </div>
  );
}
