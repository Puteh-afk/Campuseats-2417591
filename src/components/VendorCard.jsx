import { Link } from 'react-router'

function VendorCard({ vendor }) {
  return (
    <Link
      to={`/vendor/${vendor.id}`}
      className="card vendor-card"
      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
    >
      <h3>{vendor.name}</h3>
      <p className="muted">{vendor.location}</p>
      <p className="muted">{vendor.openHours}</p>
      <span className={vendor.isOpen ? 'badge open' : 'badge closed'}>
        {vendor.isOpen ? 'Open' : 'Closed'}
      </span>
    </Link>
  )
}

export default VendorCard