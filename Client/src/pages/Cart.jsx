import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Cartitems from '../components/Cartitems'
import { useDispatch } from 'react-redux'
import { clearCart } from '../slices/cartSlice'

const Cart = () => {
  const dispatch = useDispatch();

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      <div className="flex-grow p-6 max-w-5xl mx-auto bg-white rounded-lg shadow-md mt-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b-4 border-gray-300 pb-2">
          Your Ordered Food
        </h2>
        <Cartitems />
      </div>
      <div className="flex justify-between p-6 max-w-5xl mx-auto mt-4 bg-white rounded-lg shadow-md mb-6">
        <Link to="/menu">
          <button className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300">
            Back to Menu
          </button>
        </Link>
        <button
          onClick={handleClearCart}
          className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300"
        >
          Clear All
        </button>
        <Link to="/checkout">
          <button
            className="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300"
          >
            Checkout
          </button>
        </Link>
      </div>
    </div>
  )
}

export default Cart
