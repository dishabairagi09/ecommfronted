import { useDispatch, useSelector } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../redux/cartSlice";

export default function Cart() {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h3>Your cart is empty 🛒</h3>
      </div>
    );
  }

  return (
    <div className="container my-4">

      {cart.map(item => (
        <div
          key={item.id}
          className="row align-items-center border-bottom py-3"
        >

          <div className="col-md-5">
            <strong>{item.title}</strong>
          </div>

          <div className="col-md-2 fw-bold">
            ₹{item.price}
          </div>

          <div className="col-md-3">
            <div className="btn-group">
              <button
                className="btn btn-outline-secondary"
                onClick={() => dispatch(decreaseQty(item.id))}
              >
                −
              </button>
              <button className="btn btn-light" disabled>
                {item.qty}
              </button>
              <button
                className="btn btn-outline-secondary"
                onClick={() => dispatch(increaseQty(item.id))}
              >
                +
              </button>
            </div>
          </div>

          <div className="col-md-2 text-end">
            <button
              className="btn btn-danger btn-sm"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </button>
          </div>

        </div>
      ))}

      <div className="text-end mt-4">
        <h4>Total: <span className="text-success">₹{total}</span></h4>
        <button className="btn btn-success mt-2">
          Checkout
        </button>
      </div>
    </div>
  );
}
