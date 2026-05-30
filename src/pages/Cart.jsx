import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
    total,
  } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="empty">
        <h2>Cart Is Empty</h2>
      </div>
    );
  }

  return (
    <div className="cart-container">

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>

          <img src={item.image} alt={item.title} />

          <div>

            <h3>{item.title}</h3>

            <p>₹ {item.price}</p>

            <div className="qty">

              <button onClick={() => decreaseQty(item.id)}>
                -
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => increaseQty(item.id)}>
                +
              </button>

            </div>

            <button onClick={() => removeItem(item.id)}>
              Remove
            </button>

          </div>

        </div>
      ))}

      <h2>Total: ₹ {total}</h2>

      <Link to="/checkout">
        <button>Proceed To Checkout</button>
      </Link>

    </div>
  );
};

export default Cart;