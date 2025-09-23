import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity, removeItem } from "../slices/cartSlice";
import './cartitems.css';

const Cartitem = () => {
  const cart = useSelector((state) => state.cartInfo.cart);
  const dispatch = useDispatch();

  return (
    <section className="cart-section">
      <h1>Cart Items</h1>
      {cart.length > 0 ? (
        cart.flat().map((cartItem, cartIndex) => (
          <div className="cart-item" key={cartIndex}>
            <img src={cartItem.image} alt={cartItem.dish} />
            <div className="cart-details">
              <h2>{cartItem.dish}</h2>
              <p>{cartItem.description}</p>
              <p>Price: ₹{Number(cartItem.price) || 0}</p>
<div className="quantity-controls flex items-center gap-2">
  <button
    onClick={() => dispatch(decrementQuantity(cartItem.dish))}
    className="bg-red-600 hover:bg-red-700 text-white rounded px-3 py-1 font-bold transition duration-300"
  >
    -
  </button>
  <span className="font-semibold text-lg">{Number(cartItem.count) || 1}</span>
  <button
    onClick={() => dispatch(incrementQuantity(cartItem.dish))}
    className="bg-green-600 hover:bg-green-700 text-white rounded px-3 py-1 font-bold transition duration-300"
  >
    +
  </button>
  <button
    onClick={() => dispatch(removeItem(cartItem.dish))}
    className="bg-gray-600 hover:bg-gray-700 text-white rounded px-3 py-1 font-bold transition duration-300 ml-4"
  >
    Remove
  </button>
</div>
            </div>
          </div>
        ))
      ) : (
        <p className="cart-empty">No items in the cart</p>
      )}
    </section>
  );
};

export default Cartitem;



 