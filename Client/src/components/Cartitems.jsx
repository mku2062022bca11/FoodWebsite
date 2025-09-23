import { useSelector } from "react-redux";
import Cartitem from "./Cartitem";


const Cartitems = () => {
  const cart = useSelector((state) => state.cartInfo.cart);

  // Calculate total amount
  const totalAmount = cart.reduce((acc, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.count) || 1;
    return acc + (price * qty);
  }, 0);

  return (
    <>
      <main>
      <div className="cart-container p-4 max-w-5xl mx-auto bg-white rounded-lg shadow-md">
  <div className="cart-header mb-4 border-b-2 border-gray-300 pb-2">
    <h1 className="text-2xl font-bold text-gray-800">YOUR ORDERED FOOD</h1>
    <h1 className="cart-subtitle"></h1>
  </div>
  <div className="cart-grid">
    {/* <h5>Dish Details</h5>
    <h5>Quantity</h5>
    <h5>Price</h5>
    <h5>Total</h5> */}
  </div>
          <Cartitem />
          {cart.length > 0 && (
            <div className="cart-total mt-6 p-4 bg-gray-100 rounded-lg">
              <h2 className="text-xl font-bold text-gray-800">Total Amount: ₹{totalAmount}</h2>
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Cartitems;
