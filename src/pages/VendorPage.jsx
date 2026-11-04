import { useParams, Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { id } = useParams()
  const { vendors, loading, error, reload } = useVendors()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const vendor = vendors.find((v) => v.id === id)

  if (!vendor) {
    return (
      <div className="card">
        <h2>Vendor not found</h2>
        <p className="muted">No vendor matches ID "{id}".</p>
        <Link to="/" className="btn">Back to vendors</Link>
      </div>
    )
  }

  return (
    <>
      <p><Link to="/">← Back to all vendors</Link></p>
      <MenuList vendor={vendor} />
    </>
  )
}

export default VendorPage