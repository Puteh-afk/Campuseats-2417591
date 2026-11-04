import { Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'

function OrdersPage() {
  const { orders } = useCart()

  if (orders.length === 0) {
    return (
      <div className="card">
        <h2>My Orders</h2>
        <p className="muted">You have not placed any orders yet.</p>
        <Link to="/" className="btn">Browse vendors</Link>
      </div>
    )
  }

  return (
    <>
      <h2>My Orders</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {orders.map((order) => (
          <div key={order.id} className="card">
            <h3>Order for {order.name} ({order.mahallah})</h3>
            <p className="muted">
              Pickup time: <strong>{order.pickupTime}</strong>
            </p>
            <ul>
              {order.items?.map((line) => (
                <li key={line.item.id}>
                  {line.qty}x {line.item.name} — RM {(line.item.price * line.qty).toFixed(2)}
                </li>
              ))}
            </ul>
            <p className="cart-total">Total: RM {order.total.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default OrdersPage