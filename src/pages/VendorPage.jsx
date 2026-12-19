import { useParams, Link } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  if (!vendor) {
    return (
      <div className="card">
        <h2>Vendor not found</h2>
        <p className="muted">No vendor matches ID "{id}".</p>
        <Link to="/" className="btn">Back to vendors</Link>
      </div>
    )
  }

  // Each menu item must know its vendor, so orders can be split per vendor later.
  const items = menu.map((item) => ({ ...item, vendorName: vendor.name }))

  return (
    <>
      <p><Link to="/">← Back to all vendors</Link></p>
      <MenuList vendor={{ ...vendor, menu: items }} />
    </>
  )
}

export default VendorPage