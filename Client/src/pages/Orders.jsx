import { useSelector } from 'react-redux'
import Navbar from '../components/Navbar'
import Landingfoot from '../components/Landingfoot'

const Orders = () => {
  const orders = useSelector((state) => state.orderInfo.orders)

  return (
    <>
      <Navbar />
      <main className="p-4">
        <h1 className="text-3xl font-bold mb-4">Your Orders</h1>
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="border p-4 rounded shadow">
                <h2 className="font-semibold">Order ID: {order.id}</h2>
                <p>Date: {order.date}</p>
                {order.customer && (
                  <div className="mb-4">
                    <h3 className="font-medium">Customer Details:</h3>
                    <p>Name: {order.customer.name}</p>
                    <p>Address: {order.customer.address}</p>
                    <p>Phone: {order.customer.phone}</p>
                    <p>Payment: {order.customer.paymentMethod}</p>
                  </div>
                )}
                <h3 className="font-medium">Items:</h3>
                <ul className="list-disc list-inside">
                  {order.items.map((item, index) => (
                    <li key={index}>
                      {item.name} - Quantity: {item.quantity} - Price: ₹{item.price}
                    </li>
                  ))}
                </ul>
                <p className="font-semibold">Total: ₹{order.total}</p>
              </div>
            ))}
          </div>
        )}
      </main>
      <Landingfoot />
    </>
  )
}

export default Orders
