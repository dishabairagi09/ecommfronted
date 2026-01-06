import { Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminPanel from "./pages/AdminPanel";
import AddProduct from "./pages/AddProduct";
import AdminRoute from "./components/AdminRoute";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPanel />
            </AdminRoute>
          }
        />
        <Route
          path="/add-product"
          element={
            <AdminRoute>
              <AddProduct />
            </AdminRoute>
          }
        />{" "}
      </Routes>
    </>
  );
}

export default App;

// import { Routes, Route } from "react-router-dom";
// import { useState } from "react";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Men from "./pages/Men";
// import Women from "./pages/Women";
// import Cart from "./pages/Cart";

// function App() {
//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     setCart((prev) => {
//       const found = prev.find((item) => item.id === product.id);

//       if (found) {
//         return prev.map((item) =>
//           item.id === product.id ? { ...item, qty: item.qty + 1 } : item
//         );
//       }

//       return [...prev, { ...product, qty: 1 }];
//     });
//   };

//   const increaseQty = (id) => {
//     setCart((cart) =>
//       cart.map((item) =>
//         item.id === id ? { ...item, qty: item.qty + 1 } : item
//       )
//     );
//   };

//   const decreaseQty = (id) => {
//     setCart((cart) =>
//       cart
//         .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
//         .filter((item) => item.qty > 0)
//     );
//   };

//   const removeItem = (id) => {
//     setCart((cart) => cart.filter((item) => item.id !== id));
//   };

//   return (
//     <>
//       <Navbar cartCount={cart.length} />

//       <Routes>
//         <Route path="/" element={<Home addToCart={addToCart} />} />
//         <Route path="/men" element={<Men addToCart={addToCart} />} />
//         <Route path="/women" element={<Women addToCart={addToCart} />} />
//         <Route
//           path="/cart"
//           element={
//             <Cart
//               cart={cart}
//               increaseQty={increaseQty}
//               decreaseQty={decreaseQty}
//               removeItem={removeItem}
//             />
//           }
//         />
//       </Routes>
//     </>
//   );
// }

// export default App;
