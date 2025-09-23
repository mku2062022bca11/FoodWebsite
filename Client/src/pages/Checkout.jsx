import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../slices/cartSlice';
import { addOrder } from '../slices/orderSlice';

const Checkout = () => {
  const cart = useSelector((state) => state.cartInfo.cart);
  const dispatch = useDispatch();

  // Calculate total amount
  const totalAmount = cart.reduce((acc, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.count) || 1;
    return acc + price * qty;
  }, 0);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    paymentMethod: 'card',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handlePlaceOrder = () => {
    if (!formData.name || !formData.address || !formData.phone) {
      alert('Please fill in all required fields.');
      return;
    }

    // Create order object
    const order = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => ({
        name: item.dish,
        quantity: item.count,
        price: item.price
      })),
      total: totalAmount,
      customer: {
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        paymentMethod: formData.paymentMethod
      }
    };

    // Dispatch addOrder action
    dispatch(addOrder(order));

    alert(`Order placed successfully!\nName: ${formData.name}\nAddress: ${formData.address}\nPhone: ${formData.phone}\nPayment Method: ${formData.paymentMethod}\nTotal: ₹${totalAmount}`);
    dispatch(clearCart());
    setFormData({name: '', address: '', phone: '', paymentMethod: 'card'});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col font-sans">
      <Navbar />
      <div className="flex-grow p-6 max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
            <h2 className="text-3xl font-bold">Secure Checkout</h2>
            <p className="text-blue-100 mt-1">Complete your order</p>
          </div>

          {cart.length === 0 ? (
            <div className="p-8 text-center">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-gray-500 text-lg">Your cart is empty.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Left Column - Customer Details */}
              <div className="p-8 bg-gray-50">
                <h3 className="text-2xl font-semibold mb-6 text-gray-800 flex items-center">
                  <span className="mr-3">📋</span> Customer Details
                </h3>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="name">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="address">
                      Delivery Address *
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="3"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                      placeholder="Enter your complete address"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="phone">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Payment Method
                    </label>
                    <select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    >
                      <option value="card">💳 Credit/Debit Card</option>
                      <option value="cash">💵 Cash on Delivery</option>
                    </select>
                  </div>
                </form>
              </div>

              {/* Right Column - Order Summary */}
              <div className="p-8 bg-white">
                <h3 className="text-2xl font-semibold mb-6 text-gray-800 flex items-center">
                  <span className="mr-3">🛍️</span> Order Summary
                </h3>

                <div className="space-y-4 mb-6">
                  {cart.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800">{item.dish}</h4>
                        <p className="text-sm text-gray-600">Qty: {item.count}</p>
                      </div>
                      <div className="font-semibold text-gray-800">₹{item.price * item.count}</div>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-xl font-bold text-gray-800 mb-6">
                    <span>Total Amount:</span>
                    <span className="text-green-600">₹{totalAmount}</span>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-4 px-6 rounded-lg shadow-lg transition duration-300 transform hover:scale-105"
                  >
                    🚀 Place Order
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
