import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export default function Product({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="col">
      <div className="card h-100 shadow-sm border-0">

        <img
           src={`http://localhost:8080${product.image}`}
          className="card-img-top p-3"
          alt={product.title}
          style={{ height: "220px", objectFit: "contain" }}
        />

        <div className="card-body d-flex flex-column text-center">
          <h6 className="card-title">{product.title}</h6>
          <p className="fw-bold text-success mb-3">₹{product.price}</p>

          <button
            className="btn btn-primary mt-auto"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}

















































































































// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { addToCart } from "../redux/cartSlice";

// export default function Product({ product }) {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   function handleAddToCart() {
//     dispatch(addToCart(product));
//     navigate("/cart"); // optional: remove if you don't want redirect
//   }

//   return (
//     <div className="card h-100 shadow-sm">
//       <img
//         src={product.image}
//         className="card-img-top p-3"
//         alt={product.title}
//         style={{ height: "200px", objectFit: "contain" }}
//       />

//       <div className="card-body text-center">
//         <h6 className="card-title">{product.title}</h6>
//         <p className="fw-bold">₹{product.price}</p>

//         <button
//           className="btn btn-primary w-100"
//           onClick={handleAddToCart}
//         >
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// }

























































































// // import { useState } from 'react'
// // import { useNavigate } from "react-router-dom";

// // export default function Product({ product, addToCart }) {
  
// //   const navigate = useNavigate();

// //   return (
// //     <div className="card h-100 shadow-sm">
// //       <div className="card-body text-center">
// //         <img
// //         src={product.image} 
// //         className="card-img-top"
// //         alt={product.title}
// //         style={{ height: '200px', objectFit: 'contain' }}
// //       />

// //       <div className="card-body text-center">
// //         <h6>{product.title}</h6>
// //         <p className="fw-bold">₹{product.price}</p>
// //       </div>
// //         <div className="d-flex justify-content-center align-items-center gap-2">
// //           <button
// //             className="btn btn-secondary btn-sm"
// //             onClick={() => setQuantity(q => Math.max(0, q - 1))}
// //           >
// //             −
// //           </button>

// //           <span className="fw-bold">{quantity}</span>

// //           <button
// //             className="btn btn-secondary btn-sm"
// //             onClick={() => setQuantity(q => q + 1)}
// //           >
// //             +
// //           </button>
// //         </div>

// //         <p className="mt-3 fw-bold">
// //           Total: ₹{total}
// //         </p>
// //           <button
// //   className="btn btn-primary w-100"
// //   onClick={() => {
// //     addToCart(product);   // add item
// //     navigate("/cart");   // go to cart page
// //   }}
// // >
// //   Add to Cart
// // </button>

// //       </div>
// //     </div>
// //   )
// // }
